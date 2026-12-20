// Cloudflare Worker (plan gratuito) — firma de integridad de Wompi + webhook de confirmación de pagos.
// El monto se recalcula AQUÍ con los precios oficiales (prices.json): el navegador no puede alterarlo.
// Secretos (nunca en el repositorio): WOMPI_INTEGRITY_SECRET, WOMPI_EVENTS_SECRET, SUPABASE_SERVICE_KEY.
// Variables: ALLOWED_ORIGIN, SUPABASE_URL.
// Rutas: POST /sign  (firma el monto del pedido guardado en la base de datos)
//        POST /webhook (Wompi avisa el resultado del pago; marca el pedido como «pagado»)
import PRICES from "./prices.json";

const FREE_SHIPPING_FROM = 200000, SHIPPING = 12000; // mantener igual que CONFIG en app.js

const hex = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))]
  .map((b) => b.toString(16).padStart(2, "0")).join("");


const sb = (env, path, init = {}) => fetch(env.SUPABASE_URL + "/rest/v1/" + path, {
  ...init, headers: { apikey: env.SUPABASE_SERVICE_KEY, Authorization: "Bearer " + env.SUPABASE_SERVICE_KEY, "Content-Type": "application/json", Prefer: "return=representation", ...(init.headers || {}) },
});
const pick = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.endsWith("/webhook")) return webhook(req, env);

    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    };
    const out = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json" } });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (req.method !== "POST") return out({ error: "Método no permitido" }, 405);
    if (req.headers.get("Origin") !== env.ALLOWED_ORIGIN) return out({ error: "Origen no permitido" }, 403);

    let body;
    try { body = await req.json(); } catch { return out({ error: "JSON inválido" }, 400); }
    const { items, reference } = body || {};
    if (typeof reference !== "string" || !/^EXTRA-[A-Za-z0-9-]{6,40}$/.test(reference)) return out({ error: "Referencia inválida" }, 400);

    let total;
    if (env.SUPABASE_URL && env.SUPABASE_SERVICE_KEY && !items) {
      // Modo base de datos: el monto sale del pedido ya validado por create_order().
      const r = await sb(env, `orders?reference=eq.${encodeURIComponent(reference)}&select=total,status,pay_method`);
      const rows = r.ok ? await r.json() : [];
      const o = rows[0];
      if (!o || o.pay_method !== "Wompi" || o.status !== "pendiente") return out({ error: "Pedido no válido para pago" }, 400);
      total = o.total;
    } else {
      // Modo sin base de datos: se recalcula con prices.json.
      if (!Array.isArray(items) || !items.length || items.length > 50) return out({ error: "Carrito inválido" }, 400);
      let sub = 0;
      for (const it of items) {
        const price = PRICES[it.id], qty = Number(it.qty);
        if (!price || !Number.isInteger(qty) || qty < 1 || qty > 10) return out({ error: "Producto inválido" }, 400);
        sub += price * qty;
      }
      total = sub + (sub >= FREE_SHIPPING_FROM ? 0 : SHIPPING);
    }
    const amountInCents = total * 100;
    const signature = await hex(`${reference}${amountInCents}COP${env.WOMPI_INTEGRITY_SECRET}`);
    return out({ reference, amountInCents, currency: "COP", signature });
  },
};

// Webhook de eventos de Wompi. checksum = SHA256( valores de signature.properties + timestamp + secreto de eventos )
export async function webhook(req, env) {
  if (req.method !== "POST") return new Response("Método no permitido", { status: 405 });
  let ev;
  try { ev = await req.json(); } catch { return new Response("JSON inválido", { status: 400 }); }
  const props = ev?.signature?.properties, checksum = ev?.signature?.checksum;
  if (!Array.isArray(props) || !checksum || ev.timestamp == null) return new Response("Evento inválido", { status: 400 });
  const expected = await hex(props.map((p) => pick(ev.data, p)).join("") + ev.timestamp + env.WOMPI_EVENTS_SECRET);
  if (expected.toLowerCase() !== String(checksum).toLowerCase()) return new Response("Firma inválida", { status: 401 });

  const tx = ev.data?.transaction;
  if (ev.event === "transaction.updated" && tx?.status === "APPROVED" && /^EXTRA-/.test(tx.reference || "")) {
    // Solo se marca pagado si el monto coincide con el del pedido y sigue pendiente.
    const r = await sb(env, `orders?reference=eq.${encodeURIComponent(tx.reference)}&status=eq.pendiente&total=eq.${Math.round(tx.amount_in_cents / 100)}`, {
      method: "PATCH", body: JSON.stringify({ status: "pagado", wompi_tx: tx.id }),
    });
    if (!r.ok) return new Response("Error al actualizar", { status: 500 });
  }
  return new Response("ok", { status: 200 });
}

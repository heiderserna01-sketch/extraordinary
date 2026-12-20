// Supabase Edge Function "wompi": firma de integridad + webhook de confirmación de pagos.
// Secretos (Supabase → Edge Functions → Secrets; nunca en GitHub): WOMPI_INTEGRITY_SECRET, WOMPI_EVENTS_SECRET.
// SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY los inyecta Supabase automáticamente.
// Rutas:  POST /wompi/sign     firma el monto del pedido ya guardado por create_order()
//         POST /wompi/webhook  Wompi avisa el resultado del pago; marca el pedido «pagado»
const ALLOWED_ORIGIN = "https://heiderserna01-sketch.github.io";
const env = (k: string) => Deno.env.get(k) ?? "";
const hex = async (s: string) =>
  [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join("");
const sb = (path: string, init: RequestInit = {}) =>
  fetch(env("SUPABASE_URL") + "/rest/v1/" + path, {
    ...init,
    headers: { apikey: env("SUPABASE_SERVICE_ROLE_KEY"), Authorization: "Bearer " + env("SUPABASE_SERVICE_ROLE_KEY"), "Content-Type": "application/json", Prefer: "return=representation", ...(init.headers || {}) },
  });
const pick = (obj: any, path: string) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);

Deno.serve(async (req) => {
  const { pathname } = new URL(req.url);
  if (pathname.endsWith("/webhook")) return webhook(req);
  const cors = { "Access-Control-Allow-Origin": ALLOWED_ORIGIN, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info", Vary: "Origin" };
  const out = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return out({ error: "Método no permitido" }, 405);
  if (req.headers.get("Origin") !== ALLOWED_ORIGIN) return out({ error: "Origen no permitido" }, 403);
  if (!env("WOMPI_INTEGRITY_SECRET")) return out({ error: "Wompi no está configurado" }, 503);
  let body: any;
  try { body = await req.json(); } catch { return out({ error: "JSON inválido" }, 400); }
  const reference = body?.reference;
  if (typeof reference !== "string" || !/^EXTRA-[A-Za-z0-9-]{6,40}$/.test(reference)) return out({ error: "Referencia inválida" }, 400);
  // El monto sale del pedido que ya validó create_order(): el navegador no puede alterarlo.
  const r = await sb(`orders?reference=eq.${encodeURIComponent(reference)}&select=total,status,pay_method`);
  const rows = r.ok ? await r.json() : [];
  const o = rows[0];
  if (!o || o.pay_method !== "Wompi" || o.status !== "pendiente") return out({ error: "Pedido no válido para pago" }, 400);
  const amountInCents = o.total * 100;
  const signature = await hex(`${reference}${amountInCents}COP${env("WOMPI_INTEGRITY_SECRET")}`);
  return out({ reference, amountInCents, currency: "COP", signature });
});

// checksum = SHA256( valores de signature.properties + timestamp + secreto de eventos )
async function webhook(req: Request) {
  if (req.method !== "POST") return new Response("Método no permitido", { status: 405 });
  if (!env("WOMPI_EVENTS_SECRET")) return new Response("Wompi no está configurado", { status: 503 });
  let ev: any;
  try { ev = await req.json(); } catch { return new Response("JSON inválido", { status: 400 }); }
  const props = ev?.signature?.properties, checksum = ev?.signature?.checksum;
  if (!Array.isArray(props) || !checksum || ev.timestamp == null) return new Response("Evento inválido", { status: 400 });
  const expected = await hex(props.map((p: string) => pick(ev.data, p)).join("") + ev.timestamp + env("WOMPI_EVENTS_SECRET"));
  if (expected.toLowerCase() !== String(checksum).toLowerCase()) return new Response("Firma inválida", { status: 401 });
  const tx = ev.data?.transaction;
  if (ev.event === "transaction.updated" && tx?.status === "APPROVED" && /^EXTRA-/.test(tx.reference || "")) {
    // Solo se marca pagado si el monto coincide y el pedido sigue pendiente.
    const r = await sb(`orders?reference=eq.${encodeURIComponent(tx.reference)}&status=eq.pendiente&total=eq.${Math.round(tx.amount_in_cents / 100)}`, {
      method: "PATCH", body: JSON.stringify({ status: "pagado", wompi_tx: tx.id }),
    });
    if (!r.ok) return new Response("Error al actualizar", { status: 500 });
  }
  return new Response("ok", { status: 200 });
}

// Cloudflare Worker (plan gratuito) — firma de integridad de Wompi.
// El monto se recalcula AQUÍ con los precios oficiales (prices.json): el navegador no puede alterarlo.
// Secretos (nunca en el repositorio): WOMPI_INTEGRITY_SECRET. Variable: ALLOWED_ORIGIN.
import PRICES from "./prices.json";

const FREE_SHIPPING_FROM = 200000, SHIPPING = 12000; // mantener igual que CONFIG en app.js

const hex = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))]
  .map((b) => b.toString(16).padStart(2, "0")).join("");

export default {
  async fetch(req, env) {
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
    if (!Array.isArray(items) || !items.length || items.length > 50) return out({ error: "Carrito inválido" }, 400);

    let sub = 0;
    for (const it of items) {
      const price = PRICES[it.id], qty = Number(it.qty);
      if (!price || !Number.isInteger(qty) || qty < 1 || qty > 10) return out({ error: "Producto inválido" }, 400);
      sub += price * qty;
    }
    const total = sub + (sub >= FREE_SHIPPING_FROM ? 0 : SHIPPING);
    const amountInCents = total * 100;
    const signature = await hex(`${reference}${amountInCents}COP${env.WOMPI_INTEGRITY_SECRET}`);
    return out({ reference, amountInCents, currency: "COP", signature });
  },
};

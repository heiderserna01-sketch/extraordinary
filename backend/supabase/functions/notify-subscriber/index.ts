// Edge Function "notify-subscriber": avisa por correo cuando alguien se suscribe.
// La dispara un trigger de la base de datos (public.notify_new_subscriber) con el id del suscriptor.
// Secretos (Supabase → Edge Functions → Secrets): RESEND_API_KEY (resend.com) y NOTIFY_EMAIL (a quién avisar).
// Es seguro dejarla sin JWT: solo envía el aviso de filas que existen y aún no fueron notificadas.
const env = (k: string) => Deno.env.get(k) ?? "";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const sb = (path: string, init: RequestInit = {}) =>
  fetch(env("SUPABASE_URL") + "/rest/v1/" + path, {
    ...init,
    headers: { apikey: env("SUPABASE_SERVICE_ROLE_KEY"), Authorization: "Bearer " + env("SUPABASE_SERVICE_ROLE_KEY"), "Content-Type": "application/json", ...(init.headers || {}) },
  });

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Método no permitido", { status: 405 });
  let id: unknown;
  try { id = (await req.json())?.id; } catch { return new Response("JSON inválido", { status: 400 }); }
  if (!Number.isInteger(id)) return new Response("id inválido", { status: 400 });
  if (!env("RESEND_API_KEY") || !env("NOTIFY_EMAIL")) return new Response("Avisos no configurados", { status: 503 });

  const r = await sb(`subscribers?id=eq.${id}&notified_at=is.null&select=email,created_at`);
  const row = (r.ok ? await r.json() : [])[0];
  if (!row) return new Response("ok", { status: 200 }); // no existe o ya se avisó

  const total = await sb("subscribers?select=id", { headers: { Prefer: "count=exact", Range: "0-0" } });
  const count = (total.headers.get("content-range") || "").split("/")[1] || "";
  const when = new Date(row.created_at).toLocaleString("es-CO", { timeZone: "America/Bogota" });
  const mail = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + env("RESEND_API_KEY"), "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "EXTRAORDINARY <onboarding@resend.dev>",
      to: [env("NOTIFY_EMAIL")],
      subject: "Nuevo suscriptor: " + row.email,
      html: `<p><b>Nuevo suscriptor en EXTRAORDINARY</b></p><p>${esc(row.email)}</p><p style="color:#666">${esc(when)}${count ? " · total de suscriptores: " + esc(count) : ""}</p>`,
      text: `Nuevo suscriptor en EXTRAORDINARY\n${row.email}\n${when}${count ? "\nTotal de suscriptores: " + count : ""}`,
    }),
  });
  if (!mail.ok) return new Response("No se pudo enviar el correo", { status: 502 });
  await sb(`subscribers?id=eq.${id}`, { method: "PATCH", body: JSON.stringify({ notified_at: new Date().toISOString() }) });
  return new Response("ok", { status: 200 });
});

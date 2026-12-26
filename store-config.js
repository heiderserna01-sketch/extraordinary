// Conexión con Supabase. Vacío = la tienda funciona con el catálogo estático de app.js.
// Estos dos valores son PÚBLICOS por diseño (la seguridad la da RLS en la base de datos).
// NUNCA pongas aquí la "service_role key".
window.XO_REMOTE = { url: "https://llejdgbkqcfolyuwhzxs.supabase.co", anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsZWpkZ2JrcWNmb2x5dXdoenhzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3MzIzMjUsImV4cCI6MjExMzMwODMyNX0.rfKoAIRaqNZg5UqzOggTP13hAXN1y8SoVDQNPIIl_KY" };

// Analítica: pega tu ID de medición de GA4 (G-XXXXXXXXXX). Vacío = no se carga nada. Solo se activa si el visitante acepta.
window.XO_ANALYTICS = { ga4: "" };

// Tu NIT o cédula: escríbelo entre las comillas y aparece en el pie de página y en las páginas legales.
window.XO_ID = "";

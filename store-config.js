// Conexión con Supabase. Vacío = la tienda funciona con el catálogo estático de app.js.
// Estos dos valores son PÚBLICOS por diseño (la seguridad la da RLS en la base de datos).
// NUNCA pongas aquí la "service_role key".
window.XO_REMOTE = { url: "", anonKey: "" };

// Analítica: pega tu ID de medición de GA4 (G-XXXXXXXXXX). Vacío = no se carga nada. Solo se activa si el visitante acepta.
window.XO_ANALYTICS = { ga4: "" };

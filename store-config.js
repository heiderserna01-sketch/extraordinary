// Conexión con Supabase. Vacío = la tienda funciona con el catálogo estático de app.js.
// Estos dos valores son PÚBLICOS por diseño (la seguridad la da RLS en la base de datos).
// NUNCA pongas aquí la "service_role key".
window.XO_REMOTE = { url: "", anonKey: "" };

# Backend de EXTRAORDINARY (Fase 3) — guía de activación

Todo es **gratuito** para empezar: Supabase (base de datos + login + fotos), Cloudflare Workers (firma de pagos)
y GitHub Pages (la tienda). Mientras no completes la configuración, **la tienda sigue funcionando exactamente como hoy**
con el catálogo de `app.js` y pedidos por WhatsApp.

## 1. Supabase (base de datos, login del panel, fotos)
1. Crea un proyecto en https://supabase.com (plan Free). Guarda la contraseña de la base de datos.
2. **SQL Editor → New query**: pega y ejecuta `backend/supabase/schema.sql`. Luego ejecuta `backend/supabase/seed.sql`
   (carga los 104 productos actuales).
3. **Authentication → Users → Add user**: crea tu usuario administrador (correo + contraseña fuerte).
   Copia su `UID`.
4. Autoriza ese usuario como administrador (SQL Editor):
   ```sql
   insert into public.admins(user_id) values ('PEGA-AQUI-EL-UID');
   ```
5. **Project Settings → API**: copia `Project URL` y la clave **anon public**.
   Pégalas en `store-config.js`. (La anon key es pública por diseño; la seguridad la dan las reglas RLS.
   **Nunca** pongas la `service_role key` en la tienda ni en GitHub.)
6. Sube los cambios. El panel queda en `https://TU-USUARIO.github.io/extraordinary/admin/`.

## 2. Qué hace cada cosa
- **Tienda**: lee productos, disponibilidad por talla y ajustes desde Supabase (si falla, usa el catálogo estático).
  Los pedidos se registran con la función `create_order`, que **recalcula precios, envío y cupón en el servidor**
  (nadie puede alterar el valor desde el navegador) y descuenta inventario de forma atómica.
- **Inventario**: solo se controla lo que tú ingreses. Talla sin cantidad = sin control (siempre disponible).
  Con cantidad 0 aparece «agotada». Cancelar un pedido devuelve las unidades.
- **Panel** (`/admin/`): reportes, productos (con subida de fotos), inventario con alertas, pedidos (estados y
  cancelación), clientes (historial), cupones y configuración. Solo entran usuarios en la tabla `admins`.

## 3. Pagos con Wompi + confirmación automática (Edge Function de Supabase)
Wompi **cobra una comisión por transacción** (confirma la tarifa vigente en wompi.co).
La función `supabase/functions/wompi/index.ts` ya está desplegada en el proyecto (rutas `/sign` y `/webhook`).
1. Cuenta de comercio en Wompi → Desarrolladores: copia la **llave pública** (`pub_test_…` / `pub_prod_…`), el
   **secreto de integridad** y el **secreto de eventos**.
2. Supabase → Edge Functions → **Secrets**: crea `WOMPI_INTEGRITY_SECRET` y `WOMPI_EVENTS_SECRET`
   (nunca en GitHub ni en el chat).
3. En `app.js → CONFIG.wompi` pon `publicKey` y `env` ("test" o "prod"). `signatureEndpoint` ya apunta a la función.
4. En Wompi → Desarrolladores → **URL de eventos**:
   `https://llejdgbkqcfolyuwhzxs.supabase.co/functions/v1/wompi/webhook`
5. Prueba primero con llaves de **pruebas**. Cuando un pago se aprueba, el webhook (verificando su firma y que el
   monto coincida) cambia el pedido a «pagado» sin intervención.
(`wompi-worker.js` es una alternativa en Cloudflare; no hace falta usarla.)

Notas: si un cliente abandona el pago de Wompi, su pedido queda «pendiente» y reserva el inventario; cancélalo
desde el panel para liberar las unidades. Si cambias precios en `app.js` y NO usas Supabase, regenera `prices.json`.

## 4. Seguridad
- RLS activo en todas las tablas; el público solo puede **leer** catálogo/disponibilidad/ajustes y **crear pedidos** por RPC.
- Pedidos, clientes y cupones solo los ve un administrador.
- Contraseñas: las maneja Supabase Auth (nunca texto plano). El panel usa la sesión del navegador (se cierra al cerrar la pestaña).
- Datos de clientes: cumple la Ley 1581 de 2012 publicando una política de tratamiento de datos (pendiente de redactar con tus datos reales).

## 5. Archivos
`supabase/schema.sql` (tablas, RLS, funciones) · `supabase/seed.sql` (catálogo inicial) · `wompi-worker.js`,
`wrangler.toml`, `prices.json` (Worker) · `../admin/` (panel) · `../sb.js` (cliente) · `../store-config.js`.

## Fase 4 — SEO, analítica y conversión

- **Imágenes**: tras añadir/cambiar fotos en `img/`, ejecuta `python3 tools/optimize-images.py` (genera `.webp` y miniaturas en `img/t/`).
- **Páginas de producto y sitemap**: `NODE_PATH=$(npm root -g) node tools/build-seo.js` genera `producto/<slug>/index.html` (ids ≤ 108) y `sitemap.xml`. Repetir si cambia el catálogo. Los productos creados desde el admin (id ≥ 109) funcionan en `#/producto/ID` pero no tienen página estática hasta ampliar el script.
- **Google Analytics 4**: pon tu ID (`G-XXXX`) en `store-config.js` → `XO_ANALYTICS.ga4`. Solo se carga si el visitante acepta cookies.
- **Search Console**: pega la etiqueta de verificación en el comentario marcado en `index.html` y envía `sitemap.xml`.
- **Boletín y precio tachado**: requieren volver a ejecutar el `schema.sql` actualizado en Supabase (tabla `subscribers`, columna `compare_price`). Los correos se ven en Admin → Suscriptores.

## 4. Aviso por correo de nuevos suscriptores
Un trigger de la base de datos llama a la Edge Function `notify-subscriber`, que envía un correo con Resend.
1. Crea una cuenta gratis en resend.com **con el mismo correo que recibirá los avisos** (con el remitente de prueba
   `onboarding@resend.dev` solo se puede enviar al correo de la cuenta de Resend).
2. En Resend → API Keys → crea una llave. En Supabase → Edge Functions → **Secrets** crea:
   `RESEND_API_KEY` (la llave) y `NOTIFY_EMAIL` (el correo que recibe los avisos). Nunca en GitHub ni en el chat.
3. Cada suscripción nueva envía un correo y marca `subscribers.notified_at`. Si aún no hay secretos, el aviso no se
   envía (la suscripción sí se guarda) y esa fila queda sin notificar.

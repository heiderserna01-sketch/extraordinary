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

## 3. Pagos con Wompi (opcional) + confirmación automática
Wompi **cobra una comisión por transacción** (confirma la tarifa vigente en wompi.co).
1. Cuenta de comercio en Wompi → copia la **llave pública**, el **secreto de integridad** y el **secreto de eventos**.
2. Despliega el Worker (Cloudflare, plan gratis):
   ```bash
   cd backend
   npx wrangler login
   npx wrangler secret put WOMPI_INTEGRITY_SECRET
   npx wrangler secret put WOMPI_EVENTS_SECRET
   npx wrangler secret put SUPABASE_SERVICE_KEY     # clave service_role de Supabase (solo aquí, nunca en GitHub)
   # edita wrangler.toml: SUPABASE_URL = "https://TU-PROYECTO.supabase.co"
   npx wrangler deploy
   ```
3. En `app.js → CONFIG.wompi` pon `publicKey`, `env` ("test" o "prod") y `signatureEndpoint` (la URL del Worker,
   termina en `.workers.dev`, **sin** `/webhook`).
4. En el panel de Wompi → Desarrolladores → **URL de eventos**: `https://TU-WORKER.workers.dev/webhook`.
5. Prueba primero con llaves de **pruebas**. Cuando un pago se aprueba, el webhook (verificando su firma y que el
   monto coincida) cambia el pedido a «pagado» sin intervención.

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

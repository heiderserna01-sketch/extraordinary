# Pagos con Wompi — guía de activación

La tienda es estática (GitHub Pages). Wompi exige una **firma de integridad** calculada con un secreto,
que no puede estar en el navegador. Este Worker de Cloudflare (plan gratuito) la calcula y además
**recalcula el monto** con los precios oficiales (`prices.json`).

## Pasos
1. Crea tu cuenta en Wompi (comercios) y, en el panel de desarrolladores, copia:
   - **Llave pública** (`pub_test_…` para pruebas, `pub_prod_…` para producción)
   - **Secreto de integridad** (`test_integrity_…` / `prod_integrity_…`) → **no lo compartas ni lo subas a GitHub**.
2. Crea una cuenta gratuita en Cloudflare y despliega:
   ```bash
   cd backend
   npx wrangler login
   npx wrangler secret put WOMPI_INTEGRITY_SECRET   # pega el secreto
   npx wrangler deploy
   ```
   Te dará una URL tipo `https://extraordinary-wompi.TU-USUARIO.workers.dev`.
3. En `app.js`, sección `CONFIG.wompi`, completa `publicKey`, `env` ("test" o "prod") y `signatureEndpoint`.
4. Prueba primero con llave de **pruebas** (tarjetas de prueba de Wompi). Cuando todo salga bien, cambia a producción.

## Importante
- Si cambias precios en `app.js`, regenera `prices.json` y vuelve a desplegar (`npx wrangler deploy`).
- La página `pago.html` consulta el estado real de la transacción en Wompi. Un pago solo se muestra como
  aprobado si Wompi responde `APPROVED`.
- Para que el pedido llegue **automáticamente** a ti sin depender de que el cliente vuelva a la página, se
  necesita el webhook de eventos de Wompi + una base de datos (Fase 3, panel administrativo).
- Wompi cobra una comisión por transacción: confirma la tarifa vigente en wompi.co.

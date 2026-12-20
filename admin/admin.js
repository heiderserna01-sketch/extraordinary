/* Panel administrativo EXTRAORDINARY — habla con Supabase; toda la seguridad está en RLS (ver backend/supabase/schema.sql). */
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => "$" + Math.round(n || 0).toLocaleString("es-CO");
const fdate = (d) => new Date(d).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" });
const SIZES = ["S", "M", "L", "XL"], SIZES_W = ["XS", "S", "M", "L"];
const STATUS = ["pendiente", "pagado", "enviado", "entregado", "cancelado"];
let tt; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2600); }
const view = $("#view");
const TABS = [["reportes", "Reportes"], ["productos", "Productos"], ["inventario", "Inventario"], ["pedidos", "Pedidos"], ["clientes", "Clientes"], ["promos", "Promociones"], ["suscriptores", "Suscriptores"], ["admins", "Administradores"], ["config", "Configuración"]];
let tab = "reportes", cache = {};

async function guard(fn) { try { return await fn(); } catch (e) { if (e.status === 401 || /JWT/i.test(e.message)) { SB.logout(); location.reload(); return; } toast("Error: " + e.message); console.error(e); } }

async function boot() {
  if (!SB.enabled()) { $("#noconf").hidden = false; return; }
  if (SB.session()) { try { if (await SB.rpc("is_admin")) return start(); } catch (e) {} SB.logout(); }
  $("#login").hidden = false;
}
$("#lf").addEventListener("submit", async (e) => {
  e.preventDefault(); $("#lErr").textContent = "";
  try {
    const u = await SB.login($("#lEmail").value.trim().toLowerCase(), $("#lPass").value);
    if (!(await SB.rpc("is_admin"))) { SB.logout(); $("#lErr").textContent = "Esta cuenta no tiene permisos de administrador."; return; }
    $("#who").textContent = u.email; start();
  } catch (err) { $("#lErr").textContent = "Correo o contraseña incorrectos."; }
});
$("#out").onclick = () => { SB.logout(); location.reload(); };
function start() {
  $("#login").hidden = true; $("#app").hidden = false;
  const s = SB.session(); if (s && s.user) $("#who").textContent = s.user.email;
  guard(async () => { const me = (await SB.rpc("list_admins")).find((a) => a.is_me); if (me && me.name) $("#who").textContent = me.name; });
  $("#tabs").innerHTML = TABS.map(([k, l]) => `<button data-t="${k}">${l}</button>`).join("");
  $("#tabs").onclick = (e) => { const b = e.target.closest("button"); if (b) go(b.dataset.t); };
  go("reportes");
}
const side = () => $("#side");
function menu(open) { side().classList.toggle("open", open); $("#scrim").classList.toggle("show", open); document.body.classList.toggle("noscroll", open); $("#burger").setAttribute("aria-expanded", open); }
$("#burger").onclick = () => menu(!side().classList.contains("open"));
$("#scrim").onclick = () => menu(false);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });
window.matchMedia("(min-width:900px)").addEventListener("change", (m) => { if (m.matches) menu(false); });
function go(t) { tab = t; menu(false); const lb = TABS.find((x) => x[0] === t); $("#curtab").textContent = lb ? lb[1] : ""; document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.t === t)); view.innerHTML = "<p>Cargando…</p>"; guard(() => VIEWS[t]()); }

const getProducts = async () => (cache.products = await SB.select("products", { select: "*", order: "id.asc" }));
const getStock = async () => (cache.stock = await SB.select("stock", { select: "*" }));
const getSettings = async () => Object.fromEntries((await SB.select("settings", { select: "*" })).map((x) => [x.key, x.value]));
const sizesOf = (p) => (p.gender === "mujer" ? SIZES_W : SIZES);

const VIEWS = {
  /* ===== REPORTES ===== */
  async reportes() {
    const [orders, items, stock, products, S] = await Promise.all([
      SB.select("orders", { select: "id,status,total,created_at", order: "created_at.desc", limit: 5000 }),
      SB.select("order_items", { select: "product_name,qty,unit_price,orders!inner(status)", "orders.status": "neq.cancelado", limit: 20000 }),
      getStock(), getProducts(), getSettings()]);
    const low = +S.low_stock_threshold || 3;
    const ok = orders.filter((o) => o.status !== "cancelado"), paid = orders.filter((o) => ["pagado", "enviado", "entregado"].includes(o.status));
    const now = new Date(), m0 = new Date(now.getFullYear(), now.getMonth(), 1);
    const sum = (a) => a.reduce((s, o) => s + o.total, 0);
    const top = {}; items.forEach((i) => { top[i.product_name] = (top[i.product_name] || 0) + i.qty; });
    const topL = Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 8), mx = topL[0] ? topL[0][1] : 1;
    const out = stock.filter((s) => s.qty === 0).length, lows = stock.filter((s) => s.qty > 0 && s.qty <= low).length;
    view.innerHTML = `<h2>Reportes</h2><div class="grid2">
      <div class="kpi"><b>${money(sum(paid))}</b><span>Ingresos confirmados (pagado/enviado/entregado)</span></div>
      <div class="kpi"><b>${money(sum(ok))}</b><span>Ventas totales sin cancelados</span></div>
      <div class="kpi"><b>${money(sum(ok.filter((o) => new Date(o.created_at) >= m0)))}</b><span>Ventas de este mes</span></div>
      <div class="kpi"><b>${orders.filter((o) => o.status === "pendiente").length}</b><span>Pedidos pendientes</span></div>
      <div class="kpi"><b>${ok.length}</b><span>Pedidos (sin cancelados)</span></div>
      <div class="kpi"><b class="${out ? "warn" : ""}">${out}</b><span>Tallas agotadas</span></div>
      <div class="kpi"><b class="${lows ? "warn" : ""}">${lows}</b><span>Tallas con inventario bajo (≤ ${low})</span></div>
      <div class="kpi"><b>${products.filter((p) => p.active).length}</b><span>Productos activos</span></div></div>
      <div class="panel mt"><h3>Productos más vendidos</h3>${topL.length ? topL.map(([n, q]) => `<div class="row" style="margin:6px 0"><span style="width:200px">${esc(n)}</span><div class="bar" style="flex:1;min-width:120px"><i style="width:${(q / mx) * 100}%"></i></div><b>${q}</b></div>`).join("") : "<p>Aún no hay ventas.</p>"}</div>
      <div class="panel"><h3>Pedidos por estado</h3><div class="row">${STATUS.map((s) => `<span class="pill st-${s}">${s}: ${orders.filter((o) => o.status === s).length}</span>`).join("")}</div></div>`;
  },

  /* ===== PRODUCTOS ===== */
  async productos() {
    const ps = await getProducts();
    view.innerHTML = `<h2>Productos</h2><div class="row"><input id="pq" placeholder="Buscar…" style="max-width:260px;margin:0"><button class="btn sm" id="pnew">+ Nuevo producto</button></div>
      <div id="pform"></div><div class="panel mt"><table><thead><tr><th></th><th>Nombre</th><th>Cat.</th><th>Género</th><th>Precio</th><th>Estado</th><th></th></tr></thead><tbody id="pbody"></tbody></table></div>`;
    const draw = () => {
      const q = $("#pq").value.toLowerCase();
      $("#pbody").innerHTML = ps.filter((p) => (p.name + p.cat + p.color).toLowerCase().includes(q)).map((p) => `<tr><td><img class="thumb" src="${esc(p.img.startsWith("http") ? p.img : "../" + p.img)}" alt=""></td><td><b>${esc(p.name)}</b><br><small>${esc(p.color)}</small></td><td>${esc(p.cat)}</td><td>${esc(p.gender)}</td><td>${money(p.price)}</td><td>${p.active ? "Activo" : '<span class="pill">Oculto</span>'}</td><td><button class="btn sm ghost" data-e="${p.id}">Editar</button></td></tr>`).join("");
    };
    draw(); $("#pq").oninput = draw;
    $("#pbody").onclick = (e) => { const b = e.target.closest("[data-e]"); if (b) form(ps.find((p) => p.id == b.dataset.e)); };
    $("#pnew").onclick = () => form(null);
    function form(p) {
      const v = p || { name: "", color: "", cat: "Diseños", gender: "hombre", price: 35000, img: "", photo: false, badge: null, description: "", active: true };
      $("#pform").innerHTML = `<form class="panel mt form" id="pf"><h3 class="full">${p ? "Editar" : "Nuevo"} producto</h3>
        <label>Nombre<input name="name" required maxlength="120" value="${esc(v.name)}"></label>
        <label>Color<input name="color" required value="${esc(v.color)}"></label>
        <label>Categoría<input name="cat" required value="${esc(v.cat)}"></label>
        <label>Género<select name="gender"><option ${v.gender === "hombre" ? "selected" : ""}>hombre</option><option ${v.gender === "mujer" ? "selected" : ""}>mujer</option></select></label>
        <label>Precio (COP)<input name="price" type="number" min="0" step="500" required value="${v.price}"></label>
        <label>Precio anterior (opcional, para mostrar oferta)<input name="compare_price" type="number" min="0" step="500" value="${v.compare_price || ""}" placeholder="vacío = sin oferta"></label>
        <label>Etiqueta<select name="badge"><option value="">(ninguna)</option>${["NUEVO", "TOP", "LIMITADO"].map((b) => `<option ${v.badge === b ? "selected" : ""}>${b}</option>`).join("")}</select></label>
        <label class="full">Descripción<textarea name="description" rows="3">${esc(v.description)}</textarea></label>
        <label>Foto (archivo)<input type="file" name="file" accept="image/jpeg,image/png,image/webp"></label>
        <label>…o URL/ruta de la foto<input name="img" value="${esc(v.img)}"></label>
        <label><input type="checkbox" name="photo" style="display:inline;width:auto" ${v.photo ? "checked" : ""}> Foto con modelo (recorte vertical)</label>
        <label><input type="checkbox" name="active" style="display:inline;width:auto" ${v.active ? "checked" : ""}> Visible en la tienda</label>
        <div class="full row"><button class="btn" type="submit">Guardar</button><button class="btn ghost" type="button" id="pc">Cancelar</button>${p ? '<button class="btn danger" type="button" id="pd">Eliminar</button>' : ""}</div></form>`;
      $("#pc").onclick = () => ($("#pform").innerHTML = "");
      if (p) $("#pd").onclick = () => guard(async () => { if (!confirm("¿Eliminar «" + p.name + "» definitivamente? Los pedidos anteriores se conservan.")) return; await SB.remove("products", { id: "eq." + p.id }); toast("Producto eliminado"); go("productos"); });
      $("#pf").onsubmit = (e) => { e.preventDefault(); guard(async () => {
        const f = new FormData(e.target); let img = f.get("img").trim(); const file = f.get("file");
        if (file && file.size) { if (file.size > 3e6) return toast("La foto pesa más de 3 MB"); img = await SB.upload(file, Date.now() + "-" + file.name.replace(/[^\w.-]/g, "_")); }
        if (!img) return toast("Falta la foto");
        if (f.get("compare_price") && +f.get("compare_price") <= +f.get("price")) return toast("El precio anterior debe ser mayor al precio actual");
        const row = { name: f.get("name").trim(), color: f.get("color").trim(), cat: f.get("cat").trim(), gender: f.get("gender"), price: +f.get("price"), compare_price: f.get("compare_price") ? +f.get("compare_price") : null, badge: f.get("badge") || null, description: f.get("description").trim(), img, photo: f.get("photo") === "on", active: f.get("active") === "on" };
        p ? await SB.update("products", { id: "eq." + p.id }, row) : await SB.insert("products", [row]);
        toast("Guardado ✓"); go("productos"); }); };
      $("#pform").scrollIntoView({ behavior: "smooth" });
    }
  },

  /* ===== INVENTARIO ===== */
  async inventario() {
    const [ps, st, S] = await Promise.all([getProducts(), getStock(), getSettings()]);
    const low = +S.low_stock_threshold || 3, map = {}; st.forEach((s) => ((map[s.product_id] = map[s.product_id] || {})[s.size] = s.qty));
    const alerts = []; st.forEach((s) => { if (s.qty <= low) { const p = ps.find((x) => x.id === s.product_id); if (p) alerts.push(`${esc(p.name)} (${s.size}): <b class="warn">${s.qty === 0 ? "AGOTADA" : s.qty + " uds"}</b>`); } });
    view.innerHTML = `<h2>Inventario</h2><div class="panel"><b>Alertas</b> (≤ ${low}): ${alerts.length ? "<br>" + alerts.join("<br>") : "ninguna"}</div>
      <p>Escribe la cantidad disponible por talla. <b>Vacío = sin control</b> (la talla siempre aparece disponible). Cada pedido descuenta automáticamente; al cancelar se devuelve.</p>
      <div class="panel"><table><thead><tr><th>Producto</th><th>Existencias por talla</th><th></th></tr></thead><tbody>${ps.map((p) => `<tr data-id="${p.id}"><td><b>${esc(p.name)}</b><br><small>${esc(p.color)} · ${esc(p.gender)}</small></td><td>${sizesOf(p).map((z) => { const q = map[p.id] && map[p.id][z]; return `<label style="display:inline-block;margin:0 8px 0 0">${z}<input class="stk ${q === 0 ? "out" : q !== undefined && q <= low ? "low" : ""}" data-s="${z}" type="number" min="0" value="${q === undefined ? "" : q}" placeholder="—"></label>`; }).join("")}</td><td><button class="btn sm" data-save="${p.id}">Guardar</button></td></tr>`).join("")}</tbody></table></div>`;
    view.onclick = (e) => { const b = e.target.closest("[data-save]"); if (!b) return; guard(async () => {
      const id = +b.dataset.save, tr = b.closest("tr"), up = [], del = [];
      tr.querySelectorAll(".stk").forEach((i) => { const z = i.dataset.s; if (i.value === "") del.push(z); else up.push({ product_id: id, size: z, qty: Math.max(0, parseInt(i.value, 10) || 0) }); });
      if (up.length) await SB.upsert("stock", up, "product_id,size");
      for (const z of del) await SB.remove("stock", { product_id: "eq." + id, size: "eq." + z });
      toast("Inventario guardado ✓"); }); };
  },

  /* ===== PEDIDOS ===== */
  async pedidos() {
    const os = (cache.orders = await SB.select("orders", { select: "*", order: "created_at.desc", limit: 1000 }));
    view.innerHTML = `<h2>Pedidos</h2><div class="row"><select id="of" style="max-width:200px;margin:0"><option value="">Todos los estados</option>${STATUS.map((s) => `<option>${s}</option>`).join("")}</select><input id="oq" placeholder="Buscar nombre, teléfono o referencia…" style="max-width:320px;margin:0"></div>
      <div id="odet"></div><div class="panel mt"><table><thead><tr><th>Fecha</th><th>Referencia</th><th>Cliente</th><th>Total</th><th>Pago</th><th>Estado</th></tr></thead><tbody id="ob"></tbody></table></div>`;
    const draw = () => { const f = $("#of").value, q = $("#oq").value.toLowerCase();
      $("#ob").innerHTML = os.filter((o) => (!f || o.status === f) && (o.name + o.phone + o.reference).toLowerCase().includes(q)).map((o) => `<tr style="cursor:pointer" data-o="${o.id}"><td>${fdate(o.created_at)}</td><td>${esc(o.reference)}</td><td>${esc(o.name)}<br><small>${esc(o.city)}</small></td><td>${money(o.total)}</td><td>${esc(o.pay_method)}</td><td><span class="pill st-${o.status}">${o.status}</span></td></tr>`).join("") || '<tr><td colspan="6">Sin pedidos.</td></tr>'; };
    draw(); $("#of").onchange = draw; $("#oq").oninput = draw;
    $("#ob").onclick = (e) => { const tr = e.target.closest("[data-o]"); if (tr) detail(os.find((o) => o.id === tr.dataset.o)); };
    async function detail(o) {
      const its = await SB.select("order_items", { select: "*", order_id: "eq." + o.id });
      $("#odet").innerHTML = `<div class="panel mt"><div class="row"><h3 style="margin:0">Pedido ${esc(o.reference)}</h3><span class="pill st-${o.status}">${o.status}</span></div>
        <div class="form mt"><div><b>Cliente</b><br>${esc(o.name)}<br>${esc(o.phone)} · ${esc(o.email)}<br><a href="https://wa.me/57${esc(o.phone.replace(/\D/g, "").replace(/^57/, ""))}" target="_blank" rel="noopener">Escribir por WhatsApp</a></div>
        <div><b>Entrega</b><br>${esc(o.address)}<br>${esc(o.city)}, ${esc(o.dep)}${o.note ? "<br><i>" + esc(o.note) + "</i>" : ""}</div>
        <div><b>Pago</b><br>${esc(o.pay_method)}${o.wompi_tx ? "<br>Wompi: " + esc(o.wompi_tx) : ""}<br>Subtotal ${money(o.subtotal)}${o.discount ? "<br>Descuento −" + money(o.discount) + " (" + esc(o.coupon) + ")" : ""}<br>Envío ${money(o.shipping)}<br><b>Total ${money(o.total)}</b></div></div>
        <table class="mt"><thead><tr><th>Producto</th><th>Talla</th><th>Cant.</th><th>Precio</th></tr></thead><tbody>${its.map((i) => `<tr><td>${esc(i.product_name)} <small>${esc(i.color)}</small></td><td>${esc(i.size)}</td><td>${i.qty}</td><td>${money(i.unit_price * i.qty)}</td></tr>`).join("")}</tbody></table>
        <div class="row mt">${o.status === "cancelado" ? "<i>Pedido cancelado (inventario devuelto).</i>" : `<select id="ns" style="max-width:180px;margin:0">${STATUS.filter((s) => s !== "cancelado").map((s) => `<option ${s === o.status ? "selected" : ""}>${s}</option>`).join("")}</select><button class="btn sm" id="nsb">Cambiar estado</button><button class="btn sm danger" id="cx">Cancelar pedido</button>`}<button class="btn sm ghost" id="cl">Cerrar</button></div></div>`;
      $("#cl").onclick = () => ($("#odet").innerHTML = "");
      if (o.status !== "cancelado") {
        $("#nsb").onclick = () => guard(async () => { await SB.update("orders", { id: "eq." + o.id }, { status: $("#ns").value }); toast("Estado actualizado ✓"); go("pedidos"); });
        $("#cx").onclick = () => guard(async () => { if (!confirm("¿Cancelar este pedido? Se devolverá el inventario.")) return; await SB.rpc("cancel_order", { oid: o.id }); toast("Pedido cancelado"); go("pedidos"); });
      }
      $("#odet").scrollIntoView({ behavior: "smooth" });
    }
  },

  /* ===== CLIENTES ===== */
  async clientes() {
    const os = await SB.select("orders", { select: "id,reference,name,phone,email,city,total,status,created_at", order: "created_at.desc", limit: 5000 });
    const cs = {}; os.forEach((o) => { const k = o.phone.replace(/\D/g, "").replace(/^57/, ""); const c = (cs[k] = cs[k] || { k, name: o.name, phone: o.phone, email: o.email, city: o.city, n: 0, tot: 0, last: o.created_at, os: [] }); c.os.push(o); if (o.status !== "cancelado") { c.n++; c.tot += o.total; } });
    const list = Object.values(cs).sort((a, b) => b.tot - a.tot);
    view.innerHTML = `<h2>Clientes</h2><div id="cdet"></div><div class="panel"><table><thead><tr><th>Cliente</th><th>Contacto</th><th>Ciudad</th><th>Compras</th><th>Total</th><th>Última</th></tr></thead><tbody>${list.map((c) => `<tr style="cursor:pointer" data-c="${esc(c.k)}"><td><b>${esc(c.name)}</b></td><td>${esc(c.phone)}<br><small>${esc(c.email)}</small></td><td>${esc(c.city)}</td><td>${c.n}</td><td>${money(c.tot)}</td><td>${fdate(c.last)}</td></tr>`).join("") || '<tr><td colspan="6">Aún no hay clientes.</td></tr>'}</tbody></table></div>`;
    view.onclick = (e) => { const tr = e.target.closest("[data-c]"); if (!tr) return; const c = cs[tr.dataset.c];
      $("#cdet").innerHTML = `<div class="panel"><h3>Historial de ${esc(c.name)}</h3><table><tbody>${c.os.map((o) => `<tr><td>${fdate(o.created_at)}</td><td>${esc(o.reference)}</td><td>${money(o.total)}</td><td><span class="pill st-${o.status}">${o.status}</span></td></tr>`).join("")}</tbody></table></div>`; };
  },

  /* ===== PROMOCIONES ===== */
  async promos() {
    const cs = await SB.select("coupons", { select: "*", order: "code.asc" });
    view.innerHTML = `<h2>Promociones y cupones</h2><form class="panel form" id="cf"><h3 class="full">Nuevo cupón</h3>
      <label>Código<input name="code" required pattern="[A-Za-z0-9_-]{3,20}" placeholder="EXTRA10"></label>
      <label>Tipo<select name="kind"><option value="percent">Porcentaje (%)</option><option value="fixed">Valor fijo (COP)</option></select></label>
      <label>Valor<input name="value" type="number" min="1" required></label>
      <label>Compra mínima (COP)<input name="min_total" type="number" min="0" value="0"></label>
      <label>Usos máximos (vacío = ilimitado)<input name="max_uses" type="number" min="1"></label>
      <label>Vence (opcional)<input name="expires_at" type="date"></label>
      <div class="full"><button class="btn" type="submit">Crear cupón</button></div></form>
      <div class="panel"><table><thead><tr><th>Código</th><th>Descuento</th><th>Mínimo</th><th>Usos</th><th>Vence</th><th>Estado</th><th></th></tr></thead><tbody>${cs.map((c) => `<tr><td><b>${esc(c.code)}</b></td><td>${c.kind === "percent" ? c.value + "%" : money(c.value)}</td><td>${money(c.min_total)}</td><td>${c.uses}${c.max_uses ? " / " + c.max_uses : ""}</td><td>${c.expires_at ? fdate(c.expires_at) : "—"}</td><td>${c.active ? "Activo" : "Pausado"}</td><td><button class="btn sm ghost" data-t="${esc(c.code)}" data-a="${c.active}">${c.active ? "Pausar" : "Activar"}</button> <button class="btn sm danger" data-d="${esc(c.code)}">Borrar</button></td></tr>`).join("") || '<tr><td colspan="7">Sin cupones.</td></tr>'}</tbody></table></div>`;
    $("#cf").onsubmit = (e) => { e.preventDefault(); guard(async () => { const f = new FormData(e.target); const kind = f.get("kind"), value = +f.get("value"); if (kind === "percent" && value > 100) return toast("El porcentaje no puede pasar de 100");
      await SB.insert("coupons", [{ code: f.get("code").trim().toUpperCase(), kind, value, min_total: +f.get("min_total") || 0, max_uses: f.get("max_uses") ? +f.get("max_uses") : null, expires_at: f.get("expires_at") ? new Date(f.get("expires_at") + "T23:59:59").toISOString() : null }]); toast("Cupón creado ✓"); go("promos"); }); };
    view.onclick = (e) => { const t = e.target.closest("[data-t]"), d = e.target.closest("[data-d]");
      if (t) guard(async () => { await SB.update("coupons", { code: "eq." + t.dataset.t }, { active: t.dataset.a !== "true" }); go("promos"); });
      if (d) guard(async () => { if (confirm("¿Borrar el cupón " + d.dataset.d + "?")) { await SB.remove("coupons", { code: "eq." + d.dataset.d }); go("promos"); } }); };
  },

  /* ===== SUSCRIPTORES ===== */
  async suscriptores() {
    const ss = await SB.select("subscribers", { select: "*", order: "created_at.desc", limit: 10000 });
    view.innerHTML = `<h2>Suscriptores (${ss.length})</h2><div class="row"><button class="btn sm" id="csv">Descargar CSV</button></div>
      <div class="panel mt"><table><thead><tr><th>Correo</th><th>Fecha</th></tr></thead><tbody>${ss.map((s) => `<tr><td>${esc(s.email)}</td><td>${fdate(s.created_at)}</td></tr>`).join("") || '<tr><td colspan="2">Aún no hay suscriptores.</td></tr>'}</tbody></table></div>`;
    $("#csv").onclick = () => { const q = (v) => '"' + String(v).replace(/"/g, '""').replace(/^[=+\-@]/, "'$&") + '"';
      const blob = new Blob(["\ufeffcorreo,fecha\n" + ss.map((s) => q(s.email) + "," + q(s.created_at)).join("\n")], { type: "text/csv" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "suscriptores.csv"; a.click(); };
  },

  /* ===== ADMINISTRADORES ===== */
  async admins() {
    const as = await SB.rpc("list_admins"), sup = (as.find((a) => a.is_me) || {}).role === "super";
    view.innerHTML = `<h2>Administradores (${as.length})</h2>
      <div class="panel"><table><thead><tr><th>Nombre</th><th>Correo</th><th>Desde</th><th></th></tr></thead><tbody>${as.map((a) => `<tr><td><b>${esc(a.name || "—")}</b>${a.is_me ? ' <span class="pill">tú</span>' : ""}${a.role === "super" ? ' <span class="pill st-entregado">Súper admin</span>' : ""}</td><td>${esc(a.email)}</td><td>${fdate(a.created_at)}</td><td class="row">${!sup || a.is_me ? "" : `<button class="btn sm ghost" data-p="${esc(a.user_id)}" data-m="${esc(a.name || a.email)}">Nueva contraseña</button>`}${sup || a.is_me ? `<button class="btn sm ghost" data-n="${esc(a.user_id)}" data-v="${esc(a.name || "")}">Editar nombre</button>` : ""}${!sup || a.is_me ? "" : `<button class="btn sm danger" data-r="${esc(a.user_id)}" data-m="${esc(a.name || a.email)}">Quitar acceso</button>`}</td></tr>`).join("")}</tbody></table></div>
      ${sup ? `<form class="panel form" id="af"><div class="full"><b>Agregar administrador</b><p>Crea una cuenta con acceso total al panel. Si el correo ya tiene cuenta, solo se le da acceso. Entrégale la contraseña por un canal privado y pídele que la cambie en Configuración.</p></div>
        <label>Nombre<input name="name" type="text" maxlength="60" autocomplete="off" placeholder="Ej: Ana Pérez" required></label>
        <label>Correo<input name="email" type="email" autocomplete="off" required></label>
        <label>Contraseña temporal (mínimo 10 caracteres, sin espacios)<input name="pw" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" minlength="10" required></label>
        <div class="full"><button class="btn" type="submit">Agregar administrador</button></div></form>` : `<div class="panel"><b>Solo el súper administrador puede agregar o quitar accesos.</b></div>`}`;
    if (sup) $("#af").onsubmit = (e) => { e.preventDefault(); const f = new FormData(e.target), email = String(f.get("email")).trim(), nm = String(f.get("name")).trim(), pw = String(f.get("pw") || "").trim();
      guard(async () => { try { const r = await SB.rpc("create_admin", { p_email: email, p_password: pw, p_name: nm }); toast(r === "creado" ? "Administrador creado ✓" : "Acceso concedido ✓"); go("admins"); }
        catch (er) { const m = er.message || ""; if (/SOLO_SUPER_ADMIN/.test(m)) return toast("Solo el súper administrador puede hacer esto"); if (/CLAVE_CORTA/.test(m)) return toast("La contraseña debe tener al menos 10 caracteres"); if (/CORREO_INVALIDO/.test(m)) return toast("Correo no válido"); throw er; } }); };
    view.querySelector("tbody").onclick = (e) => {
      const n = e.target.closest("[data-n]");
      if (n) { const v = prompt("Nombre del administrador:", n.dataset.v); if (v === null) return;
        return guard(async () => { await SB.rpc("set_admin_name", { p_user_id: n.dataset.n, p_name: v }); toast("Nombre guardado ✓"); const me = as.find((a) => a.user_id === n.dataset.n); if (me && me.is_me) $("#who").textContent = v.trim() || me.email; go("admins"); }); }
      const pw = e.target.closest("[data-p]");
      if (pw) { const v = (prompt("Nueva contraseña para " + pw.dataset.m + " (mínimo 10 caracteres, sin espacios):") || "").trim(); if (!v) return; if (v.length < 10) return toast("Mínimo 10 caracteres");
        return guard(async () => { await SB.rpc("reset_admin_password", { p_user_id: pw.dataset.p, p_password: v }); toast("Contraseña actualizada ✓ Entrégasela por un canal privado"); }); }
      const b = e.target.closest("[data-r]"); if (!b) return;
      guard(async () => { if (!confirm("¿Quitar el acceso de administrador a " + b.dataset.m + "?")) return; await SB.rpc("remove_admin", { p_user_id: b.dataset.r }); toast("Acceso retirado"); go("admins"); }); };
  },

  /* ===== CONFIGURACIÓN ===== */
  async config() {
    const S = await getSettings();
    const F = [["business_name", "Nombre comercial"], ["whatsapp", "WhatsApp (con 57, sin +)"], ["instagram", "Instagram (URL)"], ["free_shipping_from", "Envío gratis desde (COP)"], ["shipping_cost", "Costo de envío (COP)"], ["low_stock_threshold", "Alerta de inventario bajo (unidades)"]];
    view.innerHTML = `<h2>Configuración</h2><form class="panel form" id="sf">${F.map(([k, l]) => `<label>${l}<input name="${k}" value="${esc(S[k] ?? "")}"></label>`).join("")}<div class="full"><button class="btn" type="submit">Guardar</button></div></form>
      <form class="panel form" id="pf"><div class="full"><b>Cambiar contraseña</b></div>
        <label>Contraseña actual<input name="cur" type="password" autocomplete="current-password" required></label>
        <label>Nueva contraseña (mínimo 10 caracteres)<input name="n1" type="password" autocomplete="new-password" minlength="10" required></label>
        <label>Repetir nueva contraseña<input name="n2" type="password" autocomplete="new-password" minlength="10" required></label>
        <div class="full"><button class="btn" type="submit">Cambiar contraseña</button></div></form>
      <div class="panel"><b>Medios de pago</b><p>Contraentrega, transferencia, Nequi y Daviplata se coordinan por WhatsApp. El pago en línea con Wompi se activa en <code>app.js → CONFIG.wompi</code> (ver backend/README.md). Los pagos Wompi aprobados cambian el pedido a «pagado» solos cuando el webhook está configurado.</p></div>`;
    $("#pf").onsubmit = (e) => { e.preventDefault(); const f = new FormData(e.target), cur = f.get("cur"), n1 = f.get("n1"), n2 = f.get("n2");
      if (n1 !== n2) return toast("Las contraseñas nuevas no coinciden");
      if (n1.length < 10) return toast("La nueva contraseña debe tener al menos 10 caracteres");
      if (n1 === cur) return toast("La nueva contraseña debe ser distinta de la actual");
      guard(async () => { try { await SB.changePassword(cur, n1); e.target.reset(); toast("Contraseña cambiada ✓"); } catch (er) { if (er.status === 400 || er.status === 422) return toast(/invalid login/i.test(er.message) ? "La contraseña actual no es correcta" : "No se pudo cambiar: " + er.message); throw er; } }); };
    $("#sf").onsubmit = (e) => { e.preventDefault(); guard(async () => { const f = new FormData(e.target); await SB.upsert("settings", F.map(([k]) => ({ key: k, value: String(f.get(k) ?? "").trim() })), "key"); toast("Configuración guardada ✓"); }); };
  },
};
boot();

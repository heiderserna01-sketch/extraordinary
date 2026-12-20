/* Cliente mínimo de Supabase (sin dependencias): REST (PostgREST), Auth por contraseña, RPC y Storage. */
(function (g) {
  const C = () => g.XO_REMOTE || {};
  const enabled = () => !!(C().url && C().anonKey);
  const TOK = "xo_admin_session";
  const sess = () => { try { return JSON.parse(sessionStorage.getItem(TOK) || "null"); } catch (e) { return null; } };
  const hdr = (extra = {}, auth = true) => {
    const s = auth && sess();
    return { apikey: C().anonKey, Authorization: "Bearer " + ((s && s.access_token) || C().anonKey), ...extra };
  };
  async function req(path, opt = {}) {
    const r = await fetch(C().url + path, opt);
    const t = await r.text(); let d = null; try { d = t ? JSON.parse(t) : null; } catch (e) { d = t; }
    if (!r.ok) { const e = new Error((d && (d.message || d.msg || d.error_description || d.error)) || ("HTTP " + r.status)); e.status = r.status; e.data = d; throw e; }
    return d;
  }
  const qs = (o) => Object.entries(o || {}).map(([k, v]) => k + "=" + encodeURIComponent(v)).join("&");
  g.SB = {
    enabled,
    session: sess,
    async login(email, password) {
      const d = await req("/auth/v1/token?grant_type=password", { method: "POST", headers: hdr({ "Content-Type": "application/json" }, false), body: JSON.stringify({ email, password }) });
      sessionStorage.setItem(TOK, JSON.stringify({ access_token: d.access_token, refresh_token: d.refresh_token, user: d.user, t: Date.now() + (d.expires_in || 3600) * 1000 }));
      return d.user;
    },
    async changePassword(current, next) {
      const s = sess(); if (!s || !s.user) throw new Error("Sesión vencida");
      await this.login(s.user.email, current); // confirma la contraseña actual
      await req("/auth/v1/user", { method: "PUT", headers: hdr({ "Content-Type": "application/json" }), body: JSON.stringify({ password: next }) });
    },
    logout() { sessionStorage.removeItem(TOK); },
    select(table, params) { return req("/rest/v1/" + table + "?" + qs(params), { headers: hdr() }); },
    insert(table, rows, minimal) { return req("/rest/v1/" + table, { method: "POST", headers: hdr({ "Content-Type": "application/json", Prefer: minimal ? "return=minimal" : "return=representation" }), body: JSON.stringify(rows) }); },
    update(table, match, patch) { return req("/rest/v1/" + table + "?" + qs(match), { method: "PATCH", headers: hdr({ "Content-Type": "application/json", Prefer: "return=representation" }), body: JSON.stringify(patch) }); },
    upsert(table, rows, onConflict) { return req("/rest/v1/" + table + "?on_conflict=" + onConflict, { method: "POST", headers: hdr({ "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=representation" }), body: JSON.stringify(rows) }); },
    remove(table, match) { return req("/rest/v1/" + table + "?" + qs(match), { method: "DELETE", headers: hdr() }); },
    rpc(fn, args) { return req("/rest/v1/rpc/" + fn, { method: "POST", headers: hdr({ "Content-Type": "application/json" }), body: JSON.stringify(args || {}) }); },
    async upload(file, name) {
      await req("/storage/v1/object/products/" + name, { method: "POST", headers: hdr({ "Content-Type": file.type || "application/octet-stream", "x-upsert": "true" }), body: file });
      return C().url + "/storage/v1/object/public/products/" + name;
    },
  };
})(window);

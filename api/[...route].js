"use strict";
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY;
const AM_BASE = "https://am.noxxyrorr.biz.id/api";
const AM_ORIGIN = "https://am.noxxyrorr.biz.id";
const DEFAULT_ORDER_ID = process.env.AM_DEFAULT_ORDER_ID || "Ikyy-Apis";
const HTML = [
'<!doctype html>',
'<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#101014"><title>AM Scraper — Control Center</title>',
'<style>',
':root{color-scheme:dark;--bg:#101014;--panel:#1b1b21;--line:#393943;--text:#f5f4ef;--muted:#aaa8a2;--lime:#c8ff35;--pink:#ff629c;--blue:#9d91ff;font-family:Inter,system-ui,Arial,sans-serif}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font-size:14px}.wrap{width:min(1100px,100%);margin:auto;padding:20px 16px 50px}.hidden{display:none!important}.top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 0 20px;border-bottom:1px solid var(--line)}.brand{display:flex;align-items:center;gap:12px}.logo{width:44px;height:44px;display:grid;place-items:center;background:var(--lime);color:#111;border:2px solid #090909;border-radius:12px;box-shadow:4px 4px 0 #6c8420;font-weight:1000;font-size:17px}.brand b{display:block;letter-spacing:.1em}.brand small{display:block;color:var(--muted);font-size:10px;letter-spacing:.15em;margin-top:4px}.tag,.pill{border:1px solid var(--line);border-radius:999px;padding:7px 10px;color:var(--muted);font-size:10px;font-weight:900}.hero{padding:28px 0 20px}.eyebrow{color:var(--lime);font-size:10px;font-weight:950;letter-spacing:.18em}.hero h1{font-size:clamp(32px,6vw,52px);line-height:.98;letter-spacing:-.06em;margin:12px 0}.hero p,.hint{color:var(--muted);line-height:1.6}.hero p{max-width:680px}.grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:14px}.card{grid-column:span 12;background:var(--panel);border:1px solid var(--line);border-radius:17px;padding:18px;box-shadow:5px 5px 0 #08080a}.half{grid-column:span 6}.head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:15px}.head h2{font-size:14px;margin:0}.num{background:var(--lime);color:#111;padding:5px 8px;border-radius:6px;font-size:10px;font-weight:1000}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.stat{background:#111115;border:1px solid var(--line);border-radius:12px;padding:13px;min-width:0}.stat small{display:block;color:var(--muted);font-size:10px;text-transform:uppercase;letter-spacing:.1em}.stat strong{display:block;margin-top:8px;font-size:clamp(16px,3vw,24px);overflow-wrap:anywhere}.lime{color:var(--lime)}.field{margin:12px 0}.field label{display:block;font-size:10px;font-weight:900;letter-spacing:.1em;margin-bottom:7px;color:#d6d4cf}.field input,.field select{width:100%;min-height:43px;background:#101014;border:1px solid #44444e;border-radius:9px;padding:10px 12px;color:var(--text);outline:none}.field input:focus,.field select:focus{border-color:var(--lime)}.field input[readonly]{color:#aaa;background:#15151a}.btn{border:2px solid #080808;border-radius:10px;padding:11px 14px;background:var(--lime);color:#101010;font-weight:950;font-size:11px;letter-spacing:.06em;box-shadow:3px 3px 0 #718a24;cursor:pointer}.btn.secondary{background:#292930;color:var(--text);box-shadow:3px 3px 0 #080808}.btn.full{width:100%}.btn:disabled{opacity:.5;cursor:wait}.notice{padding:12px;border:1px solid #65551f;background:#2b240f;color:#f2dc96;border-radius:10px;line-height:1.5;margin:12px 0}.good{border-color:#526b27;background:#1b2610;color:#d9ff9c}.bad{border-color:#75344e;background:#2b151f;color:#ffb4cc}.result{display:none;white-space:pre-wrap;overflow-wrap:anywhere;background:#0c0c10;border:1px solid var(--line);border-radius:10px;padding:12px;margin-top:12px;max-height:250px;overflow:auto;font:12px/1.6 ui-monospace,Consolas,monospace}.tabs{display:flex;gap:8px;margin:18px 0}.tab{border:1px solid var(--line);border-radius:8px;background:#292930;color:var(--muted);padding:9px 12px;font-size:10px;font-weight:900}.tab.active{background:var(--lime);color:#111}.auth{width:min(460px,100%);margin:7vh auto}.auth .card{padding:22px}.auth h1{font-size:30px;margin:12px 0 6px}.tablewrap{overflow:auto;border:1px solid var(--line);border-radius:10px}table{border-collapse:collapse;width:100%;min-width:700px;font-size:12px}th,td{padding:10px;border-bottom:1px solid var(--line);text-align:left}th{background:#121217;color:var(--muted);font-size:10px;text-transform:uppercase}td select{background:#101014;color:var(--text);border:1px solid var(--line);padding:7px;border-radius:7px}.pill.active{color:var(--lime)}.pill.pending{color:#f2dc96}.pill.suspended{color:var(--pink)}.foot{text-align:center;color:#707078;font-size:10px;letter-spacing:.1em;padding-top:25px}.hint{font-size:11px}.split{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}@media(max-width:720px){.half{grid-column:span 12}.wrap{padding:14px 12px 38px}.stats{grid-template-columns:1fr 1fr}.stats .stat:last-child{grid-column:span 2}.top{align-items:flex-start}.tag{font-size:9px}}',
'</style></head><body>',
'<main id="authView" class="wrap auth"><div class="brand"><div class="logo">AM</div><div><b>AM SCRAPER</b><small>PRIVATE CONTROL CENTER</small></div></div><section class="card"><div class="eyebrow">AUTHORIZED WORKSPACE</div><h1 id="authTitle">Welcome back.</h1><p id="authDesc" class="hint">Masuk untuk membuka dashboard.</p><div class="tabs"><button id="loginTab" class="tab active">SIGN IN</button><button id="signupTab" class="tab">CREATE ACCOUNT</button></div><div class="field"><label>EMAIL</label><input id="authEmail" type="email" autocomplete="email" placeholder="email@domain.com"></div><div class="field"><label>PASSWORD</label><input id="authPassword" type="password" autocomplete="current-password" placeholder="Minimal 8 karakter"></div><div id="signupFields" class="hidden"><div class="field"><label>DISPLAY NAME</label><input id="displayName" maxlength="60" placeholder="Nama tampilan"></div><div class="field"><label>FOUNDER SETUP KEY (AKUN PERTAMA)</label><input id="bootstrapKey" type="password" autocomplete="off" placeholder="One-time setup key"></div><p class="hint">Pendaftaran biasa menjadi reseller trial berstatus pending sampai disetujui.</p></div><button id="authButton" class="btn full">SIGN IN →</button><button id="resendBtn" class="btn secondary full" type="button">RESEND CONFIRMATION EMAIL</button><div id="authMessage" class="notice hidden"></div></section><div class="foot">AM SCRAPER · PRIVATE WORKSPACE · 1.0.0</div></main>',
'<main id="appView" class="wrap hidden"><header class="top"><div class="brand"><div class="logo">AM</div><div><b>AM SCRAPER</b><small>CONTROL CENTER / VERCEL</small></div></div><div><span id="roleTag" class="tag">MEMBER</span> <button id="logoutBtn" class="btn secondary">LOG OUT</button></div></header><section class="hero"><div class="eyebrow">SYSTEM ONLINE · AUTHENTICATED</div><h1>Make it<br>work.</h1><p>Panel Send Link dan pembukaan Magic Link untuk akun yang kamu miliki atau berwenang kelola. Magic Link dibuka langsung di browser dan tidak dikirim ke server dashboard.</p></section><div id="accountNotice" class="notice hidden"></div><section class="grid">',
'<article class="card"><div class="head"><h2>ACCOUNT OVERVIEW</h2><span class="num">01</span></div><div class="stats"><div class="stat"><small>Account type</small><strong id="accountType">TRIAL</strong></div><div class="stat"><small>Credits left</small><strong id="credits" class="lime">—</strong></div><div class="stat"><small>Usage limit</small><strong id="usage">—</strong></div></div><p id="accountMeta" class="hint"></p></article>',
'<article id="sendCard" class="card half"><div class="head"><h2>SEND MAGIC LINK</h2><span class="num">02A</span></div><div class="field"><label>YOUR VERIFIED EMAIL</label><input id="sendEmail" readonly></div><button id="sendBtn" class="btn full">SEND LINK →</button><div id="sendResult" class="result"></div><p class="hint">Link hanya dikirim ke email akun dashboard yang sudah diverifikasi.</p></article>',
'<article id="verifyCard" class="card half"><div class="head"><h2>OPEN MAGIC LINK</h2><span class="num">02B</span></div><div class="field"><label>MAGIC LINK HTTPS</label><input id="magicLink" type="url" autocomplete="off" placeholder="https://..."></div><button id="verifyBtn" class="btn full">OPEN LINK →</button><div id="verifyResult" class="result"></div><p class="hint">Link dibuka langsung di browser kamu. Dashboard tidak menerima data sesi.</p></article>',
'<article id="adminPanel" class="card hidden"><div class="head"><h2>ADMIN / RESELLER MANAGEMENT</h2><span class="num">03</span></div><div class="split"><p class="hint">Akun baru muncul sebagai pending. Admin hanya dapat mengelola reseller; Founder dapat mengelola Admin dan reseller.</p><button id="refreshAccounts" class="btn secondary">REFRESH LIST</button></div><div id="accountsMessage" class="notice hidden"></div><div class="tablewrap"><table><thead><tr><th>Account</th><th>Role</th><th>Plan</th><th>Status</th><th>Credits</th><th>Usage</th><th>Save</th></tr></thead><tbody id="accountsBody"><tr><td colspan="7">Loading...</td></tr></tbody></table></div></article>',
'<article id="founderPanel" class="card hidden"><div class="head"><h2>FOUNDER / CEO CONTROL</h2><span class="num">ROOT</span></div><div class="notice good">Founder memiliki akses tertinggi. Role Founder tidak dapat diberikan melalui panel Admin atau diubah dari panel ini.</div><div class="stats"><div class="stat"><small>Access level</small><strong class="lime">ROOT</strong></div><div class="stat"><small>Can manage</small><strong>ADMIN</strong></div><div class="stat"><small>Reseller panel</small><strong>FULL</strong></div></div></article>',
'</section><div class="foot">AM SCRAPER · SEND LINK / VERIFY LINK · NO CREDENTIAL STORAGE</div></main>',
'<script>',
'const CFG={url:"__SUPABASE_URL__",key:"__SUPABASE_KEY__",order:"__DEFAULT_ORDER_ID__"};const S={token:null,user:null,profile:null,mode:"login"};const $=id=>document.getElementById(id);const fmt=n=>new Intl.NumberFormat("id-ID").format(Number(n||0));',
'function note(id,text,type){const e=$(id);e.textContent=text;e.className="notice"+(type?" "+type:"");e.classList.remove("hidden")}function showAuth(mode){S.mode=mode;$("signupFields").classList.toggle("hidden",mode!=="signup");$("loginTab").classList.toggle("active",mode==="login");$("signupTab").classList.toggle("active",mode==="signup");$("authTitle").textContent=mode==="login"?"Welcome back.":"Create workspace access.";$("authDesc").textContent=mode==="login"?"Masuk untuk membuka dashboard AM Scraper.":"Buat akun reseller. Akun pertama dapat menjadi Founder menggunakan setup key.";$("authButton").textContent=mode==="login"?"SIGN IN →":"CREATE ACCOUNT →";$("authMessage").classList.add("hidden")}',
'async function sb(path,body,method,token){const h={"apikey":CFG.key,"Content-Type":"application/json"};if(token)h.Authorization="Bearer "+token;const r=await fetch(CFG.url+path,{method:method||"GET",headers:h,body:body?JSON.stringify(body):undefined});const d=await r.json().catch(()=>({message:"Invalid response"}));if(!r.ok)throw new Error(d.msg||d.message||d.error_description||d.error||"Supabase request failed");return d}',
'function saveSession(d){S.token=d.access_token;S.user=d.user||null;sessionStorage.setItem("am_access_token",S.token);if(S.user)sessionStorage.setItem("am_user",JSON.stringify(S.user))}async function submitAuth(){const email=$("authEmail").value.trim().toLowerCase(),password=$("authPassword").value,btn=$("authButton");if(!email||password.length<8){note("authMessage","Email wajib diisi dan password minimal 8 karakter.","bad");return}btn.disabled=true;try{if(S.mode==="signup"){const meta={display_name:$("displayName").value.trim()};const key=$("bootstrapKey").value.trim();if(key)meta.bootstrap_key=key;const d=await sb("/auth/v1/signup?redirect_to="+encodeURIComponent("https://am-scraper-psi.vercel.app/"),{email:email,password:password,data:meta},"POST");if(d.access_token){saveSession(d);await loadMe()}else{note("authMessage","Pendaftaran diterima. Setelah pengaturan redirect Supabase diperbaiki, tekan tombol kirim ulang di bawah.","good");$("resendBtn").classList.remove("hidden")}}else{const d=await sb("/auth/v1/token?grant_type=password",{email:email,password:password},"POST");saveSession(d);await loadMe()}}catch(e){note("authMessage",friendlyAuthError(e),"bad")}finally{btn.disabled=false;$("authButton").textContent=S.mode==="login"?"SIGN IN →":"CREATE ACCOUNT →"}}',
'let resendUntil=0,resendTimer=null;function friendlyAuthError(e){const m=String(e&&e.message||e||"").toLowerCase();if(m.includes("email rate limit exceeded")||m.includes("over_email_send_rate_limit"))return "Supabase sedang membatasi pengiriman email. Pengirim bawaan hanya mengirim maksimal 2 email per jam untuk seluruh project. Untuk pengiriman ke semua email dan kapasitas lebih besar, AM Scraper perlu Custom SMTP.";if(m.includes("email_address_not_authorized")||m.includes("email address not authorized"))return "Email belum diizinkan oleh pengirim bawaan Supabase. Custom SMTP diperlukan agar konfirmasi bisa dikirim ke alamat umum.";if(m.includes("for security purposes")&&m.includes("after"))return "Supabase meminta jeda keamanan. Tunggu sebentar sebelum meminta email konfirmasi lagi."return e&&e.message?e.message:"Permintaan gagal. Coba lagi nanti."}function startResendCooldown(seconds){resendUntil=Date.now()+seconds*1000;if(resendTimer)clearInterval(resendTimer);const btn=$("resendBtn");const tick=()=>{const left=Math.max(0,Math.ceil((resendUntil-Date.now())/1000));btn.disabled=left>0;btn.textContent=left>0?"RESEND AVAILABLE IN "+left+"s":"RESEND CONFIRMATION EMAIL";if(!left){clearInterval(resendTimer);resendTimer=null}};tick();resendTimer=setInterval(tick,1000)}async function resendConfirmation(){const email=$("authEmail").value.trim().toLowerCase(),btn=$("resendBtn");if(!email){note("authMessage","Masukkan email yang digunakan saat mendaftar.","bad");return}if(Date.now()<resendUntil){note("authMessage","Tunggu sampai hitung mundur selesai sebelum kirim ulang.","bad");return}btn.disabled=true;btn.textContent="SENDING...";try{await sb("/auth/v1/resend?redirect_to="+encodeURIComponent("https://am-scraper-psi.vercel.app/"),{type:"signup",email:email},"POST");note("authMessage","Permintaan diterima Supabase. Email belum tentu terkirim oleh pengirim bawaan; cek Spam/Promotions. Tombol kirim ulang tersedia lagi setelah 60 detik.","good");startResendCooldown(60)}catch(e){const msg=friendlyAuthError(e);note("authMessage",msg,"bad");if(/rate limit|tunggu|membatasi/i.test(msg))startResendCooldown(60)}finally{if(Date.now()>=resendUntil){btn.disabled=false;btn.textContent="RESEND CONFIRMATION EMAIL"}}}async function api(path,body,method){const h={};if(S.token)h.Authorization="Bearer "+S.token;if(body)h["Content-Type"]="application/json";const r=await fetch(path,{method:method||"GET",headers:h,body:body?JSON.stringify(body):undefined});const d=await r.json().catch(()=>({message:"Invalid response"}));if(!r.ok)throw new Error(d.message||"Request failed ("+r.status+")");return d}',
'async function loadMe(){if(!S.token)return;try{const d=await api("/me");S.user=d.user;S.profile=d.profile;renderApp(d);if(["founder","admin"].includes(S.profile.role))loadAccounts()}catch(e){if(/401|invalid|expired/i.test(e.message)){logout();return}note("accountNotice",e.message,"bad")}}function renderApp(d){const p=d.profile;$("authView").classList.add("hidden");$("appView").classList.remove("hidden");$("roleTag").textContent=p.role.toUpperCase();$("sendEmail").value=d.user.email||"";$("accountType").textContent=p.account_type.toUpperCase();$("credits").textContent=p.account_type==="permanent"?"UNLIMITED":fmt(p.credits_remaining);$("usage").textContent=p.account_type==="permanent"?"NO LIMIT":fmt(p.limit_used)+" / "+fmt(p.limit_total);$("accountMeta").textContent=(p.display_name||d.user.email)+" · "+p.role.toUpperCase()+" · "+p.status.toUpperCase();if(p.status!=="active"){note("accountNotice",p.status==="pending"?"Akun menunggu persetujuan Founder/Admin. Panel API belum aktif.":"Akun ditangguhkan. Hubungi Founder/Admin.","bad");$("sendCard").classList.add("hidden");$("verifyCard").classList.add("hidden")}else{$("accountNotice").classList.add("hidden");$("sendCard").classList.remove("hidden");$("verifyCard").classList.remove("hidden")}if(["founder","admin"].includes(p.role))$("adminPanel").classList.remove("hidden");if(p.role==="founder")$("founderPanel").classList.remove("hidden")}',
'function logout(){S.token=null;S.user=null;S.profile=null;sessionStorage.removeItem("am_access_token");sessionStorage.removeItem("am_user");$("appView").classList.add("hidden");$("authView").classList.remove("hidden");showAuth("login")}function showResult(id,d,ok){const e=$(id);e.textContent=d;e.style.display="block";e.style.color=ok?"#d9ff9c":"#ffb4cc"}',
'async function runAction(action){if(action==="verify-link"){const raw=$("magicLink").value.trim();let u;try{u=new URL(raw);if(u.protocol!=="https:"||u.username||u.password)throw new Error("bad url")}catch(e){showResult("verifyResult","Masukkan URL HTTPS yang valid.",false);return}window.open(u.href,"_blank","noopener,noreferrer");$("magicLink").value="";showResult("verifyResult","Magic Link dibuka di tab baru. Selesaikan verifikasi di situs resmi. Dashboard tidak menerima atau membaca data sesi.",true);return}const email=$("sendEmail").value,btn=$("sendBtn");btn.disabled=true;btn.textContent="PROCESSING...";try{const d=await api("/send-link",{email:email},"POST");showResult("sendResult",JSON.stringify(d,null,2),d.success!==false)}catch(e){showResult("sendResult",e.message,false)}finally{btn.disabled=false;btn.textContent="SEND LINK →";loadMe()}}',
'function addCell(row,value){const td=document.createElement("td");td.textContent=value==null?"":String(value);row.appendChild(td);return td}function addSelect(cell,field,values,current){const s=document.createElement("select");s.dataset.field=field;values.forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=v;o.selected=v===current;s.appendChild(o)});cell.appendChild(s)}',
'async function loadAccounts(){if(!S.profile||!["founder","admin"].includes(S.profile.role))return;const body=$("accountsBody");body.textContent="Loading...";try{const d=await api("/admin/accounts");body.replaceChildren();d.accounts.forEach(a=>{const tr=document.createElement("tr");tr.dataset.id=a.id;addCell(tr,(a.display_name||a.email||a.id)+" · "+(a.email||""));if(a.role==="founder"){addCell(tr,"FOUNDER");addCell(tr,"PERMANENT");addCell(tr,"ACTIVE");addCell(tr,"∞");addCell(tr,"∞");addCell(tr,"Protected")}else{const c1=document.createElement("td");addSelect(c1,"role",S.profile.role==="founder"?["admin","reseller"]:["reseller"],a.role);tr.appendChild(c1);const c2=document.createElement("td");addSelect(c2,"accountType",["trial","permanent"],a.account_type);tr.appendChild(c2);const c3=document.createElement("td");addSelect(c3,"status",["active","pending","suspended"],a.status);tr.appendChild(c3);addCell(tr,a.account_type==="permanent"?"∞":fmt(a.credits_remaining));addCell(tr,a.account_type==="permanent"?"∞":fmt(a.limit_used)+" / "+fmt(a.limit_total));const c4=document.createElement("td"),b=document.createElement("button");b.className="btn";b.textContent="SAVE";b.addEventListener("click",()=>saveAccount(tr,b));c4.appendChild(b);tr.appendChild(c4)}body.appendChild(tr)});if(!d.accounts.length)body.textContent="No accounts found"}catch(e){body.textContent=e.message}}',
'async function saveAccount(tr,btn){btn.disabled=true;const get=k=>tr.querySelector("[data-field="+k+"]")?.value;try{const d=await api("/admin/update-account",{userId:tr.dataset.id,role:get("role")||"reseller",accountType:get("accountType")||"trial",status:get("status")||"pending"},"POST");note("accountsMessage",d.message||"Account updated.",d.ok?"good":"bad");await loadAccounts()}catch(e){note("accountsMessage",e.message,"bad")}finally{btn.disabled=false}}',
'$("loginTab").addEventListener("click",()=>showAuth("login"));$("signupTab").addEventListener("click",()=>showAuth("signup"));$("authButton").addEventListener("click",submitAuth);$("resendBtn").addEventListener("click",resendConfirmation);$("logoutBtn").addEventListener("click",logout);$("sendBtn").addEventListener("click",()=>runAction("send-link"));$("verifyBtn").addEventListener("click",()=>runAction("verify-link"));$("refreshAccounts").addEventListener("click",loadAccounts);S.token=sessionStorage.getItem("am_access_token");if(S.token)loadMe();',
'</script></body></html>'
].join("\n");

function sendJson(res, status, data) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Pragma", "no-cache");
  return res.status(status).json(data);
}
function bearer(req) {
  const h = req.headers.authorization || "";
  return h.startsWith("Bearer ") ? h.slice(7).trim() : "";
}
function safeData(value) {
  if (!value || typeof value !== "object") return { message: "AM API response received." };
  const out = {};
  for (const key of ["success","status","message","code","verified","orderId","order_id"]) {
    if (value[key] !== undefined && ["string","number","boolean"].includes(typeof value[key])) out[key] = String(value[key]).slice(0,500);
  }
  return out;
}

async function sb(path, token, method, body) {
  const r = await fetch(SUPABASE_URL + path, {
    method: method || "GET",
    headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(12000)
  });
  const raw = await r.text();
  let d = {};
  try { d = raw ? JSON.parse(raw) : {}; } catch (_) {}
  if (!r.ok) throw new Error(d.message || d.msg || d.error_description || "Supabase request failed.");
  return d;
}
async function authenticate(req) {
  if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error("Supabase environment belum dikonfigurasi.");
  const token = bearer(req);
  if (!token) return null;
  const r = await fetch(SUPABASE_URL + "/auth/v1/user", { headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + token }, signal: AbortSignal.timeout(10000) });
  if (!r.ok) return null;
  const user = await r.json();
  if (!user || !user.id) return null;
  const rows = await sb("/rest/v1/profiles?id=eq." + encodeURIComponent(user.id) + "&select=*", token);
  return { token, user, profile: rows[0] || null };
}
async function quota(auth, action) {
  return await sb("/rest/v1/rpc/consume_api_quota", auth.token, "POST", { p_action: action });
}
function validEmail(s) { return typeof s === "string" && s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s); }
function sameOrigin(req) {
  if (!req.headers.origin) return true;
  try { return new URL(req.headers.origin).host === req.headers.host; } catch (_) { return false; }
}
async function upstream(route, payload) {
  const r = await fetch(AM_BASE + "/" + route, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", Origin: AM_ORIGIN, Referer: AM_ORIGIN + "/" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000)
  });
  const raw = await r.text();
  let data = {};
  try { data = raw ? JSON.parse(raw) : {}; } catch (_) { data = { message: "Upstream returned a non-JSON response." }; }
  return { success: r.ok, upstreamStatus: r.status, data: safeData(data) };
}

module.exports = async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  const rv = req.query && req.query.route;
  const route = Array.isArray(rv) ? rv.join("/") : (rv || "");

  if (req.method === "GET" && (route === "" || route === "app")) {
    if (!SUPABASE_URL || !SUPABASE_KEY) return res.status(503).send("Supabase environment belum dikonfigurasi.");
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Security-Policy", ["default-src 'self'", "style-src 'unsafe-inline'", "script-src 'unsafe-inline'", "connect-src 'self' " + SUPABASE_URL + " https://am.noxxyrorr.biz.id", "img-src data:", "base-uri 'none'", "frame-ancestors 'none'", "form-action 'self'"].join("; "));
    return res.status(200).send(HTML.replace("__SUPABASE_URL__", SUPABASE_URL).replace("__SUPABASE_KEY__", SUPABASE_KEY).replace("__DEFAULT_ORDER_ID__", DEFAULT_ORDER_ID.replace(/[&<>\"']/g,"")));
  }
  if (req.method === "GET" && route === "health") return sendJson(res, 200, { success: true, status: "online" });
  if (!sameOrigin(req)) return sendJson(res, 403, { success: false, message: "Origin tidak diizinkan." });
  if (!["GET","POST"].includes(req.method)) return sendJson(res, 405, { success: false, message: "Method not allowed." });

  let auth;
  try { auth = await authenticate(req); } catch (e) { return sendJson(res, 503, { success: false, message: e.message }); }
  if (!auth) return sendJson(res, 401, { success: false, message: "Sesi tidak valid. Silakan login kembali." });
  if (!auth.profile) return sendJson(res, 403, { success: false, message: "Profil akun belum tersedia." });

  if (req.method === "GET" && route === "me") {
    const events = await sb("/rest/v1/usage_events?user_id=eq." + encodeURIComponent(auth.user.id) + "&select=action,created_at&order=created_at.desc&limit=10", auth.token).catch(() => []);
    return sendJson(res, 200, { success: true, user: { id: auth.user.id, email: auth.user.email, email_confirmed_at: auth.user.email_confirmed_at }, profile: auth.profile, recentUsage: events });
  }
  if (req.method === "GET" && route === "admin/accounts") {
    if (auth.profile.status !== "active" || !["founder","admin"].includes(auth.profile.role)) return sendJson(res, 403, { success: false, message: "Akses Admin diperlukan." });
    const filter = auth.profile.role === "admin" ? "&role=eq.reseller" : ""; const accounts = await sb("/rest/v1/profiles?select=id,email,display_name,role,account_type,status,credits_remaining,limit_total,limit_used,created_at&order=created_at.desc&limit=250" + filter, auth.token);
    return sendJson(res, 200, { success: true, accounts });
  }
  if (req.method === "POST" && route === "admin/update-account") {
    if (auth.profile.status !== "active" || !["founder","admin"].includes(auth.profile.role)) return sendJson(res, 403, { success: false, message: "Akses Admin diperlukan." });
    const b = req.body && typeof req.body === "object" ? req.body : {};
    if (typeof b.userId !== "string" || !/^[0-9a-f-]{36}$/i.test(b.userId)) return sendJson(res, 400, { success: false, message: "User ID tidak valid." });
    const result = await sb("/rest/v1/rpc/admin_update_account", auth.token, "POST", { p_user_id: b.userId, p_role: b.role, p_account_type: b.accountType, p_status: b.status, p_credits: null, p_limit_total: null });
    return sendJson(res, result.ok ? 200 : 403, result);
  }

  if (req.method !== "POST" || route !== "send-link") return sendJson(res, 404, { success: false, message: "Endpoint tidak ditemukan." });
  if (auth.profile.status !== "active") return sendJson(res, 403, { success: false, message: "Akun belum aktif atau sedang ditangguhkan." });
  if (!auth.user.email_confirmed_at) return sendJson(res, 403, { success: false, message: "Verifikasi email akun dashboard terlebih dahulu." });

  const b = req.body && typeof req.body === "object" && !Array.isArray(req.body) ? req.body : {};
  const email = typeof b.email === "string" ? b.email.trim().toLowerCase() : "";
  if (!validEmail(email) || email !== String(auth.user.email || "").toLowerCase()) return sendJson(res, 403, { success: false, message: "Email harus sama dengan email akun dashboard yang sudah terverifikasi." });

  const q = await quota(auth, "send-link");
  if (!q.ok) return sendJson(res, 429, { success: false, message: q.message || "Quota tidak tersedia." });
  try {
    const result = await upstream("send-link", { email: email });
    return sendJson(res, result.success ? 200 : result.upstreamStatus, { ...result, quota: { creditsRemaining: q.credits_remaining, limitTotal: q.limit_total, limitUsed: q.limit_used, unlimited: q.unlimited } });
  } catch (e) {
    return sendJson(res, e && e.name === "TimeoutError" ? 504 : 502, { success: false, message: e && e.name === "TimeoutError" ? "Upstream request timeout." : "Gagal menghubungi AM API." });
  }
};

const crypto = require("crypto");

const BASE_URL = "https://am.noxxyrorr.biz.id/api";
const SITE_URL = "https://am.noxxyrorr.biz.id";
const DEFAULT_ORDER_ID = "Ikyy-Apis";

const HTML = \`<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#090b12">
<title>AM Scraper Dashboard</title>
<style>
:root{color-scheme:dark;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 20% 0%,#1d2140 0,transparent 42%),#090b12;color:#f4f5fb;padding:28px 16px}
main{width:min(820px,100%);margin:auto}
header{padding:24px 4px 28px}
.eyebrow{display:inline-flex;align-items:center;gap:8px;color:#8fe3b5;background:#10291f;border:1px solid #1d4934;border-radius:999px;padding:7px 11px;font-size:11px;font-weight:700;letter-spacing:.08em}
.dot{width:7px;height:7px;border-radius:50%;background:#54d58b;box-shadow:0 0 12px #54d58b}
h1{font-size:clamp(28px,6vw,42px);letter-spacing:-.04em;margin:18px 0 8px}
.sub{color:#929bb0;font-size:14px;margin:0}
.card{background:rgba(18,22,34,.94);border:1px solid #293044;border-radius:18px;padding:22px;margin:0 0 16px;box-shadow:0 14px 50px #0002}
.card-head{display:flex;align-items:center;gap:12px;margin-bottom:18px}
.num{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;background:#27254e;color:#aaa4ff;font-size:12px;font-weight:800}
h2{font-size:16px;margin:0}
label{display:block;color:#aeb7ca;font-size:12px;font-weight:650;margin:15px 0 7px}
input{width:100%;background:#0b0f19;color:#f4f5fb;border:1px solid #30394e;border-radius:10px;padding:13px 14px;font-size:14px;outline:none}
input:focus{border-color:#8178ff;box-shadow:0 0 0 3px #8178ff20}
button{width:100%;border:0;border-radius:10px;padding:14px 16px;margin-top:18px;background:linear-gradient(100deg,#7567f4,#6556dc);color:white;font-weight:800;letter-spacing:.02em;cursor:pointer}
button:disabled{opacity:.55;cursor:wait}
button.secondary{background:#252c3d;border:1px solid #3a435a}
.result{display:none;margin-top:16px;background:#080c14;border:1px solid #293247;border-radius:11px;padding:14px}
.result .state{font-size:12px;color:#a9b3c8;margin-bottom:9px}
.result pre{white-space:pre-wrap;overflow-wrap:anywhere;margin:0;color:#a7e7bd;font:12px/1.65 ui-monospace,SFMono-Regular,Consolas,monospace}
.note{font-size:11px;line-height:1.6;color:#8993a8;margin-top:12px}
footer{text-align:center;color:#68738a;font-size:11px;line-height:1.7;padding:18px 0 8px}
</style>
</head>
<body>
<main>
<header>
<span class="eyebrow"><span class="dot"></span> DASHBOARD READY</span>
<h1>AM Scraper</h1>
<p class="sub">Magic Link workflow · Vercel edition</p>
</header>

<section class="card">
<div class="card-head"><span class="num">01</span><h2>Send Magic Link</h2></div>
<label for="sendEmail">Email address</label>
<input id="sendEmail" type="email" autocomplete="email" placeholder="name@example.com">
<button id="sendBtn" onclick="sendLink()">SEND MAGIC LINK</button>
<div class="result" id="sendResult"><div class="state"></div><pre></pre></div>
</section>

<section class="card">
<div class="card-head"><span class="num">02</span><h2>Verify Magic Link</h2></div>
<label for="verifyEmail">Email address</label>
<input id="verifyEmail" type="email" autocomplete="email" placeholder="name@example.com">
<label for="cookie">Cookie</label>
<input id="cookie" type="password" autocomplete="off" placeholder="Paste cookie">
<label for="magicLink">Magic Link URL</label>
<input id="magicLink" type="url" autocomplete="off" placeholder="https://...">
<label for="orderId">Custom Order ID</label>
<input id="orderId" type="text" maxlength="100" value="Ikyy-Apis">
<button id="verifyBtn" onclick="verifyLink()">VERIFY MAGIC LINK</button>
<div class="result" id="verifyResult"><div class="state"></div><pre></pre></div>
<p class="note">Cookie dan Magic Link adalah kredensial sensitif. Gunakan hanya untuk akun yang memang kamu miliki atau berwenang kelola. Data dikirim ke layanan API AM yang dikonfigurasi.</p>
</section>

<section class="card">
<div class="card-head"><span class="num">03</span><h2>Configuration</h2></div>
<label for="configOrder">Default Order ID (untuk sesi halaman ini)</label>
<input id="configOrder" type="text" maxlength="100" value="Ikyy-Apis">
<button class="secondary" onclick="applyConfig()">APPLY CONFIGURATION</button>
</section>

<footer>AM SCRAPER · VERCEL EDITION · 1.0.0<br>Authenticated dashboard</footer>
</main>
<script>
async function callApi(path,payload,buttonId,resultId){
 const button=document.getElementById(buttonId);
 const box=document.getElementById(resultId);
 const state=box.querySelector(".state");
 const output=box.querySelector("pre");
 button.disabled=true;
 button.textContent="PROCESSING...";
 box.style.display="block";
 state.textContent="Menghubungi API...";
 output.textContent="";
 try{
  const response=await fetch("/api/"+path,{
   method:"POST",
   credentials:"same-origin",
   headers:{"Content-Type":"application/json"},
   body:JSON.stringify(payload)
  });
  const data=await response.json();
  state.textContent=(data.success===false?"Request gagal":"Respons diterima")+" · HTTP "+response.status;
  output.textContent=JSON.stringify(data,null,2);
 }catch(error){
  state.textContent="Koneksi gagal";
  output.textContent=error.message;
 }finally{
  button.disabled=false;
  button.textContent=path==="send-link"?"SEND MAGIC LINK":"VERIFY MAGIC LINK";
 }
}
function sendLink(){
 const email=document.getElementById("sendEmail").value.trim();
 callApi("send-link",{email},"sendBtn","sendResult");
}
function verifyLink(){
 const email=document.getElementById("verifyEmail").value.trim();
 const cookie=document.getElementById("cookie").value.trim();
 const magicLink=document.getElementById("magicLink").value.trim();
 const customOrderId=document.getElementById("orderId").value.trim();
 callApi("verify-link",{email,cookie,magicLink,customOrderId},"verifyBtn","verifyResult");
}
function applyConfig(){
 const value=document.getElementById("configOrder").value.trim();
 if(!value||value.length>100||/[\\r\\n]/.test(value)){alert("Order ID tidak valid");return;}
 document.getElementById("orderId").value=value;
 alert("Order ID diterapkan untuk sesi ini");
}
</script>
</body>
</html>\`;

function sendJson(res, status, data) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Pragma", "no-cache");
  return res.status(status).json(data);
}

function authorize(req, res) {
  const expected = process.env.AM_DASHBOARD_PASSWORD;
  if (!expected) {
    sendJson(res, 503, {
      success: false,
      message: "Dashboard belum dikonfigurasi. Tambahkan AM_DASHBOARD_PASSWORD di Vercel."
    });
    return false;
  }

  const header = req.headers.authorization || "";
  if (!header.startsWith("Basic ")) {
    res.setHeader("WWW-Authenticate", 'Basic realm="AM Scraper", charset="UTF-8"');
    sendJson(res, 401, { success: false, message: "Login diperlukan." });
    return false;
  }

  let credentials;
  try {
    credentials = Buffer.from(header.slice(6), "base64").toString("utf8");
  } catch {
    credentials = "";
  }

  const separator = credentials.indexOf(":");
  const username = separator >= 0 ? credentials.slice(0, separator) : "";
  const password = separator >= 0 ? credentials.slice(separator + 1) : "";
  const actual = Buffer.from(password);
  const wanted = Buffer.from(expected);
  const valid = separator >= 0 &&
    username === "admin" &&
    actual.length === wanted.length &&
    crypto.timingSafeEqual(actual, wanted);

  if (!valid) {
    res.setHeader("WWW-Authenticate", 'Basic realm="AM Scraper", charset="UTF-8"');
    sendJson(res, 401, { success: false, message: "Username atau password salah." });
    return false;
  }
  return true;
}

function redact(value) {
  if (Array.isArray(value)) return value.map(redact);
  if (value && typeof value === "object") {
    const output = {};
    for (const [key, item] of Object.entries(value)) {
      output[key] = /cookie|token|secret|password|authorization|magic.?link/i.test(key)
        ? "[REDACTED]"
        : redact(item);
    }
    return output;
  }
  return value;
}

function validEmail(value) {
  return typeof value === "string" &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function callUpstream(endpoint, payload) {
  const response = await fetch(BASE_URL + "/" + endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "Origin": SITE_URL,
      "Referer": SITE_URL + "/"
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000)
  });

  const raw = await response.text();
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    data = { message: "Upstream returned a non-JSON response." };
  }

  return {
    success: response.ok,
    upstreamStatus: response.status,
    data: redact(data)
  };
}

module.exports = async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Cache-Control", "no-store, max-age=0");

  const routeValue = req.query && req.query.route;
  const route = Array.isArray(routeValue) ? routeValue.join("/") : (routeValue || "");

  if (!authorize(req, res)) return;

  if (req.method === "GET" && route === "app") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'");
    return res.status(200).send(HTML);
  }

  if (req.method !== "POST") {
    return sendJson(res, 405, { success: false, message: "Method not allowed." });
  }

  const body = req.body && typeof req.body === "object" && !Array.isArray(req.body)
    ? req.body
    : {};

  try {
    if (route === "send-link") {
      const email = typeof body.email === "string" ? body.email.trim() : "";
      if (!validEmail(email)) {
        return sendJson(res, 400, { success: false, message: "Format email tidak valid." });
      }
      const result = await callUpstream("send-link", { email });
      return sendJson(res, result.upstreamStatus, result);
    }

    if (route === "verify-link") {
      const email = typeof body.email === "string" ? body.email.trim() : "";
      const cookie = typeof body.cookie === "string" ? body.cookie.trim() : "";
      const magicLink = typeof body.magicLink === "string" ? body.magicLink.trim() : "";
      const customOrderId = typeof body.customOrderId === "string" && body.customOrderId.trim()
        ? body.customOrderId.trim()
        : DEFAULT_ORDER_ID;

      if (!validEmail(email)) {
        return sendJson(res, 400, { success: false, message: "Format email tidak valid." });
      }
      if (!cookie || cookie.length > 20000) {
        return sendJson(res, 400, { success: false, message: "Cookie tidak valid." });
      }
      if (!magicLink || magicLink.length > 5000) {
        return sendJson(res, 400, { success: false, message: "Magic Link tidak valid." });
      }

      let parsed;
      try {
        parsed = new URL(magicLink);
        if (parsed.protocol !== "https:" || parsed.username || parsed.password) {
          throw new Error("Invalid URL");
        }
      } catch {
        return sendJson(res, 400, { success: false, message: "Magic Link harus berupa URL HTTPS yang valid." });
      }

      if (!customOrderId || customOrderId.length > 100 || /[\r\n]/.test(customOrderId)) {
        return sendJson(res, 400, { success: false, message: "Order ID tidak valid." });
      }

      const result = await callUpstream("verify-link", {
        email,
        cookie,
        magicLink,
        customOrderId
      });
      return sendJson(res, result.upstreamStatus, result);
    }

    if (req.method === "GET" && route === "health") {
      return sendJson(res, 200, { success: true, status: "online" });
    }

    return sendJson(res, 404, { success: false, message: "Endpoint tidak ditemukan." });
  } catch (error) {
    const timeout = error && error.name === "TimeoutError";
    return sendJson(res, timeout ? 504 : 502, {
      success: false,
      message: timeout ? "Upstream request timeout." : "Gagal menghubungi AM API."
    });
  }
};

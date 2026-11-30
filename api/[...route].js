const crypto = require("crypto");

const BASE_URL = "https://am.noxxyrorr.biz.id/api";
const SITE_URL = "https://am.noxxyrorr.biz.id";
const DEFAULT_ORDER_ID = "Ikyy-Apis";

const LOGIN_HTML = "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"theme-color\" content=\"#080a12\">\n<title>Sign in · AM Scraper</title>\n<style>\n:root{color-scheme:dark;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif}\n*{box-sizing:border-box}\nbody{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#080a12;color:#f7f7fb;overflow:hidden}\nbody:before,body:after{content:\"\";position:fixed;width:440px;height:440px;border-radius:50%;filter:blur(100px);opacity:.2;pointer-events:none}\nbody:before{background:#635bdb;top:-220px;left:-170px}\nbody:after{background:#b16caa;right:-240px;bottom:-250px}\n.shell{width:min(100%,430px);position:relative;z-index:1}\n.brand{display:flex;align-items:center;gap:12px;margin:0 0 28px 4px}\n.mark{width:44px;height:44px;display:grid;place-items:center;border:1px solid #625bd0;border-radius:14px;background:linear-gradient(145deg,#766bf0,#37316e);box-shadow:0 8px 30px #655be54a;font-weight:900;font-size:17px;letter-spacing:-1px}\n.brand-name{font-size:15px;font-weight:800;letter-spacing:.04em}\n.brand-sub{font-size:11px;color:#8d93a9;margin-top:3px;letter-spacing:.12em;text-transform:uppercase}\n.panel{border:1px solid #282d40;border-radius:24px;padding:30px;background:linear-gradient(145deg,#171b2aee,#10131eee);box-shadow:0 30px 100px #0008;backdrop-filter:blur(22px)}\n.kicker{display:inline-flex;align-items:center;gap:8px;border:1px solid #294b3b;background:#11251d;color:#9be3b7;border-radius:30px;padding:7px 10px;font-size:10px;font-weight:800;letter-spacing:.12em}\n.kicker i{width:6px;height:6px;border-radius:50%;background:#58d895;box-shadow:0 0 10px #58d895}\nh1{font-size:29px;letter-spacing:-1.1px;margin:19px 0 8px}\n.intro{color:#9ba3b8;font-size:13px;line-height:1.65;margin:0 0 25px}\nlabel{display:block;font-size:11px;font-weight:700;color:#c4c9d8;margin:16px 0 8px}\n.field{position:relative}\ninput{width:100%;height:49px;padding:0 14px;border-radius:12px;border:1px solid #30364a;background:#0b0e18;color:#f7f7fb;font-size:14px;outline:none;transition:.2s}\ninput:focus{border-color:#8177ff;box-shadow:0 0 0 3px #8177ff20}\ninput::placeholder{color:#626b80}\n.toggle{position:absolute;right:8px;top:7px;width:auto;height:35px;margin:0;padding:0 10px;border:0;background:transparent;color:#a8aeca;font-size:11px;font-weight:700}\n.submit{width:100%;height:49px;border:0;border-radius:12px;margin-top:23px;background:linear-gradient(100deg,#8276ff,#6556dc);color:white;font-weight:850;letter-spacing:.08em;cursor:pointer;box-shadow:0 9px 25px #6556dc40;transition:transform .18s,filter .18s}\n.submit:hover{filter:brightness(1.1);transform:translateY(-1px)}\n.submit:disabled{opacity:.6;cursor:wait;transform:none}\n.error{display:none;margin-top:14px;padding:11px 13px;border:1px solid #6d3543;border-radius:11px;background:#321923;color:#ffb7c1;font-size:12px;line-height:1.5}\n.foot{display:flex;justify-content:space-between;gap:10px;margin:19px 3px 0;color:#69738b;font-size:10px;letter-spacing:.08em;text-transform:uppercase}\n@media(max-width:420px){.panel{padding:25px 21px}h1{font-size:26px}}\n</style>\n</head>\n<body>\n<main class=\"shell\">\n<div class=\"brand\"><div class=\"mark\">AM</div><div><div class=\"brand-name\">AM SCRAPER</div><div class=\"brand-sub\">Private workspace</div></div></div>\n<section class=\"panel\">\n<div class=\"kicker\"><i></i> SECURE ACCESS</div>\n<h1>Welcome back.</h1>\n<p class=\"intro\">Sign in to continue to your AM Scraper workspace. Your session is protected and stays on this device.</p>\n<form id=\"loginForm\">\n<label for=\"username\">USERNAME</label>\n<div class=\"field\"><input id=\"username\" name=\"username\" autocomplete=\"username\" value=\"admin\" required></div>\n<label for=\"password\">PASSWORD</label>\n<div class=\"field\"><input id=\"password\" name=\"password\" type=\"password\" autocomplete=\"current-password\" placeholder=\"Enter your password\" required><button class=\"toggle\" type=\"button\" id=\"toggle\">SHOW</button></div>\n<button class=\"submit\" id=\"submit\" type=\"submit\">SIGN IN <span aria-hidden=\"true\">→</span></button>\n<div class=\"error\" id=\"error\" role=\"alert\"></div>\n</form>\n</section>\n<div class=\"foot\"><span>AM Scraper · v1.0</span><span>Protected workspace</span></div>\n</main>\n<script>\nconst form=document.getElementById(\"loginForm\");\nconst pass=document.getElementById(\"password\");\nconst toggle=document.getElementById(\"toggle\");\nconst button=document.getElementById(\"submit\");\nconst errorBox=document.getElementById(\"error\");\ntoggle.addEventListener(\"click\",()=>{const show=pass.type===\"password\";pass.type=show?\"text\":\"password\";toggle.textContent=show?\"HIDE\":\"SHOW\"});\nform.addEventListener(\"submit\",async event=>{\n event.preventDefault();errorBox.style.display=\"none\";button.disabled=true;button.textContent=\"SIGNING IN...\";\n try{\n  const response=await fetch(\"/api/login\",{method:\"POST\",credentials:\"same-origin\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({username:document.getElementById(\"username\").value.trim(),password:pass.value})});\n  const data=await response.json();\n  if(!response.ok||!data.success)throw new Error(data.message||\"Login failed. Check your credentials.\");\n  location.replace(\"/\");\n }catch(error){errorBox.textContent=error.message;errorBox.style.display=\"block\";button.disabled=false;button.innerHTML='SIGN IN <span aria-hidden=\"true\">→</span>';}\n});\n</script>\n</body>\n</html>";

const HTML = `<!doctype html>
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
 if(!value||value.length>100||/[\r\n]/.test(value)){alert("Order ID tidak valid");return;}
 document.getElementById("orderId").value=value;
 alert("Order ID diterapkan untuk sesi ini");
}
</script>
</body>
</html>`;

function sendJson(res, status, data) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Pragma", "no-cache");
  return res.status(status).json(data);
}

function parseCookies(req) {
  const raw = req.headers.cookie || "";
  const cookies = {};
  for (const part of raw.split(";")) {
    const index = part.indexOf("=");
    if (index > 0) cookies[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
  }
  return cookies;
}

function signSession(timestamp, secret) {
  return crypto.createHmac("sha256", secret).update(timestamp).digest("base64url");
}

function hasValidSession(req) {
  const secret = process.env.AM_DASHBOARD_PASSWORD;
  if (!secret) return false;
  const token = parseCookies(req).am_session || "";
  const parts = token.split(".");
  if (parts.length !== 2 || !/^\\d{10,}$/.test(parts[0])) return false;
  const issued = Number(parts[0]);
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(issued) || issued > now + 60 || now - issued > 7 * 24 * 60 * 60) return false;
  const expected = Buffer.from(signSession(parts[0], secret));
  const actual = Buffer.from(parts[1]);
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}

function setSessionCookie(res, value, maxAge) {
  res.setHeader("Set-Cookie", "am_session=" + value + "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" + maxAge);
}

function validCredentials(username, password) {
  const expected = process.env.AM_DASHBOARD_PASSWORD;
  if (!expected || username !== "admin" || typeof password !== "string") return false;
  const actual = Buffer.from(password);
  const wanted = Buffer.from(expected);
  return actual.length === wanted.length && crypto.timingSafeEqual(actual, wanted);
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
  const body = req.body && typeof req.body === "object" && !Array.isArray(req.body) ? req.body : {};

  if (req.method === "POST" && route === "login") {
    if (!process.env.AM_DASHBOARD_PASSWORD) {
      return sendJson(res, 503, { success: false, message: "Login belum dikonfigurasi di server." });
    }
    if (req.headers.origin) {
      try {
        if (new URL(req.headers.origin).host !== req.headers.host) {
          return sendJson(res, 403, { success: false, message: "Origin tidak diizinkan." });
        }
      } catch {
        return sendJson(res, 403, { success: false, message: "Origin tidak valid." });
      }
    }
    const username = typeof body.username === "string" ? body.username : "";
    const password = typeof body.password === "string" ? body.password : "";
    if (!validCredentials(username, password)) {
      return sendJson(res, 401, { success: false, message: "Username atau password salah." });
    }
    const timestamp = String(Math.floor(Date.now() / 1000));
    const token = timestamp + "." + signSession(timestamp, process.env.AM_DASHBOARD_PASSWORD);
    setSessionCookie(res, token, 7 * 24 * 60 * 60);
    return sendJson(res, 200, { success: true });
  }

  if (req.method === "POST" && route === "logout") {
    setSessionCookie(res, "", 0);
    return sendJson(res, 200, { success: true });
  }

  if (req.method === "GET" && route === "app") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'");
    if (!hasValidSession(req)) return res.status(200).send(LOGIN_HTML);
    const dashboard = HTML.replace("</header>", '<button class="secondary" style="width:auto;padding:9px 13px;margin:15px 0 0" onclick="logout()">LOG OUT</button></header>')
      .replace("</script>", 'async function logout(){await fetch("/api/logout",{method:"POST",credentials:"same-origin"});location.replace("/");}</script>');
    return res.status(200).send(dashboard);
  }

  if (!hasValidSession(req)) {
    return sendJson(res, 401, { success: false, message: "Sesi berakhir. Silakan login kembali." });
  }

  if (req.method === "GET" && route === "health") {
    return sendJson(res, 200, { success: true, status: "online" });
  }

  if (req.method !== "POST") {
    return sendJson(res, 405, { success: false, message: "Method not allowed." });
  }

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

    return sendJson(res, 404, { success: false, message: "Endpoint tidak ditemukan." });
  } catch (error) {
    const timeout = error && error.name === "TimeoutError";
    return sendJson(res, timeout ? 504 : 502, {
      success: false,
      message: timeout ? "Upstream request timeout." : "Gagal menghubungi AM API."
    });
  }
};

// 瞄准实验室 AimLab 本地服务器 —— 全新项目，无登录
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = 8900;
const HOST = "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".otf": "font/otf",
  ".ttf": "font/ttf",
  ".glb": "model/gltf-binary",
  ".wav": "audio/wav",
  ".mp3": "audio/mpeg",
};

function send(res, status, body, type) {
  res.writeHead(status, {
    "Content-Type": type || "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(body);
}

// 训练目录数据
const catalogPath = path.join(ROOT, "training_catalog.json");
let catalog = null;
try { catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8")); } catch (e) {}

const server = http.createServer((req, res) => {
  const clean = decodeURIComponent(req.url.split("?")[0].split("#")[0]);

  // --- 训练目录接口 ---
  if (clean.startsWith("/api/mstop/content/training")) {
    if (catalog) return send(res, 200, JSON.stringify(catalog));
    return send(res, 200, JSON.stringify({ version: 1, projects: [], routines: [] }));
  }

  // --- 账号会话接口：返回"匿名/不可用"，彻底无登录 ---
  if (clean.includes("/auth/session") || clean.includes("/auth/status")) {
    return send(res, 200, JSON.stringify({
      system: "mstop-account-v1",
      authenticated: false,
      eligible: false,
      userId: null,
      methods: { wechat: false, sms: false, password: false, tencent: false },
      policy: { published: true, version: "1" },
      humanVerification: null,
      status: "unavailable",
    }));
  }

  // --- 其他所有 /api/ 和账号接口：统一返回空，无登录 ---
  if (clean.startsWith("/api/") || clean.startsWith("/__mslab")) {
    return send(res, 200, JSON.stringify({ ok: true, data: null }));
  }

  let filePath = path.normalize(path.join(ROOT, clean));
  if (!filePath.startsWith(ROOT)) return send(res, 403, "Forbidden", "text/plain");

  if (clean === "/" || clean === "") filePath = path.join(ROOT, "index.html");

  fs.stat(filePath, (err, st) => {
    if (!err && st.isDirectory()) filePath = path.join(filePath, "index.html");
    if (err || !fs.existsSync(filePath)) {
      // 未知路径回退首页
      return fs.readFile(path.join(ROOT, "index.html"), (e2, data) => {
        send(res, e2 ? 500 : 200, e2 ? "Error" : data, MIME[".html"]);
      });
    }
    const ext = path.extname(filePath).toLowerCase();
    fs.readFile(filePath, (e2, data) => {
      if (e2) return send(res, 500, "Error", "text/plain");
      send(res, 200, data, MIME[ext] || "application/octet-stream");
    });
  });
});

server.listen(PORT, HOST, () => {
  console.log(`瞄准实验室已启动: http://${HOST}:${PORT}/`);
});

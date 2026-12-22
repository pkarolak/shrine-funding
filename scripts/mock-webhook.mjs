// Local stand-in for the Apps Script web app: POST /exec answers with a 302 to a JSON result, like Google does.
// SIGNUP_WEBHOOK_URL=http://127.0.0.1:4400/exec SIGNUP_WEBHOOK_SECRET=test-secret
import http from "node:http";

let last = null;
http
  .createServer((req, res) => {
    if (req.method === "POST" && req.url === "/exec") {
      let body = "";
      req.on("data", (chunk) => (body += chunk));
      req.on("end", () => {
        const data = JSON.parse(body);
        last = data.secret === "test-secret" ? { ok: true } : { ok: false, error: "unauthorized" };
        console.log("RECEIVED", JSON.stringify(data));
        res.writeHead(302, { Location: "/echo" });
        res.end();
      });
      return;
    }
    if (req.url === "/echo") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(last));
      return;
    }
    res.writeHead(404);
    res.end();
  })
  .listen(4400, "127.0.0.1", () => console.log("mock webhook on http://127.0.0.1:4400/exec"));

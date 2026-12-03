const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

// Demo user (for practice only - do not use hardcoded passwords in real apps)
const USER = { username: "admin", password: "admin123" };

function sendHtml(res, status, html) {
  res.writeHead(status, { "Content-Type": "text/html" });
  res.end(html);
}

const server = http.createServer((req, res) => {
  // Show login page
  if (req.method === "GET" && (req.url === "/" || req.url === "/login")) {
    const file = path.join(__dirname, "login.html");
    fs.readFile(file, (err, data) => {
      if (err) return sendHtml(res, 500, "<h1>Server error</h1>");
      sendHtml(res, 200, data);
    });
    return;
  }

  // Handle login form
  if (req.method === "POST" && req.url === "/login") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const form = new URLSearchParams(body);
      const username = form.get("username");
      const password = form.get("password");

      if (username === USER.username && password === USER.password) {
        sendHtml(res, 200, `<h1>Welcome, ${USER.username}!</h1><a href="/">Logout</a>`);
      } else {
        sendHtml(res, 401, `<h1>Invalid username or password</h1><a href="/">Try again</a>`);
      }
    });
    return;
  }

  sendHtml(res, 404, "<h1>Page not found</h1>");
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

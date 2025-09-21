require("dotenv").config({ path: "./.env" });

const http = require("http");
const fs = require("fs");

const hostname = "127.0.0.1";
const port = 3000;
const filenames = fs.readdirSync("./");

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");

  let body = "Loaded secrets from .env (committed — risky)\n";
  body += `API_KEY=${process.env.API_KEY}\nMODE=${process.env.MODE}\n\nFiles in cwd:\n`;
  for (const file of filenames) body += file + "\n";
  res.end(body);
});

server.listen(port, hostname, () => {
  console.log(`Shared-file app running at http://${hostname}:${port}/`);
});

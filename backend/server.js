const http = require("http");
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "celestial_quest"
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL connected successfully!");
});

const server = http.createServer((req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    return res.end();
  }
  if (req.method === "POST" && req.url === "/contact") {

    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {
      const data = JSON.parse(body);

      db.query(
        "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
        [data.name, data.email, data.message],
        (err) => {
          if (err) throw err;

          res.writeHead(200, {
            "Content-Type": "application/json"
          });
          res.end(JSON.stringify({ success: true }));
        }
      );
    });

  } else {
    res.writeHead(200, {
      "Content-Type": "text/plain"
    });
    res.end("Celestial Quest Backend is Running!");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
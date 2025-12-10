const express = require("express");
const path = require("path");
const fs = require("fs");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/send-message", (req, res) => {
  const entry = `Name: ${req.body.name}\nEmail: ${req.body.email}\nMessage: ${req.body.message}\n---\n`;
  fs.appendFileSync("messages.txt", entry);
  res.send("Message received!");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));

import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors());

function loadDB() {
  const data = fs.readFileSync("./db.json", "utf-8");
  return JSON.parse(data);
}

app.get("/", (req, res) => {
  res.json(loadDB());
});

app.get("/stories", (req, res) => {
  res.json(loadDB().stories);
});

app.get("/posts", (req, res) => {
  res.json(loadDB().posts);
});

app.get("/profile", (req, res) => {
  res.json(loadDB().profile);
});

app.get("/suggestions", (req, res) => {
  res.json(loadDB().suggestions);
});

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});

import dotenv from "dotenv";
import express from "express";
import { readFileSync } from "node:fs";
dotenv.config();
const app = express();

app.get("/", async (request, response) => {
  const randString = readFileSync("/usr/src/app/files/data.txt", "utf8");
  const fileContent = readFileSync("/etc/config/information.txt", "utf8");
  const res = await fetch("http://ping-pong-app-svc:80/pings");
  const counter = await res.text();
  response.send(`
    <pre>
      file content: ${fileContent}
      env variable: ${process.env.MESSAGE}
      ${randString}
      Ping / Pongs: ${counter}
    </pre>`);
});

app.get("/healthz", async (request, response) => {
  const res = await fetch("http://ping-pong-app-svc:80/pings");
  const counter = await res.text();
  if (counter) {
    return response.status(200).end();
  }
  response.status(500).end();
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`);
});

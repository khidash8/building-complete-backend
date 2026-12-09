import dotenv from "dotenv";
import { app } from "./app.js";
import connectDb from "./db/index.js";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config({
  path: "./.env",
});

const port = process.env.PORT || 3000;

connectDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`connected port http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.log("connection error from main index.js", err);
    process.exit(1);
  });

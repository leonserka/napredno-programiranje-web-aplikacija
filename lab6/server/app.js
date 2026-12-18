import express from "express";
import { fileURLToPath } from "node:url";
import { connectDatabase } from "./db.js";
import productRouter from "./routes/productRouter.js";

const app = express();
const port = 3006;
const dist = fileURLToPath(new URL("../dist", import.meta.url));

app.use("/api", productRouter);
app.use("/api", (_req, res) => {
  res.status(404).json({ message: "API ruta nije pronađena." });
});

app.use(express.static(dist));
app.get("/{*path}", (_req, res) => {
  res.sendFile(fileURLToPath(new URL("../dist/index.html", import.meta.url)));
});

try {
  await connectDatabase();
  app.listen(port, "127.0.0.1", () => {
    console.log("Lab 6 radi na http://127.0.0.1:" + port);
  });
} catch {
  console.error("MongoDB nije dostupan. Provjeri je li pokrenut i je li MONGODB_URI ispravan.");
  process.exitCode = 1;
}

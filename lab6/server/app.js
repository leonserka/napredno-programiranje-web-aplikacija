import express from "express";
import { fileURLToPath } from "node:url";
import { connectDatabase } from "./db.js";
import productRouter from "./routes/productRouter.js";

const app = express(); // pokrece express i napravi express apk
const port = 3006;
const dist = fileURLToPath(new URL("../dist", import.meta.url));

app.use("/api", productRouter); //svi zahtjevi sa /api idu u productRouter
app.use("/api", (_req, res) => {
  res.status(404).json({ message: "API ruta nije pronađena." });
});

app.use(express.static(dist)); // poslužuje izgrađeni React iz mape dist
app.get("/{*path}", (_req, res) => {
  // React dobije index.html i kad osvježimo stranicu detalja.
  res.sendFile(fileURLToPath(new URL("../dist/index.html", import.meta.url)));
});

try {
  await connectDatabase(); // otvara vezu izmedu node i mongo
  app.listen(port, "127.0.0.1", () => {
    console.log("Lab 6 radi na http://127.0.0.1:" + port);
  });
} catch {
  console.error("MongoDB nije dostupan. Provjeri je li pokrenut i je li MONGODB_URI ispravan.");
  process.exitCode = 1;
}

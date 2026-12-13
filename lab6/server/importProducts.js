import { readFile } from "node:fs/promises";
import mongoose from "mongoose";
import { connectDatabase } from "./db.js";
import { Product } from "./models/ProductModel.js";

try {
  const file = new URL("./data/open-prices.json", import.meta.url);
  const products = JSON.parse(await readFile(file, "utf8"));
  await connectDatabase();
  await Product.init();

  // Upsert po barkodu, tako da ponovni import ne stvara duplikate.
  await Product.bulkWrite(
    products.map((product) => ({
      updateOne: {
        filter: { barcode: product.barcode },
        update: { $set: product },
        upsert: true,
      },
    }))
  );
  console.log("Uvezeno proizvoda: " + products.length);
} catch (error) {
  console.error("Uvoz nije uspio:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}

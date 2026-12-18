import express from "express";
import mongoose from "mongoose";
import { Product } from "../models/ProductModel.js";

const productRouter = express.Router();

productRouter.get("/categories", async (_req, res) => {
  const categories = await Product.distinct("category"); // kategorije bez ponavljanja
  res.json(categories.sort());
});

productRouter.get("/products", async (req, res) => {
  const { category } = req.query; // npr. ?category=Povrće

  if (category !== undefined && typeof category !== "string") {
    return res.status(400).json({ message: "Kategorija mora biti tekst." });
  }

  const query = category ? { category } : {};
  const products = await Product.find(query).sort({ title: 1 });
  res.json(products);
});

productRouter.get("/products/:id", async (req, res) => {
  const { id } = req.params; // ID iz putanje /api/products/:id

  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ message: "ID proizvoda nije valjan." });
  }

  const product = await Product.findById(id);
  if (!product) {
    return res.status(404).json({ message: "Proizvod nije pronađen." });
  }

  res.json(product);
});

export default productRouter;

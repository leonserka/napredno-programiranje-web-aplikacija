import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    barcode: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    description: String,
    price: { type: Number, required: true, min: 0 },
    priceDate: { type: String, required: true },
    sourcePriceId: { type: Number, required: true },
  },
  {
    versionKey: false,
    toJSON: {
      // MongoDB-ov _id šaljemo Reactu kao tekstualni id.
      transform: (_doc, { _id, ...product }) => ({ id: String(_id), ...product }),
    },
  }
);

export const Product = mongoose.model("Product", productSchema);

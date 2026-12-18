import mongoose from "mongoose";

export function connectDatabase() {
  // Bez MONGODB_URI koristimo lokalnu bazu lab6 na portu 27017.
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lab6";
  return mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
}

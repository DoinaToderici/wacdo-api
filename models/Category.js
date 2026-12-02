import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    // "Burgers", "Boissons", "Desserts"...
    nom: { type: String, required: true, unique: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);

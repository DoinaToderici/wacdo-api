import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    nom: { type: String, required: true, trim: true },
    description: { type: String, default: "" },

    // min: 0 => impossible d'enregistrer un prix négatif
    prix: { type: Number, required: true, min: 0 },

    // On stocke l'ADRESSE de l'image (URL), pas l'image elle-même
    image: { type: String, default: "" },

    // Rupture de stock : on masque le produit sans le supprimer
    disponible: { type: Boolean, default: true },

    // RÉFÉRENCE vers une catégorie (l'équivalent d'une clé étrangère en SQL)
    categorie: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);

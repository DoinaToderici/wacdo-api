import mongoose from "mongoose";

// Une étape du menu : "Burger", "Accompagnement", "Boisson"...
// Elle est INTÉGRÉE dans le menu (elle n'existe pas sans lui) => pas de collection séparée
const etapeSchema = new mongoose.Schema(
  {
    etape: { type: String, required: true },

    // Les produits parmi lesquels le client peut choisir à cette étape (RÉFÉRENCES)
    choix: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
      validate: (liste) => liste.length > 0, // au moins un choix possible
    },
  },
  { _id: false } // pas besoin d'identifiant pour une étape
);

const menuSchema = new mongoose.Schema(
  {
    nom: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    prix: { type: Number, required: true, min: 0 },
    image: { type: String, default: "" },
    disponible: { type: Boolean, default: true },

    // La composition = une liste d'étapes
    composition: {
      type: [etapeSchema],
      validate: (liste) => liste.length > 0, // un menu vide n'a pas de sens
    },
  },
  { timestamps: true }
);

export default mongoose.model("Menu", menuSchema);

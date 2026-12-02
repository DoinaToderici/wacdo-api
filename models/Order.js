import mongoose from "mongoose";

const { ObjectId } = mongoose.Schema.Types;

// Le cycle de vie d'une commande, dans l'ordre
export const STATUTS = ["en_attente", "preparee", "livree"];

// Une ligne de commande : INTÉGRÉE dans la commande (elle n'existe pas sans elle)
const ligneSchema = new mongoose.Schema(
  {
    // Une ligne vise SOIT un produit seul, SOIT un menu (vérifié plus bas)
    produit: { type: ObjectId, ref: "Product" },
    menu: { type: ObjectId, ref: "Menu" },

    quantite: { type: Number, required: true, min: 1 },

    // "Photo" du prix au moment de la commande :
    // si le prix change demain, les anciennes commandes ne bougent pas
    prixUnitaire: { type: Number, required: true, min: 0 },

    // Pour un menu : les produits choisis par le client (ex. Frites + Coca)
    choix: [{ type: ObjectId, ref: "Product" }],
  },
  { _id: false }
);

// Règle métier : exactement un des deux (produit OU menu), jamais les deux, jamais aucun
ligneSchema.pre("validate", function () {
  const aProduit = Boolean(this.produit);
  const aMenu = Boolean(this.menu);
  if (aProduit === aMenu) {
    throw new Error("Une ligne doit viser soit un produit, soit un menu.");
  }
});

const orderSchema = new mongoose.Schema(
  {
    // Le numéro de ticket remis au client (pas de paiement dans ce projet)
    numeroTicket: { type: Number, required: true },

    // Quand la commande doit être prête => sert au TRI de la liste du préparateur
    heureLivraison: { type: Date, required: true },

    // Sert au FILTRE de la liste du préparateur
    statut: { type: String, enum: STATUTS, default: "en_attente" },

    lignes: {
      type: [ligneSchema],
      validate: (liste) => liste.length > 0, // une commande vide est refusée
    },

    total: { type: Number, required: true, min: 0 },

    // Qui a saisi la commande (traçabilité)
    creePar: { type: ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

// Index : accélère la requête la plus fréquente du préparateur
// Order.find({ statut: "en_attente" }).sort({ heureLivraison: 1 })
orderSchema.index({ statut: 1, heureLivraison: 1 });

export default mongoose.model("Order", orderSchema);

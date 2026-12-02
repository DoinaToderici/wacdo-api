import mongoose from "mongoose";

// Les 3 rôles possibles, définis une seule fois et réutilisés ailleurs (middlewares)
export const ROLES = ["admin", "preparateur", "accueil"];

const userSchema = new mongoose.Schema(
  {
    // Identifiant de connexion : obligatoire et unique (pas de doublon possible)
    username: { type: String, required: true, unique: true, trim: true },

    // Mot de passe HACHÉ (jamais en clair).
    // select: false => il n'est jamais renvoyé par défaut quand on lit un utilisateur
    password: { type: String, required: true, select: false },

    // Le rôle décide des droits ; enum refuse toute autre valeur
    role: { type: String, enum: ROLES, required: true },
  },
  { timestamps: true } // ajoute createdAt et updatedAt automatiquement
);

export default mongoose.model("User", userSchema);

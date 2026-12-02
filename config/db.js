import mongoose from "mongoose";

// Ouvre la connexion entre notre serveur et la base MongoDB Atlas
export async function connectDB() {
  const uri = process.env.MONGODB_URI; // lue dans le fichier .env (jamais écrite en dur dans le code)

  if (!uri) {
    throw new Error("MONGODB_URI manquant : as-tu créé le fichier .env ?");
  }

  await mongoose.connect(uri);
  console.log("✅ Connecté à MongoDB");
}

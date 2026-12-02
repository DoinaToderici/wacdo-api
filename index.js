import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 3000;

// 1. On se connecte à la base, 2. PUIS on ouvre le restaurant aux clients
try {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("❌ Impossible de démarrer :", error.message);
  process.exit(1); // on arrête tout : un serveur sans base ne sert à rien
}

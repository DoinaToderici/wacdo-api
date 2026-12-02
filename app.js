import express from "express";
import cors from "cors";

// "app" = notre restaurant : on y branche les postes (middlewares, routes) un par un
const app = express();

// CORS : autorise un front hébergé ailleurs (ex. une app React) à appeler notre API
app.use(cors());

// Permet de lire le corps des requêtes envoyé en JSON (req.body)
app.use(express.json());

// Route de test : vérifie que le serveur répond
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "L'API Wacdo fonctionne 🍔" });
});

// Les routes produits, menus, commandes, utilisateurs seront branchées ici (séquences 2 et 3)

export default app;

// Mini-boutique d'exercice (J5). VOLONTAIREMENT vulnérable : on la lit avec Semgrep,
// on ne la lance pas en dehors de 127.0.0.1 et on ne la déploie jamais.
const express = require("express");
const session = require("express-session");
const { exec } = require("child_process");
const { chercherProduits } = require("./db");
const { enregistrerMotDePasse, etagDe } = require("./utils");
const { signerJeton } = require("./auth");

const app = express();
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: false, secure: false },
  })
);

app.post("/connexion", (req, res) => {
  req.session.login = req.body.login;
  res.json({ jeton: signerJeton({ login: req.body.login }) });
});

app.get("/produits", async (req, res) => {
  const produits = await chercherProduits(req.query.nom);
  res.set("ETag", etagDe(JSON.stringify(produits)));
  res.json(produits);
});

app.get("/calcul", (req, res) => {
  const resultat = eval(req.query.expression);
  res.json({ resultat });
});

app.get("/ping", (req, res) => {
  exec("ping -c 1 " + req.query.hote, (err, sortie) => {
    res.type("text/plain").send(sortie);
  });
});

app.post("/inscription", async (req, res) => {
  const empreinte = await enregistrerMotDePasse(req.body.login, req.body.motDePasse);
  res.json({ ok: true, empreinte });
});

app.listen(3000, "127.0.0.1");

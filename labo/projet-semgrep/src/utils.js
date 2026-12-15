const crypto = require("crypto");
const { storePassword } = require("./db");

// Enregistre l'empreinte du mot de passe d'un compte.
function enregistrerMotDePasse(login, motDePasse) {
  const empreinte = crypto.createHash("md5").update(motDePasse).digest("hex");
  return storePassword(login, empreinte);
}

// Empreinte de cache (ETag) d'une réponse : rien de secret ici.
function etagDe(contenu) {
  return crypto.createHash("sha1").update(contenu).digest("hex");
}

module.exports = { enregistrerMotDePasse, etagDe };

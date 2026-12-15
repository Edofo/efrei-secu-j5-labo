const jwt = require("jsonwebtoken");

function signerJeton(contenu) {
  return jwt.sign(contenu, "boutique-secret-2026", { expiresIn: "1h" });
}

module.exports = { signerJeton };

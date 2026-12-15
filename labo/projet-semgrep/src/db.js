const { Pool } = require("pg");

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function chercherProduits(nom) {
  const resultat = await pool.query("SELECT * FROM produits WHERE nom = '" + nom + "'");
  return resultat.rows;
}

async function storePassword(login, empreinte) {
  await pool.query("UPDATE comptes SET mot_de_passe = $1 WHERE login = $2", [empreinte, login]);
  return empreinte;
}

module.exports = { chercherProduits, storePassword };

# Labo J5 · Le journal d'attaque

`acces.log` est le journal d'accès (format *combined* de Caddy/Nginx/Apache) de **factures.exemple.test**, une petite app de facturation, le lundi 14 décembre 2026 entre 8 h et 10 h. Le mardi, un client signale que ses factures circulent en ligne. Vous êtes l'équipe de réponse à incident. Le journal est fictif ; les adresses IP sont des adresses réservées à la documentation.

Une ligne se lit ainsi :

```
IP - - [date heure fuseau] "MÉTHODE chemin HTTP/1.1" statut taille "referer" "user-agent"
```

## Mission (45 min, en équipe)

1. **Reconstituez la chronologie** de l'attaque : les grandes étapes, avec l'heure de début et de fin de chacune.
2. **Identifiez l'attaquant** : son IP, ses outils (que trahissent les user-agents ?), et à quelle heure il a obtenu un accès.
3. **Mesurez les dégâts** : qu'a-t-il pu lire ou emporter ? Quelles failles de l'app chaque étape révèle-t-elle ?
4. **Ce qui aurait dû alerter** : pour chaque étape, une règle de détection simple (quoi, quel seuil, quelle réaction).
5. **Ce qu'il manque au journal** : quelles informations vous ont manqué pour conclure ? Proposez les champs à journaliser en plus, et ceux qu'il ne faut **jamais** journaliser.

Rendez une page : la chronologie, les réponses aux points 2 à 5, et les commandes utilisées.

## Outils

Tout se fait en ligne de commande, sans rien installer : `grep`, `awk`, `cut`, `sort`, `uniq -c`, `head`, `tail`. Exemples pour démarrer :

```bash
# les IP les plus actives
awk '{print $1}' acces.log | sort | uniq -c | sort -rn | head
# les statuts par IP
awk '{print $1, $9}' acces.log | sort | uniq -c | sort -rn | head -20
```

Sous Windows, ces commandes marchent dans Git Bash ou WSL. Un tableur ou un petit script Python conviennent aussi.

---

# Labo J5 · Semgrep sur le projet d'exercice

`projet-semgrep/` est une mini-boutique Node/Express de 4 fichiers, **volontairement vulnérable**. On l'analyse, on ne la lance pas (et jamais ailleurs qu'en 127.0.0.1).

## Mission (40 min)

1. **Lancez Semgrep** depuis le dossier `projet-semgrep/`, avec Docker (rien à installer) :

   ```bash
   docker run --rm -v "$PWD:/src" semgrep/semgrep semgrep scan --config auto
   ```

   (ou `pip install semgrep` puis `semgrep scan --config auto`). Sous Windows PowerShell, remplacez `$PWD` par `${PWD}`.
2. **Triez chaque constat** : vrai positif (faille réelle) ou faux positif (Semgrep a raison sur le motif, mais pas sur le risque, dans ce contexte). Pour chacun, une phrase de justification.
3. **Cherchez ce que Semgrep a raté** : relisez les 4 fichiers. Un outil ne voit que les motifs qu'il connaît.
4. **Corrigez 3 vrais positifs** de votre choix, puis relancez Semgrep et montrez que les constats ont disparu.

Pour la quête de la campagne : la capture du rapport Semgrep avant et après, votre tri, et le diff de vos 3 corrections.

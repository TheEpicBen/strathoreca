
# Wrapper pour Render (sans modifier le contenu)

Ce dépôt contient le dossier `WebFixer/` **inchangé**.  
Les fichiers ajoutés à la racine permettent à Render de builder/démarrer sans toucher au contenu original.

## Déploiement Render
- **Build command:** `npm install && npm run build`
- **Start command:** `npm start`
- **Region:** Frankfurt (EU)
- **Node:** 20

Les scripts redirigent automatiquement vers `WebFixer/` :
- `postinstall` → `npm --prefix WebFixer install`
- `build` → `npm --prefix WebFixer run build`
- `start` → `npm --prefix WebFixer run start`

## Variables d'environnement (exemples)
```
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=<TA_CLE_API_SENDGRID>
```
(ou SMTP Gmail avec App Password)

## Alternative sans wrapper
Tu peux aussi définir **Root Directory = WebFixer** dans les paramètres Render.

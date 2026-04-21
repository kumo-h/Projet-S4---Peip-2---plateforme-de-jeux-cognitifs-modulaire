# CogniPlay - base React + Vite

Base simple d'une application web de jeux cognitifs modulaires.

## 1. Installer le projet

```bash
npm install
```

## 2. Lancer le serveur de développement

```bash
npm run dev
```

Vite affiche ensuite une adresse locale, souvent :

```bash
http://localhost:5173
```

## 3. Construire la version de production

```bash
npm run build
```

Le dossier `dist/` est alors créé.

## 4. Prévisualiser la build

```bash
npm run preview
```

## 5. Déployer sur GitHub Pages

### a) Créer un dépôt GitHub
Crée un dépôt, par exemple `cogni-play`.

### b) Initialiser Git si besoin

```bash
git init
git add .
git commit -m "Initial commit"
```

### c) Ajouter le dépôt distant

```bash
git remote add origin https://github.com/TON-UTILISATEUR/cogni-play.git
git branch -M main
git push -u origin main
```

### d) Configurer Vite pour GitHub Pages
Si ton dépôt ne s'appelle pas `<utilisateur>.github.io`, ajoute la propriété `base` dans `vite.config.js` :

```js
export default defineConfig({
  plugins: [react()],
  base: '/cogni-play/',
});
```

### e) Déployer

```bash
npm run build
npm run deploy
```

Ensuite, active GitHub Pages dans les réglages du dépôt si nécessaire.

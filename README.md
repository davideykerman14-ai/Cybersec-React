# CYBERSEC — Threat Intelligence Platform

Application React JS de cybersécurité développée dans le cadre du projet Frontend.

## 🚀 Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev
```

L'application sera disponible sur **http://localhost:5173**

## 🛠 Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Lance le serveur de développement Vite |
| `npm run build` | Compile le projet pour la production |
| `npm run preview` | Prévisualise le build de production |

## 📁 Structure du projet

```
src/
├── components/
│   ├── Navbar/          # Barre de navigation (NavLink, React Router)
│   ├── ThreatCard/      # Carte de menace réutilisable
│   ├── StatBadge/       # Badge de statistique
│   ├── ToolCard/        # Carte d'outil de sécurité
│   ├── NewsCard/        # Carte d'actualité
│   └── TerminalText/    # Animation terminal (useState + useEffect)
├── pages/
│   ├── Home/            # Dashboard principal
│   ├── Threats/         # Liste des menaces avec filtres
│   ├── Tools/           # Outils de cybersécurité
│   ├── News/            # Actualités cybersécurité
│   └── NotFound/        # Page 404
├── App.jsx              # Router principal
├── main.jsx             # Point d'entrée
└── index.css            # Styles globaux + variables CSS
```

## ✅ Critères respectés

- ✅ Projet créé avec Vite
- ✅ Code JavaScript
- ✅ 6 composants réutilisables dans `src/components/`
- ✅ 4 pages dans `src/pages/` (dont page 404)
- ✅ Composants fonctionnels + props
- ✅ Rendu de listes avec `.map()` et prop `key`
- ✅ `useState` et `useEffect` utilisés
- ✅ React Router avec `<NavLink>`
- ✅ Navbar présente sur toutes les pages
- ✅ Page 404 pour routes inconnues
- ✅ CSS Modules (fichiers `.module.css`)
- ✅ Design cohérent et soigné (thème cybersécurité)

## 🎨 Design

Thème dark / hacker avec :
- Palette : noir profond, vert terminal, cyan, rouge alerte
- Typographies : Orbitron (titres), Share Tech Mono (code), Rajdhani (texte)
- Animations : compteurs, terminal typing, fadeIn, pulse
- CSS Variables pour cohérence globale

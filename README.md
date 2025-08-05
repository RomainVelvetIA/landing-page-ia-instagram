# Velvet IG Agent - Landing Page

Landing page moderne pour Velvet IG Agent, une solution d'IA conversationnelle pour Instagram.

## 🚀 Technologies utilisées

- **Next.js 15** - Framework React avec App Router
- **TypeScript** - Typage statique strict
- **Tailwind CSS 4** - Framework CSS utilitaire
- **React 19** - Bibliothèque UI

## 📁 Structure du projet

```
src/
├── app/                    # App Router Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   └── globals.css        # Styles globaux
└── components/            # Composants React
    ├── Header.tsx         # Navigation
    ├── HeroSection.tsx    # Section héro
    ├── BenefitsSection.tsx # Avantages
    ├── ProcessSection.tsx # Processus
    ├── PricingSection.tsx # Tarifs
    ├── TestimonialsSection.tsx # Témoignages
    ├── CTASection.tsx     # Call-to-action
    └── Footer.tsx         # Pied de page
```

## 🛠️ Installation et développement

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build

# Lancer en production
npm start

# Vérifier le code
npm run lint
```

## 🎨 Fonctionnalités

- **Design responsive** - Optimisé mobile et desktop
- **Performance optimisée** - Images lazy-loading, code splitting
- **SEO optimisé** - Métadonnées complètes
- **Accessibilité** - Navigation clavier, contrastes appropriés
- **Animations fluides** - Transitions CSS et hover effects

## 🚀 Déploiement

### Netlify
1. Connectez votre dépôt GitHub à Netlify
2. Configurez les paramètres de build :
   - **Build command** : `npm run build`
   - **Publish directory** : `.next`
3. Déployez !

### Vercel
1. Importez le projet depuis GitHub
2. Vercel détectera automatiquement Next.js
3. Déployez !

## 📝 Scripts disponibles

- `npm run dev` - Serveur de développement
- `npm run build` - Build de production
- `npm run start` - Serveur de production
- `npm run lint` - Vérification ESLint

## 🎯 Objectif

Cette landing page présente Velvet IG Agent, une solution d'IA conversationnelle qui automatise 100% des conversations Instagram pour les entrepreneurs.

## 👨‍💻 Développé par

Romain Auroux - Spécialiste en automatisation Instagram

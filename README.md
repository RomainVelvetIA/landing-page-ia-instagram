# IA Conversationnelle Instagram - Landing Page

Landing page moderne et optimisée pour présenter votre solution d'IA conversationnelle Instagram.

## 🚀 Fonctionnalités

- **Design moderne** : Interface sombre avec accents violets/pink rappelant Instagram
- **Responsive** : Optimisé pour tous les appareils (mobile, tablette, desktop)
- **Performance** : Chargement rapide avec Next.js et optimisations
- **SEO optimisé** : Métadonnées complètes pour un bon référencement
- **CTA optimisés** : Boutons d'appel à l'action stratégiquement placés

## 🎨 Design

- **Couleurs** : Noir (#000000) avec touches violettes/pink (#8B5CF6, #EC4899)
- **Typographie** : Inter (Google Fonts) pour une lisibilité optimale
- **Style** : Moderne, tech, professionnel
- **Animations** : Transitions fluides et hover effects

## 📱 Sections

1. **Header** : Navigation + CTA principal
2. **Hero** : Titre accrocheur + espace vidéo YouTube
3. **Avantages** : 6 bénéfices clés + audience cible
4. **Processus** : 4 étapes d'implémentation
5. **Tarifs** : Offre claire (500€ + 99€/mois)
6. **Témoignages** : Social proof + statistiques
7. **CTA Final** : Appel à l'action puissant
8. **Footer** : Liens + contact

## 🛠️ Technologies

- **Next.js 14** : Framework React moderne
- **TypeScript** : Type safety
- **Tailwind CSS** : Styling utility-first
- **Responsive Design** : Mobile-first approach

## 🚀 Déploiement

### Déploiement sur Netlify

1. **Connectez votre repository GitHub** :
   - Allez sur [Netlify](https://netlify.com)
   - Cliquez sur "New site from Git"
   - Connectez votre compte GitHub
   - Sélectionnez ce repository

2. **Configuration automatique** :
   - Build command : `npm run build`
   - Publish directory : `.next`
   - Node version : 18 (ou plus récent)

3. **Variables d'environnement** (optionnel) :
   - `NEXT_PUBLIC_SITE_URL` : URL de votre site

### Déploiement local

```bash
# Installation des dépendances
npm install

# Démarrage en mode développement
npm run dev

# Build pour production
npm run build

# Démarrage en mode production
npm start
```

## 📝 Personnalisation

### Modifier le contenu

1. **Titre principal** : `src/components/HeroSection.tsx`
2. **Avantages** : `src/components/BenefitsSection.tsx`
3. **Processus** : `src/components/ProcessSection.tsx`
4. **Tarifs** : `src/components/PricingSection.tsx`
5. **Témoignages** : `src/components/TestimonialsSection.tsx`

### Modifier les couleurs

Les couleurs sont définies dans les classes Tailwind :
- **Violet** : `purple-400`, `purple-500`, `purple-600`
- **Pink** : `pink-400`, `pink-500`, `pink-600`
- **Fond** : `black`, `gray-900`

### Ajouter votre vidéo YouTube

Remplacez la section placeholder dans `HeroSection.tsx` :

```tsx
<iframe
  className="w-full h-full rounded-xl"
  src="VOTRE_URL_YOUTUBE"
  title="Démonstration Velvet IG Agent"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
></iframe>
```

## 🔗 Liens Calendly

Tous les CTA pointent vers votre lien Calendly :
`https://cal.com/romain-auroux-6dlf0l/ia-conversationnelle-instagram-appel-decouverte`

## 📊 Optimisations

- **Images** : Utilisation de `next/image` pour l'optimisation
- **Fonts** : Inter chargé via Google Fonts
- **SEO** : Métadonnées complètes dans `layout.tsx`
- **Performance** : Lazy loading et optimisations Next.js

## 🎯 Objectifs de conversion

La landing page est conçue pour :
1. **Capturer l'attention** avec un titre accrocheur
2. **Expliquer la valeur** avec des bénéfices clairs
3. **Rassurer** avec des témoignages et garanties
4. **Convertir** avec des CTA stratégiques

## 📞 Support

Pour toute question ou modification :
- Email : romain@velvet-ia.com
- GitHub : Issues du repository

---

**Prêt à transformer votre Instagram en machine à convertir ?** 🚀

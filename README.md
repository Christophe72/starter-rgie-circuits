# Application RGIE Circuits - Gestion des Circuits Électriques

Une application Next.js 15 pour la gestion des circuits électriques selon les normes RGIE belges et le diagnostic de pannes d'appareils électriques.

## 🚀 Fonctionnalités

- **Circuits Types RGIE** : Consultation des circuits électriques standards avec leurs spécifications
- **Normes RGIE** : Articles de référence du Règlement Général sur les Installations Électriques
- **Diagnostic de Pannes** : Système de recherche de solutions par appareil et symptôme
- **Interface moderne** : Design responsive avec Tailwind CSS

## 🛠️ Technologies utilisées

- **Frontend** : Next.js 15 avec App Router + TypeScript
- **Styling** : Tailwind CSS
- **Base de données** : Prisma ORM + SQLite
- **Validation** : Zod + React Hook Form

## 📦 Installation

1. **Cloner le projet** (si nécessaire)

```bash
git clone <repo-url>
cd starter-rgie-circuits
```

2. **Installer les dépendances**

```bash
npm install
```

3. **Configurer la base de données**

```bash
# Appliquer les migrations
npx prisma migrate dev

# Remplir la base avec les données d'exemple
npm run db:seed
```

4. **Lancer l'application**

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📊 Structure de la base de données

### Tables principales

- **CircuitType** : Types de circuits (prises, éclairage, etc.) avec sections, disjoncteurs
- **NormeRGIE** : Articles du règlement belge
- **Appareil** : Appareils électriques (lave-linge, four, etc.)
- **Symptom** : Symptômes observables (disjonction, ne démarre pas, etc.)
- **Panne** : Relations entre appareils, symptômes et solutions

## 🔧 Scripts disponibles

```bash
npm run dev          # Lancer en développement
npm run build        # Construire pour la production
npm run start        # Lancer en production
npm run lint         # Vérifier le code
npm run db:seed      # Remplir la base de données
npm run db:studio    # Ouvrir Prisma Studio
```

## 📋 Utilisation

1. **Page d'accueil** : Vue d'ensemble des circuits types selon RGIE
2. **Normes RGIE** : Consultation des articles de référence
3. **Diagnostic** : Sélectionnez un appareil et/ou symptôme pour obtenir des solutions

## 🏗️ Structure du projet

```
src/
├── app/
│   ├── api/              # Routes API
│   │   ├── circuits/     # CRUD circuits
│   │   ├── normes/       # Consultation normes
│   │   └── diagnostic/   # Système de diagnostic
│   ├── diagnostic/       # Page diagnostic pannes
│   ├── normes/          # Page normes RGIE
│   └── page.tsx         # Page d'accueil
prisma/
├── schema.prisma        # Schéma de base de données
└── seed.ts             # Données d'exemple
```

## 📄 Licence

Ce projet est sous licence MIT.

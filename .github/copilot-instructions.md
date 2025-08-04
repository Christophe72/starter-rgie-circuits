<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Instructions pour l'application RGIE Circuits

Cette application Next.js 15 avec App Router gère les circuits électriques selon les normes RGIE belges et propose un système de diagnostic de pannes.

## Structure de l'application

- **Base de données**: Prisma avec SQLite
- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS
- **API Routes**: `/api/circuits`, `/api/normes`, `/api/diagnostic`

## Modèles de données

- `CircuitType`: Types de circuits électriques avec spécifications RGIE
- `NormeRGIE`: Articles du règlement général des installations électriques
- `Appareil`: Appareils électriques pouvant présenter des pannes
- `Symptom`: Symptômes observables sur les appareils
- `Panne`: Relations entre appareils, symptômes et solutions

## Fonctionnalités principales

1. **Gestion des circuits**: Affichage des circuits types selon RGIE
2. **Consultation des normes**: Articles de référence du RGIE
3. **Diagnostic de pannes**: Système de recherche de solutions par appareil/symptôme

## Conventions de codage

- Utiliser TypeScript strict
- Composants React fonctionnels avec hooks
- Gestion d'erreur appropriée dans les API routes
- Classes Tailwind CSS pour le styling
- Noms en français pour les données métier

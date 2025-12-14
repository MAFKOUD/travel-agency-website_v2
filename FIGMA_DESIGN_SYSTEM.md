# 🎨 Guide Complet : Système de Design Figma pour Ka'n Déer

Ce document contient toutes les spécifications nécessaires pour recréer le design system du site Ka'n Déer dans Figma.

---

## 📐 Table des matières

1. [Couleurs](#couleurs)
2. [Typographie](#typographie)
3. [Espacements](#espacements)
4. [Bordures et Rayons](#bordures-et-rayons)
5. [Composants UI](#composants-ui)
6. [Structure Figma](#structure-figma)

---

## 🎨 Couleurs

### Mode Clair (Light Mode)

#### Couleurs Principales

| Nom | OKLCH | RGB | HEX | Usage |
|-----|-------|-----|-----|-------|
| **Background** | `oklch(0.99 0.005 106)` | `rgb(252, 252, 252)` | `#FCFCFC` | Fond principal |
| **Foreground** | `oklch(0.15 0.01 174)` | `rgb(38, 38, 38)` | `#262626` | Texte principal |
| **Primary** | `oklch(0.42 0.12 162)` | `rgb(88, 28, 135)` | `#581C87` | Couleur principale (violet) |
| **Primary Foreground** | `oklch(0.99 0.005 106)` | `rgb(252, 252, 252)` | `#FCFCFC` | Texte sur primary |
| **Secondary** | `oklch(0.96 0.01 106)` | `rgb(245, 245, 245)` | `#F5F5F5` | Fond secondaire |
| **Secondary Foreground** | `oklch(0.15 0.01 174)` | `rgb(38, 38, 38)` | `#262626` | Texte sur secondary |
| **Accent** | `oklch(0.65 0.15 65)` | `rgb(180, 83, 9)` | `#B45309` | Couleur d'accent (orange) |
| **Accent Foreground** | `oklch(0.99 0.005 106)` | `rgb(252, 252, 252)` | `#FCFCFC` | Texte sur accent |
| **Muted** | `oklch(0.94 0.01 106)` | `rgb(240, 240, 240)` | `#F0F0F0` | Fond atténué |
| **Muted Foreground** | `oklch(0.5 0.01 174)` | `rgb(128, 128, 128)` | `#808080` | Texte atténué |
| **Destructive** | `oklch(0.577 0.245 27.325)` | `rgb(220, 38, 38)` | `#DC2626` | Erreurs, suppressions |
| **Destructive Foreground** | `oklch(0.985 0 0)` | `rgb(255, 255, 255)` | `#FFFFFF` | Texte sur destructive |
| **Border** | `oklch(0.88 0.01 106)` | `rgb(229, 229, 229)` | `#E5E5E5` | Bordures |
| **Input** | `oklch(0.88 0.01 106)` | `rgb(229, 229, 229)` | `#E5E5E5` | Bordures d'input |
| **Ring** | `oklch(0.42 0.12 162)` | `rgb(88, 28, 135)` | `#581C87` | Focus ring |

#### Couleurs de Carte

| Nom | OKLCH | RGB | HEX |
|-----|-------|-----|-----|
| **Card** | `oklch(1 0 0)` | `rgb(255, 255, 255)` | `#FFFFFF` |
| **Card Foreground** | `oklch(0.15 0.01 174)` | `rgb(38, 38, 38)` | `#262626` |

#### Couleurs de Graphiques

| Nom | OKLCH | RGB | HEX |
|-----|-------|-----|-----|
| **Chart 1** | `oklch(0.42 0.12 162)` | `rgb(88, 28, 135)` | `#581C87` |
| **Chart 2** | `oklch(0.65 0.15 65)` | `rgb(180, 83, 9)` | `#B45309` |
| **Chart 3** | `oklch(0.25 0.02 174)` | `rgb(64, 64, 64)` | `#404040` |
| **Chart 4** | `oklch(0.35 0.08 162)` | `rgb(89, 89, 89)` | `#595959` |
| **Chart 5** | `oklch(0.75 0.12 65)` | `rgb(200, 138, 101)` | `#C88A65` |

### Mode Sombre (Dark Mode)

| Nom | OKLCH | RGB | HEX |
|-----|-------|-----|-----|
| **Background** | `oklch(0.15 0.01 174)` | `rgb(38, 38, 38)` | `#262626` |
| **Foreground** | `oklch(0.99 0.005 106)` | `rgb(252, 252, 252)` | `#FCFCFC` |
| **Primary** | `oklch(0.52 0.14 162)` | `rgb(139, 92, 246)` | `#8B5CF6` |
| **Card** | `oklch(0.18 0.01 174)` | `rgb(46, 46, 46)` | `#2E2E2E` |
| **Border** | `oklch(0.25 0.01 174)` | `rgb(64, 64, 64)` | `#404040` |

---

## ✍️ Typographie

### Polices

- **Font Sans** : `Geist`, `Geist Fallback`
- **Font Mono** : `Geist Mono`, `Geist Mono Fallback`

### Hiérarchie Typographique

| Style | Taille | Poids | Hauteur de ligne | Usage |
|-------|--------|-------|------------------|-------|
| **H1** | `3rem` (48px) | `700` (Bold) | `1.2` | Titres principaux |
| **H2** | `2.25rem` (36px) | `700` (Bold) | `1.3` | Titres de section |
| **H3** | `1.875rem` (30px) | `600` (Semibold) | `1.4` | Sous-titres |
| **H4** | `1.5rem` (24px) | `600` (Semibold) | `1.5` | Titres de carte |
| **Body Large** | `1.125rem` (18px) | `400` (Regular) | `1.6` | Texte important |
| **Body** | `1rem` (16px) | `400` (Regular) | `1.5` | Texte principal |
| **Body Small** | `0.875rem` (14px) | `400` (Regular) | `1.5` | Texte secondaire |
| **Caption** | `0.75rem` (12px) | `400` (Regular) | `1.4` | Légendes, labels |

---

## 📏 Espacements

### Système d'espacement (8px base)

| Nom | Valeur | Pixels | Usage |
|-----|--------|--------|-------|
| **xs** | `0.25rem` | `4px` | Espacement minimal |
| **sm** | `0.5rem` | `8px` | Petit espacement |
| **md** | `1rem` | `16px` | Espacement moyen |
| **lg** | `1.5rem` | `24px` | Grand espacement |
| **xl** | `2rem` | `32px` | Très grand espacement |
| **2xl** | `3rem` | `48px` | Espacement section |
| **3xl** | `4rem` | `64px` | Espacement grande section |

### Padding des Composants

| Composant | Padding | Valeur |
|-----------|---------|--------|
| **Button (default)** | `px-4 py-2` | `16px 8px` |
| **Button (lg)** | `px-6 py-2` | `24px 8px` |
| **Button (sm)** | `px-3 py-1.5` | `12px 6px` |
| **Card** | `py-6 px-6` | `24px 24px` |
| **Input** | `px-3 py-2` | `12px 8px` |

---

## 🔲 Bordures et Rayons

### Rayon de bordure (Border Radius)

| Nom | Valeur | Pixels | Usage |
|-----|--------|--------|-------|
| **Radius** (base) | `0.5rem` | `8px` | Rayon par défaut |
| **Radius SM** | `calc(0.5rem - 4px)` | `4px` | Petits éléments |
| **Radius MD** | `calc(0.5rem - 2px)` | `6px` | Éléments moyens |
| **Radius LG** | `0.5rem` | `8px` | Grands éléments |
| **Radius XL** | `calc(0.5rem + 4px)` | `12px` | Très grands éléments |

### Bordures

| Type | Valeur | Usage |
|------|--------|-------|
| **Border Width** | `1px` | Bordures standard |
| **Border Width (thick)** | `2px` | Bordures importantes |

---

## 🧩 Composants UI

### Button (Bouton)

#### Variantes

1. **Default (Primary)**
   - Background: `Primary`
   - Text: `Primary Foreground`
   - Hover: `Primary` à 90% d'opacité
   - Border Radius: `8px`
   - Padding: `16px 8px` (px-4 py-2)

2. **Secondary**
   - Background: `Secondary`
   - Text: `Secondary Foreground`
   - Hover: `Secondary` à 80% d'opacité

3. **Outline**
   - Background: `Background`
   - Border: `1px solid Border`
   - Text: `Foreground`
   - Hover: `Accent` background

4. **Ghost**
   - Background: Transparent
   - Text: `Foreground`
   - Hover: `Accent` background

5. **Destructive**
   - Background: `Destructive`
   - Text: `Destructive Foreground`
   - Hover: `Destructive` à 90% d'opacité

#### Tailles

- **Default**: `h-9` (36px), `px-4` (16px)
- **Small**: `h-8` (32px), `px-3` (12px)
- **Large**: `h-10` (40px), `px-6` (24px)
- **Icon**: `size-9` (36x36px)

### Card (Carte)

- **Background**: `Card`
- **Text**: `Card Foreground`
- **Border**: `1px solid Border`
- **Border Radius**: `12px` (rounded-xl)
- **Padding**: `24px` (px-6 py-6)
- **Shadow**: `shadow-sm` (petite ombre)

#### Structure Card

- **CardHeader**: Padding `24px`, gap `8px`
- **CardTitle**: Font semibold, leading-none
- **CardDescription**: Text muted-foreground, text-sm
- **CardContent**: Padding horizontal `24px`
- **CardFooter**: Padding `24px`, border-top optionnel

### Input (Champ de saisie)

- **Height**: `36px` (h-9)
- **Padding**: `12px 12px` (px-3 py-2)
- **Border**: `1px solid Input`
- **Border Radius**: `8px`
- **Background**: `Background`
- **Text**: `Foreground`
- **Focus**: Ring `3px` avec couleur `Ring`

### Typography Styles

#### Headings

- **H1**: `text-5xl` (48px), `font-bold`
- **H2**: `text-4xl` (36px), `font-bold`
- **H3**: `text-3xl` (30px), `font-semibold`
- **H4**: `text-2xl` (24px), `font-semibold`

#### Body Text

- **Large**: `text-lg` (18px)
- **Base**: `text-base` (16px)
- **Small**: `text-sm` (14px)
- **Muted**: `text-muted-foreground`

---

## 🏗️ Structure Figma Recommandée

### Organisation des Pages

```
📁 Ka'n Déer Design System
  📄 01 - Colors
  📄 02 - Typography
  📄 03 - Spacing & Layout
  📄 04 - Components
    📄 Buttons
    📄 Cards
    📄 Inputs
    📄 Forms
  📄 05 - Patterns
    📄 Hero Section
    📄 Product Cards
    📄 Navigation
  📄 06 - Pages
    📄 Homepage
    📄 Boutique
    📄 Checkout
```

### Structure des Composants

#### 1. Créer les Styles de Couleur

Dans Figma :
1. Créez des **Color Styles** pour chaque couleur
2. Nommez-les : `Primary`, `Secondary`, `Accent`, etc.
3. Ajoutez les variantes Light/Dark

#### 2. Créer les Styles de Texte

1. Créez des **Text Styles** pour chaque niveau hiérarchique
2. Configurez la police Geist (ou une alternative)
3. Définissez les tailles, poids, et line-height

#### 3. Créer les Composants

1. **Button Component**
   - Créez un composant avec toutes les variantes
   - Utilisez les variants de Figma pour les différentes tailles
   - Ajoutez les états : Default, Hover, Active, Disabled

2. **Card Component**
   - Structure avec Header, Content, Footer
   - Utilisez Auto Layout pour la flexibilité

3. **Input Component**
   - États : Default, Focus, Error, Disabled

---

## 📋 Checklist de Création Figma

### Étape 1 : Couleurs
- [ ] Créer les Color Styles pour le mode clair
- [ ] Créer les Color Styles pour le mode sombre
- [ ] Organiser dans un système de couleurs

### Étape 2 : Typographie
- [ ] Importer/configurer la police Geist
- [ ] Créer les Text Styles (H1-H4, Body, Caption)
- [ ] Définir les line-heights et letter-spacing

### Étape 3 : Composants
- [ ] Créer le composant Button avec toutes les variantes
- [ ] Créer le composant Card
- [ ] Créer le composant Input
- [ ] Créer les autres composants UI

### Étape 4 : Patterns
- [ ] Créer le Hero Section
- [ ] Créer les Product Cards
- [ ] Créer la Navigation Header
- [ ] Créer le Footer

### Étape 5 : Pages Complètes
- [ ] Page d'accueil
- [ ] Page Boutique
- [ ] Page Checkout
- [ ] Page Panier

---

## 🎯 Spécifications Détaillées des Composants

### Button Component

**Structure**:
```
Button
├── Background (Primary color)
├── Text (Primary Foreground)
└── Border Radius: 8px
```

**Variants**:
- Default: Primary background
- Secondary: Secondary background
- Outline: Transparent avec border
- Ghost: Transparent
- Destructive: Red background

**States**:
- Default
- Hover (opacity 90%)
- Active
- Disabled (opacity 50%)

### Card Component

**Structure**:
```
Card
├── Background: White
├── Border: 1px solid #E5E5E5
├── Border Radius: 12px
├── Shadow: 0 1px 2px rgba(0,0,0,0.05)
└── Padding: 24px
    ├── CardHeader
    │   ├── CardTitle (Semibold)
    │   └── CardDescription (Muted, Small)
    ├── CardContent
    └── CardFooter
```

### Input Component

**Structure**:
```
Input
├── Height: 36px
├── Padding: 12px
├── Border: 1px solid #E5E5E5
├── Border Radius: 8px
├── Background: White
└── Focus Ring: 3px Primary color
```

---

## 🔧 Conversion OKLCH vers RGB/HEX

Pour utiliser les couleurs dans Figma, voici les conversions principales :

### Couleurs Principales (Mode Clair)

```javascript
// Primary (Violet)
OKLCH: oklch(0.42 0.12 162)
RGB: rgb(88, 28, 135)
HEX: #581C87

// Accent (Orange)
OKLCH: oklch(0.65 0.15 65)
RGB: rgb(180, 83, 9)
HEX: #B45309

// Background
OKLCH: oklch(0.99 0.005 106)
RGB: rgb(252, 252, 252)
HEX: #FCFCFC

// Foreground
OKLCH: oklch(0.15 0.01 174)
RGB: rgb(38, 38, 38)
HEX: #262626
```

---

## 📐 Grille et Layout

### Grille de Base
- **Container Max Width**: `1280px` (max-w-7xl)
- **Padding**: `16px` (px-4) sur mobile, `32px` sur desktop
- **Gap entre colonnes**: `32px` (gap-8)

### Breakpoints
- **Mobile**: `< 768px`
- **Tablet**: `768px - 1024px`
- **Desktop**: `> 1024px`

---

## 🎨 Icônes

Le projet utilise **Lucide React** pour les icônes.

Principales icônes utilisées :
- `ShoppingCart` - Panier
- `ShoppingBag` - Achat
- `Edit2` - Édition
- `Save` - Sauvegarder
- `Trash2` - Supprimer
- `Plus` - Ajouter
- `Minus` - Réduire
- `ArrowLeft` - Retour

---

## 📝 Notes Importantes

1. **Couleurs OKLCH** : Figma utilise RGB/HEX. Utilisez les conversions fournies.

2. **Polices** : Si Geist n'est pas disponible, utilisez :
   - Alternative : Inter, System UI, ou une police similaire

3. **Espacements** : Utilisez un système basé sur 8px pour la cohérence

4. **Composants** : Créez des composants réutilisables avec Auto Layout

5. **Variants** : Utilisez les Variants de Figma pour gérer les différents états

---

## 🚀 Prochaines Étapes

1. Ouvrez Figma
2. Créez un nouveau fichier "Ka'n Déer Design System"
3. Suivez ce guide étape par étape
4. Commencez par les couleurs, puis typographie, puis composants
5. Testez vos composants dans différentes pages

---

**Bon design ! 🎨**


# 🎨 Guide de l'Éditeur Visuel (No-Code)

## 🚀 Accéder à l'éditeur

Allez sur : **http://localhost:3000/admin**

## ✨ Fonctionnalités

### 1. **Modifier le contenu**
- Cliquez sur un bloc dans la liste à gauche
- Modifiez le contenu dans le formulaire
- Cliquez sur "Enregistrer"

### 2. **Ajouter un bloc**
- Cliquez sur "Ajouter un bloc"
- Choisissez le type de bloc
- Remplissez le contenu
- Enregistrez

### 3. **Supprimer un bloc**
- Cliquez sur l'icône poubelle à côté du bloc

### 4. **Types de blocs disponibles**

#### 🎯 Hero (Bannière principale)
- Titre, sous-titre, description
- Bouton avec lien
- Image de fond

#### 📄 Section
- Titre et description
- Parfait pour introduire une section

#### 📝 Texte
- Bloc de texte libre
- Supporte plusieurs lignes

#### 🔘 Bouton
- Texte du bouton
- Lien de destination
- Style personnalisable

#### 🖼️ Image
- URL de l'image
- Texte alternatif
- Dimensions personnalisables

#### 🎴 Carte
- Titre, description
- Image
- Lien optionnel

## 📋 Workflow recommandé

1. **Accédez à l'éditeur** : `/admin`
2. **Sélectionnez une page** dans la liste
3. **Cliquez sur un bloc** pour l'éditer
4. **Modifiez le contenu** dans le formulaire
5. **Cliquez sur "Enregistrer"**
6. **Cliquez sur "Sauvegarder"** (en haut) pour sauvegarder toutes les modifications
7. **Voir le site** : Cliquez sur "Voir le site" pour prévisualiser

## 💾 Sauvegarde

- Les modifications sont sauvegardées dans le **localStorage** du navigateur
- Cliquez sur **"Sauvegarder"** en haut pour enregistrer toutes les modifications
- Les modifications sont visibles immédiatement sur le site

## 🎨 Personnalisation

### Modifier le Hero
1. Sélectionnez le bloc "hero-1"
2. Modifiez le titre, sous-titre, description
3. Changez le texte et le lien du bouton
4. Enregistrez

### Ajouter une nouvelle section
1. Cliquez sur "Ajouter un bloc"
2. Choisissez "Section"
3. Remplissez le titre et la description
4. Enregistrez

### Ajouter un bouton
1. Cliquez sur "Ajouter un bloc"
2. Choisissez "Bouton"
3. Entrez le texte et le lien
4. Enregistrez

## 🔄 Intégration avec le site

Les blocs créés dans l'éditeur apparaissent automatiquement sur la page d'accueil (`/`).

Le site utilise d'abord les blocs du CMS, puis affiche les composants par défaut en fallback.

## 📝 Notes importantes

- ⚠️ Les modifications sont stockées localement (localStorage)
- 🔄 Pour partager les modifications, exportez/importez les données
- 💡 Vous pouvez créer plusieurs pages avec différents blocs
- 🎯 Chaque bloc peut être édité indépendamment

## 🆘 Dépannage

### Les modifications ne s'affichent pas
1. Vérifiez que vous avez cliqué sur "Sauvegarder" en haut
2. Rafraîchissez la page d'accueil
3. Vérifiez la console du navigateur pour les erreurs

### Impossible d'ajouter un bloc
1. Vérifiez que vous avez sélectionné une page
2. Videz le cache du navigateur
3. Rechargez la page admin

## 🚀 Prochaines étapes

Pour aller plus loin, vous pouvez :
- Ajouter plus de types de blocs
- Créer des pages personnalisées
- Ajouter des styles personnalisés
- Exporter/importer les données

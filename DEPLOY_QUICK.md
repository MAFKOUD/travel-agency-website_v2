# 🚀 Déploiement Rapide - Ka'n Déer

## Méthode la Plus Simple : Vercel (5 minutes)

### Option A : Via l'interface web (Recommandé)

1. **Allez sur** https://vercel.com
2. **Créez un compte** (gratuit) ou connectez-vous
3. **Cliquez sur "Add New Project"**
4. **Importez depuis GitHub** :
   - Si votre code est sur GitHub, sélectionnez le repo
   - Sinon, créez d'abord un repo GitHub (voir ci-dessous)

5. **Vercel détectera automatiquement** Next.js
6. **Cliquez sur "Deploy"**

7. **Ajoutez les variables d'environnement** :
   - Dans les paramètres du projet → "Environment Variables"
   - Ajoutez :
     ```
     NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
     STRIPE_SECRET_KEY
     RESEND_API_KEY
     BOOKING_EMAIL
     RESEND_FROM_EMAIL
     ```

8. **Redéployez** après avoir ajouté les variables

### Option B : Via la ligne de commande

1. **Installez Vercel CLI** :
   ```bash
   npm install -g vercel
   ```

2. **Connectez-vous** :
   ```bash
   vercel login
   ```

3. **Déployez** :
   ```bash
   cd /Users/hamidhiba/Downloads/travel-agency-website
   vercel
   ```

4. **Suivez les instructions** à l'écran

5. **Pour la production** :
   ```bash
   vercel --prod
   ```

---

## 📤 Mettre le code sur GitHub (si pas déjà fait)

1. **Créez un compte GitHub** (si vous n'en avez pas)
   - https://github.com

2. **Créez un nouveau repository**
   - Cliquez sur "New repository"
   - Nommez-le (ex: `travel-agency-website`)
   - Ne cochez PAS "Initialize with README"
   - Cliquez sur "Create repository"

3. **Dans votre terminal** :
   ```bash
   cd /Users/hamidhiba/Downloads/travel-agency-website
   
   # Initialiser Git (si pas déjà fait)
   git init
   
   # Ajouter tous les fichiers
   git add .
   
   # Créer le premier commit
   git commit -m "Initial commit - Ka'n Déer website"
   
   # Renommer la branche en main
   git branch -M main
   
   # Ajouter le remote GitHub (remplacez VOTRE_USERNAME)
   git remote add origin https://github.com/VOTRE_USERNAME/travel-agency-website.git
   
   # Pousser le code
   git push -u origin main
   ```

4. **Ensuite, allez sur Vercel** et importez depuis GitHub

---

## ⚙️ Variables d'Environnement à Configurer

Dans Vercel, ajoutez ces variables dans "Environment Variables" :

### Obligatoires pour le paiement
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_votre_cle_production
STRIPE_SECRET_KEY=sk_live_votre_cle_production
```

### Obligatoires pour les emails
```
RESEND_API_KEY=re_votre_cle_api
BOOKING_EMAIL=votre-email@example.com
RESEND_FROM_EMAIL="Ka'n Déer <noreply@votre-domaine.com>"
```

⚠️ **Important** : Utilisez les clés de PRODUCTION (pas de test) pour le site en ligne !

---

## ✅ Après le Déploiement

1. Votre site sera accessible sur une URL comme : `https://votre-projet.vercel.app`
2. Vous pouvez ajouter un domaine personnalisé dans les paramètres
3. Chaque push sur GitHub redéploiera automatiquement

---

## 🔗 Liens Utiles

- **Vercel** : https://vercel.com
- **GitHub** : https://github.com
- **Documentation Vercel** : https://vercel.com/docs

---

**Votre site sera en ligne en quelques minutes ! 🎉**

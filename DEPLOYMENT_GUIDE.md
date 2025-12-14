# 🚀 Guide de Déploiement - Ka'n Déer Website

## 📋 Options de Déploiement

### Option 1 : Vercel (Recommandé pour Next.js) ⭐

Vercel est la plateforme créée par les créateurs de Next.js. C'est la solution la plus simple.

#### Avantages
- ✅ Gratuit pour les projets personnels
- ✅ Déploiement automatique depuis GitHub
- ✅ Configuration automatique de Next.js
- ✅ HTTPS automatique
- ✅ CDN global
- ✅ Prévisualisations pour chaque commit

#### Étapes de déploiement

1. **Préparer le projet**
   ```bash
   # Assurez-vous que tout fonctionne localement
   npm run build
   ```

2. **Créer un compte Vercel**
   - Allez sur https://vercel.com
   - Cliquez sur "Sign Up"
   - Connectez-vous avec GitHub (recommandé)

3. **Pousser le code sur GitHub**
   ```bash
   # Si Git n'est pas initialisé
   git init
   git add .
   git commit -m "Initial commit"
   
   # Créez un repo sur GitHub, puis :
   git remote add origin https://github.com/VOTRE_USERNAME/travel-agency-website.git
   git push -u origin main
   ```

4. **Déployer sur Vercel**
   - Allez sur https://vercel.com/new
   - Cliquez sur "Import Project"
   - Sélectionnez votre repository GitHub
   - Vercel détectera automatiquement Next.js
   - Cliquez sur "Deploy"

5. **Configurer les variables d'environnement**
   - Dans les paramètres du projet Vercel
   - Allez dans "Environment Variables"
   - Ajoutez :
     ```
     NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=votre_cle
     STRIPE_SECRET_KEY=votre_cle
     RESEND_API_KEY=votre_cle
     BOOKING_EMAIL=votre_email
     RESEND_FROM_EMAIL=votre_email
     ```

6. **Redéployer**
   - Vercel redéploiera automatiquement avec les nouvelles variables

---

### Option 2 : Netlify

#### Étapes

1. **Créer un compte** sur https://netlify.com
2. **Connecter GitHub** et sélectionner votre repo
3. **Configurer le build** :
   - Build command: `npm run build`
   - Publish directory: `.next`
4. **Ajouter les variables d'environnement** (comme pour Vercel)

---

### Option 3 : Déploiement Manuel (VPS/Server)

Si vous avez votre propre serveur :

1. **Build le projet**
   ```bash
   npm run build
   ```

2. **Installer PM2** (gestionnaire de processus)
   ```bash
   npm install -g pm2
   ```

3. **Démarrer le serveur**
   ```bash
   pm2 start npm --name "travel-agency" -- start
   ```

---

## ⚙️ Configuration Requise

### Variables d'environnement à configurer

Dans votre plateforme de déploiement, ajoutez ces variables :

```bash
# Stripe (obligatoire pour le paiement)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...

# Resend (obligatoire pour les emails)
RESEND_API_KEY=re_...
BOOKING_EMAIL=votre-email@example.com
RESEND_FROM_EMAIL="Ka'n Déer <noreply@votre-domaine.com>"
```

### ⚠️ Important pour la Production

1. **Utilisez les clés de PRODUCTION Stripe** (pas les clés de test)
   - `pk_live_...` au lieu de `pk_test_...`
   - `sk_live_...` au lieu de `sk_test_...`

2. **Vérifiez votre domaine dans Resend**
   - Pour envoyer des emails depuis votre propre domaine
   - Ou utilisez un domaine vérifié

3. **Optimisez les images**
   - Assurez-vous que les images ne sont pas trop lourdes
   - Utilisez des formats modernes (WebP)

---

## 📝 Checklist avant déploiement

- [ ] Le projet build sans erreur (`npm run build`)
- [ ] Toutes les fonctionnalités fonctionnent localement
- [ ] Les variables d'environnement sont prêtes
- [ ] Les clés Stripe de production sont obtenues
- [ ] Le domaine Resend est vérifié (si nécessaire)
- [ ] Le code est poussé sur GitHub/GitLab

---

## 🔧 Dépannage

### Erreur de build

1. Vérifiez les logs de build dans Vercel/Netlify
2. Testez localement : `npm run build`
3. Vérifiez les erreurs TypeScript

### Variables d'environnement non chargées

1. Vérifiez que les noms sont exacts (sensible à la casse)
2. Redéployez après avoir ajouté les variables
3. Vérifiez les logs pour les erreurs

### Images ne s'affichent pas

1. Vérifiez que les images sont dans `public/`
2. Vérifiez les chemins (commencent par `/`)
3. Vérifiez la console du navigateur pour les erreurs 404

---

## 🎯 Déploiement Rapide avec Vercel

### Méthode la plus rapide (5 minutes)

1. **Installer Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Se connecter**
   ```bash
   vercel login
   ```

3. **Déployer**
   ```bash
   cd /Users/hamidhiba/Downloads/travel-agency-website
   vercel
   ```

4. **Suivre les instructions**
   - Vercel vous posera quelques questions
   - Répondez aux questions
   - Le site sera déployé en quelques secondes !

5. **Ajouter les variables d'environnement**
   ```bash
   vercel env add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
   vercel env add STRIPE_SECRET_KEY
   vercel env add RESEND_API_KEY
   vercel env add BOOKING_EMAIL
   vercel env add RESEND_FROM_EMAIL
   ```

6. **Redéployer**
   ```bash
   vercel --prod
   ```

---

## 🌐 Domaine Personnalisé

### Ajouter votre propre domaine

1. **Dans Vercel** :
   - Allez dans les paramètres du projet
   - Cliquez sur "Domains"
   - Ajoutez votre domaine
   - Suivez les instructions DNS

2. **Configuration DNS** :
   - Ajoutez un enregistrement CNAME pointant vers Vercel
   - Ou un enregistrement A selon les instructions

---

## 📊 Monitoring

Après le déploiement, vous pouvez :
- Voir les analytics dans Vercel
- Monitorer les erreurs
- Voir les performances
- Gérer les déploiements

---

**Votre site sera en ligne en quelques minutes ! 🚀**


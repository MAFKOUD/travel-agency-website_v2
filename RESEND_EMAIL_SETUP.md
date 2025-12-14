# Configuration Resend pour recevoir les emails de réservation

## 📧 Fonctionnalité

Quand un client remplit le formulaire de réservation, vous recevrez automatiquement un email avec toutes ses informations.

## 🚀 Configuration en 5 étapes

### Étape 1 : Créer un compte Resend

1. Allez sur https://resend.com
2. Cliquez sur "Sign Up" (c'est gratuit jusqu'à 3000 emails/mois)
3. Créez votre compte

### Étape 2 : Obtenir votre clé API

1. Connectez-vous à https://resend.com/dashboard
2. Allez dans "API Keys" dans le menu de gauche
3. Cliquez sur "Create API Key"
4. Donnez-lui un nom (ex: "Ka'n Déer Website")
5. Copiez la clé (elle commence par `re_...`)

### Étape 3 : Vérifier votre domaine (Optionnel mais recommandé)

Pour envoyer depuis votre propre domaine :

1. Allez dans "Domains" dans le menu
2. Cliquez sur "Add Domain"
3. Suivez les instructions pour ajouter les enregistrements DNS
4. Une fois vérifié, vous pourrez utiliser `noreply@votre-domaine.com`

**Note** : Pour tester rapidement, vous pouvez utiliser l'email fourni par Resend (ex: `onboarding@resend.dev`)

### Étape 4 : Configurer les variables d'environnement

Ouvrez le fichier `.env.local` et ajoutez :

```bash
# Clé API Resend
RESEND_API_KEY=re_votre_cle_api_ici

# Votre email où recevoir les notifications
BOOKING_EMAIL=votre-email@gmail.com

# Email d'expéditeur (utilisez votre domaine vérifié ou l'email Resend)
RESEND_FROM_EMAIL="Ka'n Déer <noreply@votre-domaine.com>"
# OU pour tester rapidement :
RESEND_FROM_EMAIL="Ka'n Déer <onboarding@resend.dev>"
```

### Étape 5 : Redémarrer le serveur

```bash
# Arrêtez le serveur (Ctrl+C)
npm run dev
```

## ✅ Test

1. Allez sur votre site
2. Remplissez le formulaire de réservation
3. Soumettez le formulaire
4. Vérifiez votre boîte email !

## 📋 Contenu de l'email

L'email contiendra :
- ✅ ID de la réservation
- ✅ Destination choisie
- ✅ Formule (Standard/Premium/Luxe)
- ✅ Nom complet du client
- ✅ Email du client
- ✅ Téléphone du client
- ✅ Nombre de voyageurs
- ✅ Date de départ
- ✅ Date de retour
- ✅ Message du client (si fourni)
- ✅ Montant total estimé

## 🔧 Dépannage

### L'email n'est pas envoyé

1. **Vérifiez la clé API** : Elle doit commencer par `re_`
2. **Vérifiez les logs** : Regardez la console du serveur pour les erreurs
3. **Vérifiez le domaine** : Si vous utilisez votre domaine, il doit être vérifié dans Resend
4. **Vérifiez les spams** : L'email peut être dans les spams

### Erreur "Domain not verified"

Si vous utilisez votre propre domaine, vous devez :
1. Vérifier le domaine dans Resend
2. Ou utiliser temporairement `onboarding@resend.dev`

### Erreur "Invalid API key"

1. Vérifiez que vous avez bien copié la clé complète
2. Vérifiez qu'il n'y a pas d'espaces avant/après
3. Régénérez une nouvelle clé si nécessaire

## 💡 Alternative : Utiliser Gmail avec Nodemailer

Si vous préférez utiliser Gmail au lieu de Resend, je peux vous aider à configurer Nodemailer. Dites-moi si vous voulez cette option !

## 📞 Support

- Documentation Resend : https://resend.com/docs
- Dashboard Resend : https://resend.com/dashboard

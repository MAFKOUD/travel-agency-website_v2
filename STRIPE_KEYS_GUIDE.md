# Guide pour obtenir vos clés Stripe correctement

## ⚠️ Erreur "invalid api key provided"

Si vous voyez cette erreur, c'est que votre clé Stripe n'est pas au bon format.

## Format correct des clés Stripe

### Clés de TEST (pour le développement)
- **Publishable key** : doit commencer par `pk_test_...`
- **Secret key** : doit commencer par `sk_test_...`

### Clés de PRODUCTION (pour le site en ligne)
- **Publishable key** : doit commencer par `pk_live_...`
- **Secret key** : doit commencer par `sk_live_...`

## Comment obtenir vos clés Stripe

### Étape 1 : Créer un compte Stripe
1. Allez sur https://stripe.com
2. Cliquez sur "Sign up" (S'inscrire)
3. Créez votre compte (c'est gratuit)

### Étape 2 : Accéder au Dashboard
1. Connectez-vous à https://dashboard.stripe.com
2. Vous serez en mode "Test" par défaut (bouton "Test mode" en haut à droite)

### Étape 3 : Obtenir les clés API
1. Dans le menu de gauche, cliquez sur **"Developers"**
2. Cliquez sur **"API keys"**
3. Vous verrez deux clés :

   **Publishable key** (clé publique) :
   - Commence par `pk_test_...`
   - Exemple : `pk_test_51Qabc123...`
   - C'est celle que vous mettez dans `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

   **Secret key** (clé secrète) :
   - Commence par `sk_test_...`
   - Exemple : `sk_test_51Qabc123...`
   - C'est celle que vous mettez dans `STRIPE_SECRET_KEY`
   - ⚠️ Cliquez sur "Reveal test key" pour la voir

### Étape 4 : Copier les clés
1. **Publishable key** : Cliquez sur le bouton "Copy" à côté
2. **Secret key** : Cliquez sur "Reveal test key" puis "Copy"

### Étape 5 : Mettre dans .env.local
Ouvrez le fichier `.env.local` et remplacez :

```bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_VOTRE_VRAIE_CLE_ICI
STRIPE_SECRET_KEY=sk_test_VOTRE_VRAIE_CLE_ICI
```

⚠️ **IMPORTANT** :
- Ne mettez PAS d'espaces avant ou après les clés
- Ne mettez PAS de guillemets autour des clés
- Copiez la clé COMPLÈTE (elle fait environ 100 caractères)
- Vérifiez que la clé commence bien par `sk_test_` ou `pk_test_`

## Exemple de format correct

```bash
# ✅ CORRECT
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51Qabc123def456ghi789jkl012mno345pqr678stu901vwx234yz
STRIPE_SECRET_KEY=sk_test_51Qabc123def456ghi789jkl012mno345pqr678stu901vwx234yz

# ❌ INCORRECT (commence par sk_est_)
STRIPE_SECRET_KEY=sk_est_...

# ❌ INCORRECT (avec guillemets)
STRIPE_SECRET_KEY="sk_test_..."

# ❌ INCORRECT (avec espaces)
STRIPE_SECRET_KEY= sk_test_...
```

## Après avoir modifié .env.local

1. **Arrêtez le serveur** (Ctrl+C dans le terminal)
2. **Redémarrez** : `npm run dev`
3. **Testez** à nouveau le paiement

## Vérification

Pour vérifier que vos clés sont correctes :
1. Ouvrez `.env.local`
2. Vérifiez que `STRIPE_SECRET_KEY` commence par `sk_test_` (ou `sk_live_`)
3. Vérifiez que `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` commence par `pk_test_` (ou `pk_live_`)

## Besoin d'aide ?

Si vous avez toujours l'erreur :
1. Vérifiez que vous avez bien copié la clé COMPLÈTE (pas juste le début)
2. Vérifiez qu'il n'y a pas d'espaces avant/après
3. Vérifiez que vous êtes bien en mode "Test" dans le dashboard Stripe
4. Redémarrez complètement le serveur

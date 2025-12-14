# Guide de dépannage - Erreur "Impossible de créer la session de paiement"

## Problème
Vous voyez l'erreur : "Impossible de créer la session de paiement"

## Solutions

### 1. Vérifier que les clés Stripe sont configurées

Le fichier `.env.local` doit exister à la racine du projet avec vos clés Stripe :

```bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_votre_cle_publique
STRIPE_SECRET_KEY=sk_test_votre_cle_secrete
```

### 2. Obtenir vos clés Stripe

1. Allez sur https://dashboard.stripe.com
2. Connectez-vous ou créez un compte
3. Allez dans "Developers" > "API keys"
4. Copiez la "Publishable key" (commence par `pk_test_`)
5. Copiez la "Secret key" (commence par `sk_test_`)
6. Collez-les dans le fichier `.env.local`

### 3. Redémarrer le serveur

Après avoir modifié `.env.local`, vous DEVEZ redémarrer le serveur :

```bash
# Arrêtez le serveur (Ctrl+C)
# Puis relancez :
npm run dev
```

### 4. Vérifier le format des clés

Les clés de test doivent commencer par :
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` : `pk_test_...`
- `STRIPE_SECRET_KEY` : `sk_test_...`

### 5. Vérifier la console du navigateur

Ouvrez la console du navigateur (F12) et regardez les erreurs. Vous devriez voir un message plus détaillé.

### 6. Vérifier les logs du serveur

Dans le terminal où tourne `npm run dev`, vous devriez voir des erreurs plus détaillées.

## Test rapide

Pour tester rapidement, vous pouvez utiliser ces clés de test Stripe (remplacez-les par les vôtres) :

```bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51Qexample...
STRIPE_SECRET_KEY=sk_test_51Qexample...
```

⚠️ **Important** : Les clés ci-dessus sont des exemples. Vous devez utiliser vos propres clés depuis votre dashboard Stripe.

## Si le problème persiste

1. Vérifiez que le fichier `.env.local` est bien à la racine du projet
2. Vérifiez qu'il n'y a pas d'espaces avant/après les clés
3. Vérifiez que vous n'avez pas oublié les guillemets (ils ne sont pas nécessaires)
4. Redémarrez complètement le serveur
5. Videz le cache du navigateur (Cmd+Shift+R sur Mac)

# Configuration Stripe pour le paiement

## Étapes pour configurer Stripe

1. **Créer un compte Stripe**
   - Allez sur https://stripe.com
   - Créez un compte gratuit

2. **Obtenir les clés API**
   - Connectez-vous au dashboard Stripe : https://dashboard.stripe.com
   - Allez dans "Developers" > "API keys"
   - Copiez votre "Publishable key" (commence par `pk_test_` pour les tests)
   - Copiez votre "Secret key" (commence par `sk_test_` pour les tests)

3. **Configurer les variables d'environnement**
   - Créez un fichier `.env.local` à la racine du projet
   - Ajoutez vos clés Stripe :
   ```
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_votre_cle_publique
   STRIPE_SECRET_KEY=sk_test_votre_cle_secrete
   ```

4. **Redémarrer le serveur**
   - Arrêtez le serveur (Ctrl+C)
   - Relancez avec `npm run dev`

## Test du paiement

Pour tester le paiement, utilisez les cartes de test Stripe :
- **Carte réussie** : 4242 4242 4242 4242
- **Carte refusée** : 4000 0000 0000 0002
- **Date d'expiration** : n'importe quelle date future (ex: 12/25)
- **CVC** : n'importe quel code à 3 chiffres (ex: 123)
- **Code postal** : n'importe quel code postal (ex: 75001)

## Fonctionnalités

- ✅ Ajout d'articles au panier depuis la boutique
- ✅ Bouton "Acheter maintenant" pour passer directement commande
- ✅ Page de checkout avec formulaire de paiement Stripe
- ✅ Paiement sécurisé avec carte bleue
- ✅ Page de confirmation après paiement réussi
- ✅ Sauvegarde des commandes dans localStorage

## Notes importantes

- En mode test, aucun vrai paiement n'est effectué
- Pour passer en production, utilisez les clés de production (commençant par `pk_live_` et `sk_live_`)
- Les commandes sont sauvegardées dans localStorage (pour la démo)
- En production, vous devriez sauvegarder les commandes dans une base de données

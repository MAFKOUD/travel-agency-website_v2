# 📸 Instructions pour ajouter les images des produits

## ⚠️ IMPORTANT : Les images doivent être ajoutées manuellement

Les images des produits ne sont pas encore dans le projet. Vous devez les ajouter vous-même.

## 📁 Emplacement des images

Créez ou vérifiez que ce dossier existe :
```
public/images/products/
```

## 🖼️ Images à ajouter

Ajoutez ces 5 images dans le dossier `public/images/products/` :

1. **tshirt-noir.jpg** - Image du T-shirt noir
2. **tshirt-blanc.jpg** - Image du T-shirt blanc  
3. **mug-noir.jpg** - Image du mug noir
4. **mug-blanc.jpg** - Image du mug blanc
5. **sac-dos.jpg** - Image du sac à dos

## 📝 Comment faire

### Option 1 : Depuis les images que vous avez partagées

1. **Ouvrez le dossier** : `/Users/hamidhiba/Downloads/travel-agency-website/public/images/products/`

2. **Pour les T-shirts** :
   - Prenez l'image avec les 3 t-shirts
   - Extrayez/coupez le t-shirt noir → sauvegardez comme `tshirt-noir.jpg`
   - Extrayez/coupez le t-shirt blanc → sauvegardez comme `tshirt-blanc.jpg`

3. **Pour les Mugs** :
   - Prenez l'image avec les 2 mugs
   - Extrayez le mug noir (celui coloré) → sauvegardez comme `mug-noir.jpg`
   - Extrayez le mug blanc (celui en dessin) → sauvegardez comme `mug-blanc.jpg`

4. **Pour le sac** :
   - Prenez l'image du sac drawstring bag
   - Sauvegardez comme `sac-dos.jpg`

### Option 2 : Utiliser des images temporaires

En attendant, vous pouvez copier l'image existante avec des noms différents :

```bash
cd /Users/hamidhiba/Downloads/travel-agency-website/public/images/products/
cp ../whatsapp-20image-202025-12-07-20at-2015.jpeg tshirt-noir.jpg
cp ../whatsapp-20image-202025-12-07-20at-2015.jpeg tshirt-blanc.jpg
cp ../whatsapp-20image-202025-12-07-20at-2015.jpeg mug-noir.jpg
cp ../whatsapp-20image-202025-12-07-20at-2015.jpeg mug-blanc.jpg
cp ../whatsapp-20image-202025-12-07-20at-2015.jpeg sac-dos.jpg
```

Cela permettra au moins de voir des images différentes (même si c'est la même pour l'instant).

## ✅ Vérification

Après avoir ajouté les images :

1. Vérifiez que les fichiers existent :
   ```bash
   ls -la public/images/products/
   ```

2. Rafraîchissez la page boutique dans votre navigateur

3. Les images devraient s'afficher

## 🔄 Si les images ne s'affichent toujours pas

1. Vérifiez la console du navigateur (F12) pour les erreurs 404
2. Vérifiez que les noms de fichiers sont exactement comme indiqué (sensible à la casse)
3. Vérifiez que les images ne sont pas trop lourdes (optimisez si > 1MB)

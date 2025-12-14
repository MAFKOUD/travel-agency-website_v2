import type { Product } from "./types"

// Données des produits de la boutique
export const products: Product[] = [
  {
    id: "1",
    name: "T-Shirt Ka'n Déer - Noir",
    description: "T-shirt premium avec logo Ka'n Déer et carte d'Afrique, disponible en noir. Design exclusif avec le continent africain et le texte 'BACK TO LEGACY'.",
    price: 29.99,
    image_url: "/images/products/WhatsApp Image 2025-12-07 at 15.48.51.jpeg",
    category: "clothing",
  },
  {
    id: "2",
    name: "Objet Décoratif Ka’n Déer – Back to Legacy",
    description: "Décoration inspirée de l’héritage africain, associant masque traditionnel et perles artisanales. Un design authentique qui incarne l’identité, la culture et le retour aux racines.",
    price: 29.99,
    image_url: "/images/products/WhatsApp Image 2025-12-07 at 15.48.52.jpeg",
    category: "clothing",
  },
  {
    id: "3",
    name: "Mug Ka'n Déer - Noir",
    description: "Mug céramique premium avec logo Ka'n Déer, finition mate noire. Bandes colorées vert, orange et crème. Design avec le continent africain et 'BACK TO LEGACY'.",
    price: 15.99,
    image_url: "/images/products/mug-blanc.jpeg",
    category: "accessories",
  },
 
  {
    id: "5",
    name: "Sac à Dos Ka'n Déer",
    description: "Sac à dos avec cordon, logo Ka'n Déer brodé, design élégant noir et or. Bandes horizontales orange et vert. Design exclusif avec le continent africain.",
    price: 24.99,
    image_url: "/images/products/sac-dos.jpg",
    category: "accessories",
  },
]

// Fonction pour obtenir tous les produits
export function getAllProducts(): Product[] {
  return products.sort((a, b) => a.category.localeCompare(b.category))
}

// Fonction pour obtenir un produit par ID
export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}


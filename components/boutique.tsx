"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, ShoppingBag } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"
import type { Product } from "@/lib/types"
import { toast } from "@/hooks/use-toast"
import { getAllProducts } from "@/lib/products-data"

export function Boutique() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { addToCart, isLoading: cartLoading } = useCart()

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      // Charger les produits depuis les données locales
      const productsData = getAllProducts()
      setProducts(productsData)
    } catch (error) {
      console.error("[v0] Load products error:", error)
      toast({
        title: "Erreur",
        description: "Impossible de charger les produits",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddToCart = async (productId: string, productName: string) => {
    await addToCart(productId)
    toast({
      title: "Ajouté au panier",
      description: `${productName} a été ajouté à votre panier`,
    })
  }

  if (isLoading) {
    return (
      <section id="boutique" className="py-24 bg-secondary/30">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-muted-foreground">Chargement des produits...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="boutique" className="py-24 bg-secondary/30">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Notre <span className="text-primary">Boutique</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Emportez un morceau de votre voyage avec nos souvenirs exclusifs Ka'n Déer
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 border-border/50"
            >
              <div className="relative h-80 bg-secondary/50 flex items-center justify-center p-8 overflow-hidden">
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      // Si l'image ne charge pas, utiliser l'image par défaut ou un placeholder
                      const target = e.target as HTMLImageElement
                      // Essayer d'abord l'image WhatsApp existante, sinon placeholder
                      if (!target.dataset.fallback) {
                        target.dataset.fallback = "true"
                        target.src = "/images/whatsapp-20image-202025-12-07-20at-2015.jpeg"
                      } else {
                        target.src = "/placeholder.svg"
                      }
                    }}
                  />
                ) : (
                  <div className="text-muted-foreground text-center">
                    <p>Image non disponible</p>
                  </div>
                )}
                <span className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                  {product.category}
                </span>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">{product.name}</CardTitle>
                <CardDescription className="text-base">{product.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-primary">{product.price.toFixed(2)} €</p>
              </CardContent>
              <CardFooter className="flex flex-col gap-2">
                <Button
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => handleAddToCart(product.id, product.name)}
                  disabled={cartLoading}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Ajouter au Panier
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    handleAddToCart(product.id, product.name)
                    setTimeout(() => {
                      window.location.href = "/checkout"
                    }, 500)
                  }}
                  disabled={cartLoading}
                >
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Acheter maintenant
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { Product } from "@/lib/types"
import { getProductById } from "@/lib/products-data"

interface CartItem {
  id: string
  product_id: string
  quantity: number
  product: Product
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (productId: string) => Promise<void>
  removeFromCart: (cartItemId: string) => Promise<void>
  updateQuantity: (cartItemId: string, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  cartCount: number
  isLoading: boolean
  refreshCart: () => Promise<void>
}

const CART_STORAGE_KEY = "kan_deer_cart"

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const refreshCart = async () => {
    try {
      if (typeof window === "undefined") return

      const storedCart = localStorage.getItem(CART_STORAGE_KEY)
      if (storedCart) {
        const cartData: CartItem[] = JSON.parse(storedCart)
        // Vérifier que tous les produits existent encore
        const validCart = cartData.filter((item) => {
          const product = getProductById(item.product_id)
          if (product) {
            // Mettre à jour les données du produit au cas où elles auraient changé
            item.product = product
            return true
          }
          return false
        })
        setCart(validCart)
        // Sauvegarder le panier nettoyé si des produits ont été supprimés
        if (validCart.length !== cartData.length) {
          localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(validCart))
        }
      }
    } catch (error) {
      console.error("[v0] Load cart error:", error)
    }
  }

  // Charger le panier depuis localStorage au démarrage
  useEffect(() => {
    refreshCart()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const saveCart = (newCart: CartItem[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(newCart))
    setCart(newCart)
  }

  const addToCart = async (productId: string) => {
    setIsLoading(true)

    try {
      const product = getProductById(productId)
      if (!product) {
        throw new Error("Produit introuvable")
      }

      const currentCart = [...cart]
      const existingItemIndex = currentCart.findIndex((item) => item.product_id === productId)

      if (existingItemIndex >= 0) {
        // Augmenter la quantité
        currentCart[existingItemIndex].quantity += 1
      } else {
        // Ajouter un nouvel article
        const newItem: CartItem = {
          id: `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          product_id: productId,
          quantity: 1,
          product,
        }
        currentCart.push(newItem)
      }

      saveCart(currentCart)
    } catch (error) {
      console.error("[v0] Add to cart error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const removeFromCart = async (cartItemId: string) => {
    setIsLoading(true)
    try {
      const newCart = cart.filter((item) => item.id !== cartItemId)
      saveCart(newCart)
    } catch (error) {
      console.error("[v0] Remove from cart error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const updateQuantity = async (cartItemId: string, quantity: number) => {
    if (quantity < 1) return

    setIsLoading(true)
    try {
      const newCart = cart.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
      saveCart(newCart)
    } catch (error) {
      console.error("[v0] Update quantity error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const clearCart = async () => {
    setIsLoading(true)
    try {
      if (typeof window !== "undefined") {
        localStorage.removeItem(CART_STORAGE_KEY)
      }
      setCart([])
    } catch (error) {
      console.error("[v0] Clear cart error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        isLoading,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}

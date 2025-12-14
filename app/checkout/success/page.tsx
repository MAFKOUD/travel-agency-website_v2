"use client"

import { useEffect, useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CheckCircle2, Package, Home } from "lucide-react"
import Link from "next/link"

interface Order {
  id: string
  items: any[]
  total: number
  customer: {
    name: string
    email: string
  }
  status: string
  createdAt: string
}

function CheckoutSuccessContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)
  const paymentIntentId = searchParams.get("payment_intent")

  useEffect(() => {
    if (paymentIntentId) {
      // Récupérer la commande depuis localStorage
      const orders = JSON.parse(localStorage.getItem("kan_deer_orders") || "[]")
      const foundOrder = orders.find((o: Order) => o.id === paymentIntentId)
      if (foundOrder) {
        setOrder(foundOrder)
      }
    }
  }, [paymentIntentId])

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <Card className="max-w-md w-full mx-4">
            <CardHeader>
              <CardTitle>Chargement...</CardTitle>
            </CardHeader>
          </Card>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 container mx-auto max-w-2xl px-4 py-12">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <CardTitle className="text-3xl">Paiement réussi !</CardTitle>
            <CardDescription className="text-lg">
              Merci pour votre commande, {order.customer.name} !
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg bg-secondary/50 p-6 text-left">
              <div className="flex items-center gap-2 mb-4">
                <Package className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Détails de la commande</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Numéro de commande</span>
                  <span className="font-mono">{order.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email</span>
                  <span>{order.customer.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total</span>
                  <span className="font-bold text-lg">{order.total.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span>{new Date(order.createdAt).toLocaleDateString("fr-FR")}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Un email de confirmation a été envoyé à {order.customer.email}
              </p>
              <p className="text-sm text-muted-foreground">
                Vous recevrez un email avec les détails de livraison sous peu.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button asChild className="flex-1">
                <Link href="/">
                  <Home className="mr-2 h-4 w-4" />
                  Retour à l'accueil
                </Link>
              </Button>
              <Button variant="outline" asChild className="flex-1">
                <Link href="/#boutique">Continuer mes achats</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex flex-col">
          <Header />
          <div className="flex-1 flex items-center justify-center">
            <Card className="max-w-md w-full mx-4">
              <CardHeader>
                <CardTitle>Chargement...</CardTitle>
              </CardHeader>
            </Card>
          </div>
          <Footer />
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  )
}


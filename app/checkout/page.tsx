"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { loadStripe } from "@stripe/stripe-js"
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCart } from "@/lib/cart-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useToast } from "@/hooks/use-toast"
import { Loader2, ArrowLeft } from "lucide-react"
import Link from "next/link"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "")

function CheckoutForm({ clientSecret }: { clientSecret: string }) {
  const stripe = useStripe()
  const elements = useElements()
  const router = useRouter()
  const { cart, clearCart } = useCart()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: "FR",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setIsLoading(true)

    try {
      // Confirmer le paiement
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/checkout/success`,
          payment_method_data: {
            billing_details: {
              name: customerInfo.name,
              email: customerInfo.email,
              address: {
                line1: customerInfo.address,
                city: customerInfo.city,
                postal_code: customerInfo.postalCode,
                country: customerInfo.country,
              },
            },
          },
        },
        redirect: "if_required",
      })

      if (error) {
        toast({
          title: "Erreur de paiement",
          description: error.message,
          variant: "destructive",
        })
        setIsLoading(false)
      } else if (paymentIntent && paymentIntent.status === "succeeded") {
        // Sauvegarder la commande
        const order = {
          id: paymentIntent.id,
          items: cart,
          total: cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
          customer: customerInfo,
          status: "paid",
          createdAt: new Date().toISOString(),
        }

        // Sauvegarder dans localStorage
        const orders = JSON.parse(localStorage.getItem("kan_deer_orders") || "[]")
        orders.push(order)
        localStorage.setItem("kan_deer_orders", JSON.stringify(orders))

        // Vider le panier
        await clearCart()

        // Rediriger vers la page de succès
        router.push(`/checkout/success?payment_intent=${paymentIntent.id}`)
      }
    } catch (error: any) {
      console.error("Erreur lors du paiement:", error)
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors du paiement",
        variant: "destructive",
      })
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Informations client */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Informations de livraison</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Nom complet *</Label>
            <Input
              id="name"
              required
              value={customerInfo.name}
              onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              required
              value={customerInfo.email}
              onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="address">Adresse *</Label>
            <Input
              id="address"
              required
              value={customerInfo.address}
              onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">Ville *</Label>
            <Input
              id="city"
              required
              value={customerInfo.city}
              onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="postalCode">Code postal *</Label>
            <Input
              id="postalCode"
              required
              value={customerInfo.postalCode}
              onChange={(e) => setCustomerInfo({ ...customerInfo, postalCode: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Formulaire de paiement Stripe */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Informations de paiement</h3>
        <PaymentElement />
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={isLoading || !stripe}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Traitement du paiement...
          </>
        ) : (
          "Payer maintenant"
        )}
      </Button>
    </form>
  )
}

export default function CheckoutPage() {
  const { cart } = useCart()
  const { toast } = useToast()
  const [clientSecret, setClientSecret] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  useEffect(() => {
    if (cart.length === 0) {
      router.push("/cart")
      return
    }

    // Créer le PaymentIntent
    fetch("/api/create-payment-intent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        items: cart,
        total,
      }),
    })
      .then(async (res) => {
        const data = await res.json()
        if (!res.ok || data.error) {
          throw new Error(data.error || "Erreur lors de la création de la session de paiement")
        }
        if (!data.clientSecret) {
          throw new Error("Client secret manquant dans la réponse")
        }
        setClientSecret(data.clientSecret)
      })
      .catch((error) => {
        console.error("Erreur:", error)
        const errorMessage =
          error.message || "Impossible de créer la session de paiement. Vérifiez votre configuration Stripe."
        toast({
          title: "Erreur",
          description: errorMessage,
          variant: "destructive",
        })
        router.push("/cart")
      })
      .finally(() => setIsLoading(false))
  }, [cart, total, router])

  if (cart.length === 0 || isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
        <Footer />
      </div>
    )
  }

  const options = {
    clientSecret,
    appearance: {
      theme: "stripe" as const,
    },
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 container mx-auto max-w-4xl px-4 py-12">
        <Link href="/cart" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour au panier
        </Link>

        <h1 className="text-4xl font-bold mb-8">Finaliser votre commande</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Paiement</CardTitle>
                <CardDescription>Remplissez vos informations pour finaliser la commande</CardDescription>
              </CardHeader>
              <CardContent>
                {clientSecret && (
                  <Elements stripe={stripePromise} options={options}>
                    <CheckoutForm clientSecret={clientSecret} />
                  </Elements>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Résumé de la commande</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.product.name} x{item.quantity}
                      </span>
                      <span>{(item.product.price * item.quantity).toFixed(2)} €</span>
                    </div>
                  ))}
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary">{total.toFixed(2)} €</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}


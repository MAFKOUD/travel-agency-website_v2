"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent } from "@/components/ui/card"
import type { Destination } from "@/lib/types"
import { toast } from "@/hooks/use-toast"

interface BookingFormProps {
  destination: Destination
}

export default function BookingForm({ destination }: BookingFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [packageType, setPackageType] = useState<"standard" | "premium" | "luxury">("standard")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    const formData = new FormData(e.currentTarget)

    const booking = {
      id: `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      destination: destination.name,
      full_name: formData.get("full_name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      travelers: Number.parseInt(formData.get("travelers") as string),
      departure_date: formData.get("departure_date") as string,
      return_date: formData.get("return_date") as string,
      package_type: packageType,
      message: formData.get("message") as string,
      created_at: new Date().toISOString(),
    }

    try {
      // Sauvegarder dans localStorage
      const BOOKINGS_STORAGE_KEY = "kan_deer_bookings"
      const existingBookings = typeof window !== "undefined" ? localStorage.getItem(BOOKINGS_STORAGE_KEY) : null
      const bookings = existingBookings ? JSON.parse(existingBookings) : []
      bookings.push(booking)
      
      if (typeof window !== "undefined") {
        localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings))
      }

      // Envoyer l'email de notification
      const emailData = {
        ...booking,
        destination_prices: destination.prices,
      }

      const emailResponse = await fetch("/api/send-booking-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailData),
      })

      if (!emailResponse.ok) {
        console.warn("L'email n'a pas pu être envoyé, mais la réservation est enregistrée")
      }

      toast({
        title: "Réservation confirmée !",
        description: "Nous vous contacterons sous peu pour finaliser votre voyage.",
      })

      router.push("/")
    } catch (error) {
      console.error("[v0] Booking error:", error)
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Package Selection */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Choisissez votre formule</Label>
        <RadioGroup value={packageType} onValueChange={(value: any) => setPackageType(value)}>
          <Card className={packageType === "standard" ? "border-primary" : ""}>
            <CardContent className="flex items-start gap-3 p-4">
              <RadioGroupItem value="standard" id="standard" className="mt-1" />
              <div className="flex-1">
                <Label htmlFor="standard" className="cursor-pointer font-semibold">
                  Formule Standard
                </Label>
                <p className="text-sm text-muted-foreground">À partir de {destination.prices.standard}€ par personne</p>
              </div>
            </CardContent>
          </Card>

          <Card className={packageType === "premium" ? "border-primary" : ""}>
            <CardContent className="flex items-start gap-3 p-4">
              <RadioGroupItem value="premium" id="premium" className="mt-1" />
              <div className="flex-1">
                <Label htmlFor="premium" className="cursor-pointer font-semibold">
                  Formule Premium
                </Label>
                <p className="text-sm text-muted-foreground">À partir de {destination.prices.premium}€ par personne</p>
              </div>
            </CardContent>
          </Card>

          <Card className={packageType === "luxury" ? "border-primary" : ""}>
            <CardContent className="flex items-start gap-3 p-4">
              <RadioGroupItem value="luxury" id="luxury" className="mt-1" />
              <div className="flex-1">
                <Label htmlFor="luxury" className="cursor-pointer font-semibold">
                  Formule Luxe
                </Label>
                <p className="text-sm text-muted-foreground">À partir de {destination.prices.luxury}€ par personne</p>
              </div>
            </CardContent>
          </Card>
        </RadioGroup>
      </div>

      {/* Personal Information */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="full_name">Nom complet *</Label>
          <Input id="full_name" name="full_name" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" name="email" type="email" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Téléphone *</Label>
          <Input id="phone" name="phone" type="tel" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="travelers">Nombre de voyageurs *</Label>
          <Input id="travelers" name="travelers" type="number" min="1" defaultValue="1" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="departure_date">Date de départ *</Label>
          <Input id="departure_date" name="departure_date" type="date" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="return_date">Date de retour *</Label>
          <Input id="return_date" name="return_date" type="date" required />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message ou demandes spéciales</Label>
        <Textarea id="message" name="message" rows={4} />
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
        {isLoading ? "Envoi en cours..." : "Confirmer la réservation"}
      </Button>
    </form>
  )
}

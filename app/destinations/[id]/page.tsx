import { notFound } from "next/navigation"
import { destinations } from "@/lib/destinations-data"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Sun, Check } from "lucide-react"
import Link from "next/link"

export function generateStaticParams() {
  return destinations.map((destination) => ({
    id: destination.id,
  }))
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const destination = destinations.find((d) => d.id === id)

  if (!destination) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full">
        <Image
          src={destination.image || "/placeholder.svg"}
          alt={destination.name}
          fill
          className="object-cover brightness-75"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="container mx-auto max-w-7xl">
            <Badge className="mb-4 bg-primary/90 text-primary-foreground">{destination.country}</Badge>
            <h1 className="mb-4 text-4xl font-bold md:text-6xl">{destination.name}</h1>
            <p className="max-w-2xl text-lg text-gray-200">{destination.shortDescription}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Description */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className="mb-4 text-2xl font-bold">À propos de ce voyage</h2>
                <p className="leading-relaxed text-muted-foreground">{destination.fullDescription}</p>
              </CardContent>
            </Card>

            {/* Highlights */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className="mb-4 text-2xl font-bold">Points forts</h2>
                <ul className="space-y-3">
                  {destination.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Includes */}
            <Card>
              <CardContent className="p-6">
                <h2 className="mb-4 text-2xl font-bold">Ce qui est inclus</h2>
                <ul className="space-y-3">
                  {destination.includes.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            {/* Trip Info */}
            <Card className="mb-6 sticky top-4">
              <CardContent className="p-6">
                <div className="mb-6 space-y-4">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>{destination.duration}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Sun className="h-5 w-5 text-primary" />
                    <span>Meilleure période : {destination.bestSeason}</span>
                  </div>
                </div>

                <div className="mb-6 border-t pt-6">
                  <h3 className="mb-4 text-lg font-semibold">Tarifs à partir de</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Standard</span>
                      <span className="font-semibold">{destination.prices.standard}€</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Premium</span>
                      <span className="font-semibold">{destination.prices.premium}€</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Luxe</span>
                      <span className="font-semibold">{destination.prices.luxury}€</span>
                    </div>
                  </div>
                </div>

                <Link href={`/booking/${destination.id}`}>
                  <Button className="w-full" size="lg">
                    <Calendar className="mr-2 h-5 w-5" />
                    Réserver maintenant
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

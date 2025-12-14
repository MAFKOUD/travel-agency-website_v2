import { notFound } from "next/navigation"
import { destinations } from "@/lib/destinations-data"
import BookingForm from "@/components/booking-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function generateStaticParams() {
  return destinations.map((destination) => ({
    id: destination.id,
  }))
}

export default async function BookingPage({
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
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Réserver votre voyage</CardTitle>
          <CardDescription className="text-lg">Destination : {destination.name}</CardDescription>
        </CardHeader>
        <CardContent>
          <BookingForm destination={destination} />
        </CardContent>
      </Card>
    </div>
  )
}

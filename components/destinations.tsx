import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Palmtree, Mountain, Waves, Users, Castle } from "lucide-react"
import Link from "next/link"

const destinations = [
  {
    id: "guinee",
    name: "Guinée",
    description:
      "Découvrez les montagnes du Fouta Djalon, les chutes de la Soumba et la richesse culturelle de Conakry.",
    icon: Mountain,
    image: "/guin-e-conakry-beach-palm-trees.jpg",
    highlights: ["Fouta Djalon", "Îles de Loos", "Conakry"],
  },
  {
    id: "senegal",
    name: "Sénégal",
    description: "De Dakar dynamique à l'île de Gorée historique, explorez la porte de l'Afrique de l'Ouest.",
    icon: Castle,
    image: "/senegal-dakar-pink-lake.jpg",
    highlights: ["Île de Gorée", "Lac Rose", "Saint-Louis"],
  },
  {
    id: "cap-vert",
    name: "Cap-Vert",
    description: "Îles paradisiaques aux plages de sable blanc, musique créole et hospitalité légendaire.",
    icon: Waves,
    image: "/cape-verde-beach-volcanic-mountains.jpg",
    highlights: ["Sal", "Boa Vista", "Santiago"],
  },
  {
    id: "cameroun",
    name: "Cameroun",
    description: "L'Afrique en miniature : du Mont Cameroun aux plages de Kribi, une diversité exceptionnelle.",
    icon: Palmtree,
    image: "/cameroon-mount-cameroon-rainforest.jpg",
    highlights: ["Mont Cameroun", "Kribi", "Yaoundé"],
  },
  {
    id: "benin",
    name: "Bénin",
    description: "Berceau du vaudou, royaumes d'Abomey et villages lacustres de Ganvié.",
    icon: Users,
    image: "/benin-ganvie-stilt-village-voodoo.jpg",
    highlights: ["Ganvié", "Ouidah", "Abomey"],
  },
]

export function Destinations() {
  return (
    <section id="destinations" className="py-24 bg-secondary/30">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Nos <span className="text-primary">Destinations</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Chaque destination est une porte ouverte vers votre héritage, votre culture et votre histoire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => {
            const Icon = destination.icon
            return (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground p-2 rounded-full">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    {destination.name}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">{destination.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {destination.highlights.map((highlight, i) => (
                      <span key={i} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href={`/destinations/${destination.id}`}>En Savoir Plus</Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

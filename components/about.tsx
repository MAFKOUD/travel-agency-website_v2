import { Card, CardContent } from "@/components/ui/card"
import { Heart, Globe, Shield, Award } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Authenticité",
    description: "Des expériences authentiques qui vous reconnectent à vos racines africaines.",
  },
  {
    icon: Globe,
    title: "Découverte",
    description: "Explorez la richesse culturelle et naturelle du continent africain.",
  },
  {
    icon: Shield,
    title: "Sécurité",
    description: "Voyages organisés avec soin pour votre tranquillité d'esprit.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Un service de qualité pour des souvenirs inoubliables.",
  },
]

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Back to <span className="text-primary">Legacy</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Ka'n Déer signifie "retour à la maison" en langue africaine. Notre mission est de vous reconnecter avec
              l'Afrique, ses traditions ancestrales, sa beauté naturelle et sa chaleur humaine.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Que vous soyez à la recherche de vos racines, d'aventures culturelles ou simplement d'évasion, nous créons
              des voyages sur mesure qui laissent une empreinte durable dans votre cœur.
            </p>
          </div>
          <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
            <img src="/african-family-reunion-celebration-traditional-clo.jpg" alt="African heritage" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 border-border/50">
                <CardContent className="pt-8 pb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

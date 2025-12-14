import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/african-savanna-sunset-baobab-trees.jpg" alt="African landscape" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background/95" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 mx-auto max-w-7xl text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 text-balance">
          Retournez à Vos <span className="text-primary">Racines</span>
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto text-pretty leading-relaxed">
          Explorez l'Afrique authentique avec Ka'n Déer. Des voyages inoubliables vers la Guinée, le Sénégal, le
          Cap-Vert, le Cameroun et le Bénin.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-lg">
            <Link href="#destinations">Découvrir les Destinations</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="text-lg border-white text-white hover:bg-white/10 bg-transparent"
          >
            <Link href="#boutique">Visiter la Boutique</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

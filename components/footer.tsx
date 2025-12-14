import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container px-4 mx-auto max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <Image src="/logo.png" alt="Ka'n Déer Logo" width={140} height={50} className="h-10 w-auto mb-4" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              Reconnectez-vous avec l'Afrique. Des voyages authentiques vers vos racines.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Destinations</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Guinée
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Sénégal
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Cap-Vert
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Cameroun
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Bénin
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Liens Rapides</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#about" className="hover:text-primary transition-colors">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="#boutique" className="hover:text-primary transition-colors">
                  Boutique
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Conditions
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Confidentialité
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Suivez-Nous</h3>
            <div className="flex gap-4 mb-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              Inscrivez-vous à notre newsletter pour recevoir nos offres exclusives.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Ka'n Déer - Back to Legacy. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Destinations } from "@/components/destinations"
import { About } from "@/components/about"
import { Boutique } from "@/components/boutique"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { InlineEditor } from "@/components/inline-editor"

export default function Home() {
  return (
    <main className="min-h-screen">
      <InlineEditor>
        <Header />
        <Hero />
        <Destinations />
        <About />
        <Boutique />
        <Contact />
        <Footer />
      </InlineEditor>
    </main>
  )
}

// Système de gestion de contenu (CMS) pour l'éditeur visuel

export interface CMSBlock {
  id: string
  type: "hero" | "section" | "button" | "text" | "image" | "card" | "grid"
  content: Record<string, any>
  style?: Record<string, any>
}

export interface CMSPage {
  id: string
  name: string
  slug: string
  blocks: CMSBlock[]
}

export interface CMSData {
  pages: CMSPage[]
  global: {
    siteName: string
    logo?: string
    footerText?: string
  }
}

// Données par défaut
const defaultCMSData: CMSData = {
  pages: [
    {
      id: "home",
      name: "Page d'accueil",
      slug: "/",
      blocks: [
        {
          id: "hero-1",
          type: "hero",
          content: {
            title: "Bienvenue chez Ka'n Déer",
            subtitle: "Découvrez l'Afrique authentique",
            description: "Voyages vers la Guinée, le Sénégal, le Cap-Vert, le Cameroun et le Bénin",
            buttonText: "Découvrir nos destinations",
            buttonLink: "/#destinations",
            image: "/placeholder.jpg",
          },
        },
        {
          id: "section-1",
          type: "section",
          content: {
            title: "Nos Destinations",
            description: "Explorez des destinations uniques en Afrique",
          },
        },
      ],
    },
  ],
  global: {
    siteName: "Ka'n Déer - Back to Legacy",
    footerText: "© 2024 Ka'n Déer. Tous droits réservés.",
  },
}

// Fonctions pour gérer le CMS
export function getCMSData(): CMSData {
  if (typeof window === "undefined") return defaultCMSData

  const stored = localStorage.getItem("kan_deer_cms")
  if (!stored) {
    localStorage.setItem("kan_deer_cms", JSON.stringify(defaultCMSData))
    return defaultCMSData
  }

  try {
    return JSON.parse(stored)
  } catch {
    return defaultCMSData
  }
}

export function saveCMSData(data: CMSData): void {
  if (typeof window === "undefined") return
  localStorage.setItem("kan_deer_cms", JSON.stringify(data))
}

export function getPageBySlug(slug: string): CMSPage | undefined {
  const data = getCMSData()
  return data.pages.find((p) => p.slug === slug)
}

export function updatePage(slug: string, page: CMSPage): void {
  const data = getCMSData()
  const index = data.pages.findIndex((p) => p.slug === slug)
  if (index >= 0) {
    data.pages[index] = page
  } else {
    data.pages.push(page)
  }
  saveCMSData(data)
}

export function addBlockToPage(slug: string, block: CMSBlock): void {
  const data = getCMSData()
  const page = data.pages.find((p) => p.slug === slug)
  if (page) {
    page.blocks.push(block)
    saveCMSData(data)
  }
}

export function updateBlockInPage(slug: string, blockId: string, block: Partial<CMSBlock>): void {
  const data = getCMSData()
  const page = data.pages.find((p) => p.slug === slug)
  if (page) {
    const blockIndex = page.blocks.findIndex((b) => b.id === blockId)
    if (blockIndex >= 0) {
      page.blocks[blockIndex] = { ...page.blocks[blockIndex], ...block }
      saveCMSData(data)
    }
  }
}

export function deleteBlockFromPage(slug: string, blockId: string): void {
  const data = getCMSData()
  const page = data.pages.find((p) => p.slug === slug)
  if (page) {
    page.blocks = page.blocks.filter((b) => b.id !== blockId)
    saveCMSData(data)
  }
}

export function reorderBlocks(slug: string, blockIds: string[]): void {
  const data = getCMSData()
  const page = data.pages.find((p) => p.slug === slug)
  if (page) {
    const blocksMap = new Map(page.blocks.map((b) => [b.id, b]))
    page.blocks = blockIds.map((id) => blocksMap.get(id)!).filter(Boolean)
    saveCMSData(data)
  }
}


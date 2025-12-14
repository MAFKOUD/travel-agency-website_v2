"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  getCMSData,
  saveCMSData,
  type CMSData,
  type CMSPage,
  type CMSBlock,
  updatePage,
  deleteBlockFromPage,
  reorderBlocks,
} from "@/lib/cms-data"
import { Plus, Trash2, GripVertical, Save, Eye, Home } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import Link from "next/link"

export default function AdminPage() {
  const router = useRouter()
  const [cmsData, setCmsData] = useState<CMSData | null>(null)
  const [selectedPage, setSelectedPage] = useState<CMSPage | null>(null)
  const [selectedBlock, setSelectedBlock] = useState<CMSBlock | null>(null)
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    const data = getCMSData()
    setCmsData(data)
    setSelectedPage(data.pages[0] || null)
  }, [])

  const handleSave = () => {
    if (cmsData) {
      saveCMSData(cmsData)
      toast({
        title: "Sauvegardé !",
        description: "Vos modifications ont été enregistrées",
      })
    }
  }

  const handleAddBlock = () => {
    if (!selectedPage) return

    const newBlock: CMSBlock = {
      id: `block-${Date.now()}`,
      type: "text",
      content: {
        text: "Nouveau bloc",
      },
    }

    const updatedPage = {
      ...selectedPage,
      blocks: [...selectedPage.blocks, newBlock],
    }

    const updatedData = {
      ...cmsData!,
      pages: cmsData!.pages.map((p) => (p.id === selectedPage.id ? updatedPage : p)),
    }

    setCmsData(updatedData)
    setSelectedPage(updatedPage)
    setSelectedBlock(newBlock)
    setIsEditing(true)
  }

  const handleDeleteBlock = (blockId: string) => {
    if (!selectedPage) return

    const updatedPage = {
      ...selectedPage,
      blocks: selectedPage.blocks.filter((b) => b.id !== blockId),
    }

    const updatedData = {
      ...cmsData!,
      pages: cmsData!.pages.map((p) => (p.id === selectedPage.id ? updatedPage : p)),
    }

    setCmsData(updatedData)
    setSelectedPage(updatedPage)
    if (selectedBlock?.id === blockId) {
      setSelectedBlock(null)
      setIsEditing(false)
    }
  }

  const handleUpdateBlock = (blockId: string, updates: Partial<CMSBlock>) => {
    if (!selectedPage) return

    const updatedPage = {
      ...selectedPage,
      blocks: selectedPage.blocks.map((b) => (b.id === blockId ? { ...b, ...updates } : b)),
    }

    const updatedData = {
      ...cmsData!,
      pages: cmsData!.pages.map((p) => (p.id === selectedPage.id ? updatedPage : p)),
    }

    setCmsData(updatedData)
    setSelectedPage(updatedPage)
    if (selectedBlock?.id === blockId) {
      setSelectedBlock({ ...selectedBlock, ...updates })
    }
  }

  if (!cmsData || !selectedPage) {
    return <div className="p-8">Chargement...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Admin */}
      <div className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold">Éditeur de Contenu</h1>
            <Button variant="outline" size="sm" asChild>
              <Link href="/">
                <Eye className="mr-2 h-4 w-4" />
                Voir le site
              </Link>
            </Button>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleSave} size="sm">
              <Save className="mr-2 h-4 w-4" />
              Sauvegarder
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Sidebar - Liste des pages et blocs */}
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Pages</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {cmsData.pages.map((page) => (
                  <Button
                    key={page.id}
                    variant={selectedPage.id === page.id ? "default" : "outline"}
                    className="w-full justify-start"
                    onClick={() => {
                      setSelectedPage(page)
                      setSelectedBlock(null)
                      setIsEditing(false)
                    }}
                  >
                    {page.name}
                  </Button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Blocs de la page</CardTitle>
                <CardDescription>{selectedPage.blocks.length} bloc(s)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {selectedPage.blocks.map((block) => (
                  <div
                    key={block.id}
                    className="flex items-center gap-2 p-2 rounded border hover:bg-accent cursor-pointer"
                    onClick={() => {
                      setSelectedBlock(block)
                      setIsEditing(true)
                    }}
                  >
                    <GripVertical className="h-4 w-4 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{block.type}</p>
                      <p className="text-xs text-muted-foreground">
                        {block.content.title || block.content.text || block.id}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteBlock(block.id)
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
                <Button variant="outline" className="w-full" onClick={handleAddBlock}>
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter un bloc
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Zone d'édition */}
          <div className="lg:col-span-2">
            {isEditing && selectedBlock ? (
              <BlockEditor
                block={selectedBlock}
                onUpdate={(updates) => handleUpdateBlock(selectedBlock.id, updates)}
                onClose={() => {
                  setIsEditing(false)
                  setSelectedBlock(null)
                }}
              />
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>Prévisualisation</CardTitle>
                  <CardDescription>Sélectionnez un bloc pour l'éditer</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedPage.blocks.map((block) => (
                      <div
                        key={block.id}
                        className="p-4 border rounded cursor-pointer hover:bg-accent"
                        onClick={() => {
                          setSelectedBlock(block)
                          setIsEditing(true)
                        }}
                      >
                        <BlockPreview block={block} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function BlockEditor({
  block,
  onUpdate,
  onClose,
}: {
  block: CMSBlock
  onUpdate: (updates: Partial<CMSBlock>) => void
  onClose: () => void
}) {
  const [type, setType] = useState(block.type)
  const [content, setContent] = useState(block.content)

  const handleSave = () => {
    onUpdate({ type, content })
    onClose()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Éditer le bloc</CardTitle>
        <CardDescription>Type: {block.type}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Type de bloc</Label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hero">Hero (Bannière principale)</SelectItem>
              <SelectItem value="section">Section</SelectItem>
              <SelectItem value="text">Texte</SelectItem>
              <SelectItem value="button">Bouton</SelectItem>
              <SelectItem value="image">Image</SelectItem>
              <SelectItem value="card">Carte</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {type === "hero" && (
          <HeroEditor content={content} onChange={(c) => setContent(c)} />
        )}
        {type === "section" && (
          <SectionEditor content={content} onChange={(c) => setContent(c)} />
        )}
        {type === "text" && (
          <TextEditor content={content} onChange={(c) => setContent(c)} />
        )}
        {type === "button" && (
          <ButtonEditor content={content} onChange={(c) => setContent(c)} />
        )}
        {type === "image" && (
          <ImageEditor content={content} onChange={(c) => setContent(c)} />
        )}
        {type === "card" && (
          <CardEditor content={content} onChange={(c) => setContent(c)} />
        )}

        <div className="flex gap-2">
          <Button onClick={handleSave}>Enregistrer</Button>
          <Button variant="outline" onClick={onClose}>
            Annuler
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function HeroEditor({ content, onChange }: { content: any; onChange: (c: any) => void }) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Titre</Label>
        <Input
          value={content.title || ""}
          onChange={(e) => onChange({ ...content, title: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label>Sous-titre</Label>
        <Input
          value={content.subtitle || ""}
          onChange={(e) => onChange({ ...content, subtitle: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea
          value={content.description || ""}
          onChange={(e) => onChange({ ...content, description: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label>Texte du bouton</Label>
        <Input
          value={content.buttonText || ""}
          onChange={(e) => onChange({ ...content, buttonText: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label>Lien du bouton</Label>
        <Input
          value={content.buttonLink || ""}
          onChange={(e) => onChange({ ...content, buttonLink: e.target.value })}
        />
      </div>
    </div>
  )
}

function SectionEditor({ content, onChange }: { content: any; onChange: (c: any) => void }) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Titre</Label>
        <Input
          value={content.title || ""}
          onChange={(e) => onChange({ ...content, title: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea
          value={content.description || ""}
          onChange={(e) => onChange({ ...content, description: e.target.value })}
        />
      </div>
    </div>
  )
}

function TextEditor({ content, onChange }: { content: any; onChange: (c: any) => void }) {
  return (
    <div className="space-y-2">
      <Label>Texte</Label>
      <Textarea
        value={content.text || ""}
        onChange={(e) => onChange({ ...content, text: e.target.value })}
        rows={6}
      />
    </div>
  )
}

function ButtonEditor({ content, onChange }: { content: any; onChange: (c: any) => void }) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Texte du bouton</Label>
        <Input
          value={content.text || ""}
          onChange={(e) => onChange({ ...content, text: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label>Lien</Label>
        <Input
          value={content.link || ""}
          onChange={(e) => onChange({ ...content, link: e.target.value })}
        />
      </div>
    </div>
  )
}

function ImageEditor({ content, onChange }: { content: any; onChange: (c: any) => void }) {
  return (
    <div className="space-y-2">
      <Label>URL de l'image</Label>
      <Input
        value={content.src || ""}
        onChange={(e) => onChange({ ...content, src: e.target.value })}
        placeholder="/image.jpg"
      />
      <Label>Texte alternatif</Label>
      <Input
        value={content.alt || ""}
        onChange={(e) => onChange({ ...content, alt: e.target.value })}
      />
    </div>
  )
}

function CardEditor({ content, onChange }: { content: any; onChange: (c: any) => void }) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Titre</Label>
        <Input
          value={content.title || ""}
          onChange={(e) => onChange({ ...content, title: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea
          value={content.description || ""}
          onChange={(e) => onChange({ ...content, description: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label>Image</Label>
        <Input
          value={content.image || ""}
          onChange={(e) => onChange({ ...content, image: e.target.value })}
        />
      </div>
    </div>
  )
}

function BlockPreview({ block }: { block: CMSBlock }) {
  switch (block.type) {
    case "hero":
      return (
        <div>
          <h3 className="font-bold">{block.content.title || "Hero"}</h3>
          <p className="text-sm text-muted-foreground">{block.content.subtitle}</p>
        </div>
      )
    case "section":
      return (
        <div>
          <h3 className="font-bold">{block.content.title || "Section"}</h3>
          <p className="text-sm text-muted-foreground">{block.content.description}</p>
        </div>
      )
    case "text":
      return <p className="text-sm">{block.content.text || "Texte"}</p>
    case "button":
      return (
        <Button variant="outline">
          {block.content.text || "Bouton"}
        </Button>
      )
    default:
      return <p className="text-sm text-muted-foreground">{block.type}</p>
  }
}


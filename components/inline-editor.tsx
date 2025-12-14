"use client"

import { useState, useEffect, useRef, ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Edit2, X, Save, Move, Plus } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface EditableElement {
  id: string
  selector: string
  type: "text" | "heading" | "button" | "image" | "section"
  content: string
  attributes?: Record<string, string>
}

export function InlineEditor({ children }: { children: ReactNode }) {
  const [isEditMode, setIsEditMode] = useState(false)
  const [selectedElement, setSelectedElement] = useState<EditableElement | null>(null)
  const [editableElements, setEditableElements] = useState<EditableElement[]>([])
  const [hoveredElement, setHoveredElement] = useState<string | null>(null)

  useEffect(() => {
    // Activer le mode édition avec un raccourci clavier (Ctrl+E)
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "e") {
        e.preventDefault()
        setIsEditMode(!isEditMode)
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [isEditMode])

  useEffect(() => {
    if (!isEditMode) return

    // Détecter tous les éléments éditables
    const detectEditableElements = () => {
      const elements: EditableElement[] = []
      
      // Titres
      document.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((el, index) => {
        const id = `heading-${index}`
        el.setAttribute("data-editable-id", id)
        elements.push({
          id,
          selector: `[data-editable-id="${id}"]`,
          type: "heading",
          content: el.textContent || "",
        })
      })

      // Paragraphes
      document.querySelectorAll("p").forEach((el, index) => {
        const id = `text-${index}`
        el.setAttribute("data-editable-id", id)
        elements.push({
          id,
          selector: `[data-editable-id="${id}"]`,
          type: "text",
          content: el.textContent || "",
        })
      })

      // Boutons
      document.querySelectorAll("button, a[role='button']").forEach((el, index) => {
        const id = `button-${index}`
        el.setAttribute("data-editable-id", id)
        elements.push({
          id,
          selector: `[data-editable-id="${id}"]`,
          type: "button",
          content: el.textContent || "",
        })
      })

      // Images
      document.querySelectorAll("img").forEach((el, index) => {
        const id = `image-${index}`
        el.setAttribute("data-editable-id", id)
        elements.push({
          id,
          selector: `[data-editable-id="${id}"]`,
          type: "image",
          content: (el as HTMLImageElement).src || "",
          attributes: { alt: (el as HTMLImageElement).alt || "" },
        })
      })

      setEditableElements(elements)
    }

    // Attendre que le DOM soit chargé
    setTimeout(detectEditableElements, 100)
  }, [isEditMode])

  const handleElementClick = (e: MouseEvent) => {
    if (!isEditMode) return

    const target = e.target as HTMLElement
    const editableId = target.closest("[data-editable-id]")?.getAttribute("data-editable-id")

    if (editableId) {
      e.preventDefault()
      e.stopPropagation()
      const element = editableElements.find((el) => el.id === editableId)
      if (element) {
        setSelectedElement(element)
      }
    }
  }

  const handleElementHover = (e: MouseEvent) => {
    if (!isEditMode) return

    const target = e.target as HTMLElement
    const editableId = target.closest("[data-editable-id]")?.getAttribute("data-editable-id")
    setHoveredElement(editableId || null)
  }

  useEffect(() => {
    if (!isEditMode) return

    document.addEventListener("click", handleElementClick)
    document.addEventListener("mouseover", handleElementHover)

    return () => {
      document.removeEventListener("click", handleElementClick)
      document.removeEventListener("mouseover", handleElementHover)
    }
  }, [isEditMode, editableElements])

  const handleSave = () => {
    if (!selectedElement) return

    const element = document.querySelector(selectedElement.selector)
    if (element) {
      if (selectedElement.type === "image") {
        const img = element as HTMLImageElement
        img.src = selectedElement.content
        if (selectedElement.attributes?.alt) {
          img.alt = selectedElement.attributes.alt
        }
      } else {
        element.textContent = selectedElement.content
      }

      toast({
        title: "Sauvegardé !",
        description: "Les modifications ont été enregistrées",
      })

      setSelectedElement(null)
    }
  }

  return (
    <>
      {children}

      {/* Barre d'outils flottante */}
      {isEditMode && (
        <div className="fixed top-4 right-4 z-50 bg-card border rounded-lg shadow-lg p-4 space-y-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold">Mode édition actif</span>
          </div>
          <div className="text-xs text-muted-foreground mb-4">
            Cliquez sur un élément pour l'éditer
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditMode(false)}
            className="w-full"
          >
            <X className="mr-2 h-4 w-4" />
            Quitter l'édition
          </Button>
          <div className="text-xs text-muted-foreground pt-2 border-t">
            Raccourci: Ctrl+E
          </div>
        </div>
      )}

      {/* Bouton pour activer le mode édition */}
      {!isEditMode && (
        <div className="fixed bottom-4 right-4 z-50">
          <Button
            onClick={() => setIsEditMode(true)}
            size="lg"
            className="rounded-full shadow-lg"
          >
            <Edit2 className="mr-2 h-5 w-5" />
            Modifier le site
          </Button>
        </div>
      )}

      {/* Overlay pour les éléments éditables */}
      {isEditMode && (
        <style jsx global>{`
          [data-editable-id] {
            position: relative;
            transition: all 0.2s;
          }
          [data-editable-id]:hover {
            outline: 2px dashed #3b82f6;
            outline-offset: 2px;
            cursor: pointer;
            background-color: rgba(59, 130, 246, 0.1);
          }
          [data-editable-id="${hoveredElement}"] {
            outline: 2px solid #3b82f6;
            background-color: rgba(59, 130, 246, 0.15);
          }
        `}</style>
      )}

      {/* Panneau d'édition */}
      {isEditMode && selectedElement && (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50">
          <Card className="shadow-2xl">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Éditer l'élément</CardTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedElement(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Type: {selectedElement.type}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedElement.type === "image" ? (
                <>
                  <div className="space-y-2">
                    <Label>URL de l'image</Label>
                    <Input
                      value={selectedElement.content}
                      onChange={(e) =>
                        setSelectedElement({
                          ...selectedElement,
                          content: e.target.value,
                        })
                      }
                      placeholder="/image.jpg"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Texte alternatif</Label>
                    <Input
                      value={selectedElement.attributes?.alt || ""}
                      onChange={(e) =>
                        setSelectedElement({
                          ...selectedElement,
                          attributes: {
                            ...selectedElement.attributes,
                            alt: e.target.value,
                          },
                        })
                      }
                      placeholder="Description de l'image"
                    />
                  </div>
                </>
              ) : selectedElement.type === "heading" ? (
                <div className="space-y-2">
                  <Label>Titre</Label>
                  <Input
                    value={selectedElement.content}
                    onChange={(e) =>
                      setSelectedElement({
                        ...selectedElement,
                        content: e.target.value,
                      })
                    }
                  />
                </div>
              ) : selectedElement.type === "button" ? (
                <>
                  <div className="space-y-2">
                    <Label>Texte du bouton</Label>
                    <Input
                      value={selectedElement.content}
                      onChange={(e) =>
                        setSelectedElement({
                          ...selectedElement,
                          content: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Lien (optionnel)</Label>
                    <Input
                      placeholder="/page"
                      onChange={(e) => {
                        const element = document.querySelector(selectedElement.selector)
                        if (element && element.tagName === "A") {
                          (element as HTMLAnchorElement).href = e.target.value
                        }
                      }}
                    />
                  </div>
                </>
              ) : (
                <div className="space-y-2">
                  <Label>Texte</Label>
                  <Textarea
                    value={selectedElement.content}
                    onChange={(e) =>
                      setSelectedElement({
                        ...selectedElement,
                        content: e.target.value,
                      })
                    }
                    rows={4}
                  />
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Button onClick={handleSave} className="flex-1">
                  <Save className="mr-2 h-4 w-4" />
                  Enregistrer
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setSelectedElement(null)}
                  className="flex-1"
                >
                  Annuler
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}


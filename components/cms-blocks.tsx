"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import type { CMSBlock } from "@/lib/cms-data"

export function CMSBlockRenderer({ block }: { block: CMSBlock }) {
  switch (block.type) {
    case "hero":
      return <HeroBlock block={block} />
    case "section":
      return <SectionBlock block={block} />
    case "text":
      return <TextBlock block={block} />
    case "button":
      return <ButtonBlock block={block} />
    case "image":
      return <ImageBlock block={block} />
    case "card":
      return <CardBlock block={block} />
    default:
      return null
  }
}

function HeroBlock({ block }: { block: CMSBlock }) {
  const { title, subtitle, description, buttonText, buttonLink, image } = block.content

  return (
    <section className="relative min-h-[600px] flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
      {image && (
        <div className="absolute inset-0 z-0">
          <Image
            src={image}
            alt={title || "Hero"}
            fill
            className="object-cover opacity-20"
          />
        </div>
      )}
      <div className="container mx-auto px-4 relative z-10 text-center">
        {subtitle && (
          <p className="text-lg text-muted-foreground mb-4">{subtitle}</p>
        )}
        {title && (
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{title}</h1>
        )}
        {description && (
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            {description}
          </p>
        )}
        {buttonText && buttonLink && (
          <Button size="lg" asChild>
            <Link href={buttonLink}>{buttonText}</Link>
          </Button>
        )}
      </div>
    </section>
  )
}

function SectionBlock({ block }: { block: CMSBlock }) {
  const { title, description } = block.content

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {title && (
          <h2 className="text-4xl font-bold text-center mb-4">{title}</h2>
        )}
        {description && (
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}

function TextBlock({ block }: { block: CMSBlock }) {
  const { text } = block.content

  if (!text) return null

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: text.replace(/\n/g, "<br>") }} />
    </div>
  )
}

function ButtonBlock({ block }: { block: CMSBlock }) {
  const { text, link, variant = "default" } = block.content

  if (!text) return null

  return (
    <div className="container mx-auto px-4 py-4 flex justify-center">
      <Button variant={variant as any} size="lg" asChild={!!link}>
        {link ? <Link href={link}>{text}</Link> : <span>{text}</span>}
      </Button>
    </div>
  )
}

function ImageBlock({ block }: { block: CMSBlock }) {
  const { src, alt, width = 800, height = 600 } = block.content

  if (!src) return null

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="relative w-full" style={{ aspectRatio: `${width}/${height}` }}>
        <Image
          src={src}
          alt={alt || "Image"}
          fill
          className="object-cover rounded-lg"
        />
      </div>
    </div>
  )
}

function CardBlock({ block }: { block: CMSBlock }) {
  const { title, description, image, link } = block.content

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-md mx-auto">
        {image && (
          <div className="relative h-48 w-full">
            <Image
              src={image}
              alt={title || "Card"}
              fill
              className="object-cover rounded-t-lg"
            />
          </div>
        )}
        <CardHeader>
          {title && <CardTitle>{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        {link && (
          <CardContent>
            <Button asChild>
              <Link href={link}>En savoir plus</Link>
            </Button>
          </CardContent>
        )}
      </Card>
    </div>
  )
}


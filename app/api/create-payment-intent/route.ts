import { NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY

// Vérifier si Stripe est configuré
if (!STRIPE_SECRET_KEY) {
  console.warn("⚠️ STRIPE_SECRET_KEY n'est pas configuré. Le paiement ne fonctionnera pas.")
}

const stripe = STRIPE_SECRET_KEY
  ? new Stripe(STRIPE_SECRET_KEY, {
      apiVersion: "2025-11-17.clover",
    })
  : null

export async function POST(request: NextRequest) {
  try {
    // Vérifier si Stripe est configuré
    if (!stripe || !STRIPE_SECRET_KEY) {
      return NextResponse.json(
        {
          error:
            "Stripe n'est pas configuré. Veuillez ajouter STRIPE_SECRET_KEY dans votre fichier .env.local",
        },
        { status: 500 }
      )
    }

    // Vérifier le format de la clé
    if (!STRIPE_SECRET_KEY.startsWith("sk_test_") && !STRIPE_SECRET_KEY.startsWith("sk_live_")) {
      return NextResponse.json(
        {
          error:
            "Format de clé Stripe invalide. La clé secrète doit commencer par 'sk_test_' (test) ou 'sk_live_' (production). Votre clé commence par: " +
            STRIPE_SECRET_KEY.substring(0, 7) +
            "...",
        },
        { status: 500 }
      )
    }

    const { items, total } = await request.json()

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Le panier est vide" }, { status: 400 })
    }

    if (!total || total <= 0) {
      return NextResponse.json({ error: "Le montant total est invalide" }, { status: 400 })
    }

    // Préparer les métadonnées (limitées à 500 caractères par Stripe)
    // On ne stocke que les IDs et quantités pour éviter de dépasser la limite
    // Format compact : "id1:qty1,id2:qty2" pour minimiser la taille
    const metadataItems = items.map((item: any) => `${item.product_id}:${item.quantity}`).join(",")
    
    // Si c'est encore trop long, on limite à 450 caractères
    const itemsMetadata = metadataItems.length > 450 ? metadataItems.substring(0, 450) : metadataItems

    // Créer un PaymentIntent avec Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100), // Convertir en centimes
      currency: "eur",
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        items_count: items.length.toString(),
        items: itemsMetadata,
      },
    })

    if (!paymentIntent.client_secret) {
      return NextResponse.json(
        { error: "Impossible de créer le client secret" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
    })
  } catch (error: any) {
    console.error("Erreur lors de la création du PaymentIntent:", error)
    
    // Messages d'erreur plus explicites
    let errorMessage = "Erreur lors de la création du paiement"
    
    if (error.type === "StripeInvalidRequestError") {
      errorMessage = `Erreur Stripe: ${error.message}`
    } else if (error.message) {
      errorMessage = error.message
    }
    
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}


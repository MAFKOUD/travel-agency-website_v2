import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const booking = await request.json()

    // Vérifier que Resend est configuré
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY n'est pas configuré")
      return NextResponse.json(
        { error: "Service d'email non configuré" },
        { status: 500 }
      )
    }

    // Vérifier que l'email de destination est configuré
    const recipientEmail = process.env.BOOKING_EMAIL || process.env.ADMIN_EMAIL
    if (!recipientEmail) {
      console.error("Aucun email de destination configuré")
      return NextResponse.json(
        { error: "Email de destination non configuré" },
        { status: 500 }
      )
    }

    // Formater les dates
    const formatDate = (dateString: string) => {
      if (!dateString) return "Non spécifié"
      const date = new Date(dateString)
      return date.toLocaleDateString("fr-FR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    }

    // Calculer le prix selon la formule
    const getPrice = (packageType: string) => {
      const prices: Record<string, number> = {
        standard: booking.destination_prices?.standard || 0,
        premium: booking.destination_prices?.premium || 0,
        luxury: booking.destination_prices?.luxury || 0,
      }
      return prices[packageType] || 0
    }

    const pricePerPerson = getPrice(booking.package_type)
    const totalPrice = pricePerPerson * booking.travelers

    // Créer le contenu de l'email
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 30px;
              text-align: center;
              border-radius: 10px 10px 0 0;
            }
            .content {
              background: #f9f9f9;
              padding: 30px;
              border-radius: 0 0 10px 10px;
            }
            .section {
              background: white;
              padding: 20px;
              margin: 20px 0;
              border-radius: 8px;
              border-left: 4px solid #667eea;
            }
            .label {
              font-weight: bold;
              color: #667eea;
              display: inline-block;
              min-width: 150px;
            }
            .value {
              color: #333;
            }
            .highlight {
              background: #fff3cd;
              padding: 15px;
              border-radius: 5px;
              margin: 15px 0;
              border-left: 4px solid #ffc107;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              padding-top: 20px;
              border-top: 1px solid #ddd;
              color: #666;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>🎉 Nouvelle Réservation Ka'n Déer</h1>
            <p>Une nouvelle demande de réservation a été reçue</p>
          </div>
          
          <div class="content">
            <div class="section">
              <h2>📋 Informations de la réservation</h2>
              <p><span class="label">ID Réservation:</span> <span class="value">${booking.id}</span></p>
              <p><span class="label">Date de création:</span> <span class="value">${formatDate(booking.created_at)}</span></p>
            </div>

            <div class="section">
              <h2>✈️ Destination</h2>
              <p><span class="label">Destination:</span> <span class="value"><strong>${booking.destination}</strong></span></p>
              <p><span class="label">Formule choisie:</span> <span class="value"><strong>${booking.package_type.toUpperCase()}</strong></span></p>
              <p><span class="label">Prix par personne:</span> <span class="value"><strong>${pricePerPerson.toFixed(2)} €</strong></span></p>
            </div>

            <div class="section">
              <h2>👤 Informations client</h2>
              <p><span class="label">Nom complet:</span> <span class="value">${booking.full_name}</span></p>
              <p><span class="label">Email:</span> <span class="value">${booking.email}</span></p>
              <p><span class="label">Téléphone:</span> <span class="value">${booking.phone}</span></p>
            </div>

            <div class="section">
              <h2>📅 Détails du voyage</h2>
              <p><span class="label">Nombre de voyageurs:</span> <span class="value"><strong>${booking.travelers}</strong></span></p>
              <p><span class="label">Date de départ:</span> <span class="value"><strong>${formatDate(booking.departure_date)}</strong></span></p>
              <p><span class="label">Date de retour:</span> <span class="value"><strong>${formatDate(booking.return_date)}</strong></span></p>
            </div>

            ${booking.message ? `
            <div class="section">
              <h2>💬 Message du client</h2>
              <p>${booking.message.replace(/\n/g, "<br>")}</p>
            </div>
            ` : ""}

            <div class="highlight">
              <h3>💰 Montant total estimé</h3>
              <p style="font-size: 24px; font-weight: bold; color: #667eea; margin: 10px 0;">
                ${totalPrice.toFixed(2)} €
              </p>
              <p style="margin: 0; color: #666;">
                (${pricePerPerson.toFixed(2)} € × ${booking.travelers} ${booking.travelers > 1 ? "personnes" : "personne"})
              </p>
            </div>

            <div class="footer">
              <p>Cet email a été envoyé automatiquement depuis le site Ka'n Déer</p>
              <p>Répondez directement à cet email pour contacter le client: <a href="mailto:${booking.email}">${booking.email}</a></p>
            </div>
          </div>
        </body>
      </html>
    `

    const emailText = `
Nouvelle Réservation Ka'n Déer
==============================

ID Réservation: ${booking.id}
Date: ${formatDate(booking.created_at)}

DESTINATION
-----------
Destination: ${booking.destination}
Formule: ${booking.package_type.toUpperCase()}
Prix par personne: ${pricePerPerson.toFixed(2)} €

INFORMATIONS CLIENT
-------------------
Nom: ${booking.full_name}
Email: ${booking.email}
Téléphone: ${booking.phone}

DÉTAILS DU VOYAGE
-----------------
Nombre de voyageurs: ${booking.travelers}
Date de départ: ${formatDate(booking.departure_date)}
Date de retour: ${formatDate(booking.return_date)}

${booking.message ? `MESSAGE DU CLIENT\n-----------------\n${booking.message}\n\n` : ""}
MONTANT TOTAL ESTIMÉ: ${totalPrice.toFixed(2)} €
(${pricePerPerson.toFixed(2)} € × ${booking.travelers} ${booking.travelers > 1 ? "personnes" : "personne"})

---
Répondez à cet email pour contacter le client: ${booking.email}
    `

    // Envoyer l'email
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "Ka'n Déer <noreply@kandeer.com>",
      to: recipientEmail,
      replyTo: booking.email,
      subject: `Nouvelle réservation: ${booking.destination} - ${booking.full_name}`,
      html: emailHtml,
      text: emailText,
    })

    if (error) {
      console.error("Erreur Resend:", error)
      return NextResponse.json(
        { error: "Erreur lors de l'envoi de l'email" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      messageId: data?.id,
    })
  } catch (error: any) {
    console.error("Erreur lors de l'envoi de l'email:", error)
    return NextResponse.json(
      { error: error.message || "Erreur lors de l'envoi de l'email" },
      { status: 500 }
    )
  }
}


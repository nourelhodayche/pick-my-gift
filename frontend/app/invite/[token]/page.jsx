import InviteClientView from './InviteClientView'
import { getShareImage, getShareMessage, getOgImageUrl } from '@/lib/shareDefaults'

async function getInvitationData(token) {
  try {
    // INTERNAL_API_URL pour les appels côté serveur (next.js → backend)
    // fallback sur NEXT_PUBLIC_API_URL si non défini
    const baseUrl = process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL
    const res = await fetch(`${baseUrl}/api/invitations/${token}`, {
      cache: 'no-store',
    })
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}

export async function generateMetadata({ params }) {
  const { token } = await params
  const data = await getInvitationData(token)

  if (!data?.event) {
    return {
      title: 'Invitation - PickMyGift',
      description: "You're invited! Come pick a gift and celebrate with us.",
    }
  }

  const event = data.event
  const image = getOgImageUrl(getShareImage(event))
  const message = getShareMessage(event)

  return {
    title: event.title,
    description: message,
    openGraph: {
      title: event.title,
      description: message,
      images: [{ url: image, width: 1200, height: 630 }],
      url: `${process.env.NEXT_PUBLIC_SITE_URL || ''}/invite/${token}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: event.title,
      description: message,
      images: [image],
    },
  }
}

export default async function InviteTokenPage({ params }) {
  const { token } = await params
  return <InviteClientView token={token} />
}

// Ce fichier ne contient pas de rendu visuel à re-thémer — c'est un Server Component qui fait deux choses :
// Récupère les données de l'invitation côté serveur (getInvitationData)
// Génère les métadonnées SEO/Open Graph (generateMetadata) pour le partage sur réseaux sociaux
// Délègue tout l'affichage à <InviteClientView token={token} />
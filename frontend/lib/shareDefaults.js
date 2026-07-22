
const defaultImages = {
  'Wedding': 'https://res.cloudinary.com/wxtdjlj5/image/upload/v1784108484/wedding_g44lru.avif',
  'Birthday': 'https://res.cloudinary.com/wxtdjlj5/image/upload/v1784108608/birthday_wvkv8z.avif',
  'Baby Shower': 'https://res.cloudinary.com/wxtdjlj5/image/upload/v1784108620/baby_shower_dye1ap.avif',
  'Graduation': 'https://res.cloudinary.com/wxtdjlj5/image/upload/v1784108594/graduation_invbdt.avif',
  'Aqiqa': 'https://res.cloudinary.com/wxtdjlj5/image/upload/v1784108571/AQIQA_fnvhyc.avif',
  'Anniversary': 'https://res.cloudinary.com/wxtdjlj5/image/upload/v1784108581/OTHER-CELEBRATION_qiwtt1.avif',
  'Other': 'https://res.cloudinary.com/wxtdjlj5/image/upload/v1784108581/OTHER-CELEBRATION_qiwtt1.avif',
}

const defaultMessages = {
  'Wedding': "🎉 You're invited to celebrate our wedding! Come pick a gift and join the celebration.",
  'Birthday': "🎂 Join the birthday celebration and grab a gift from the list!",
  'Baby Shower': "👶 A little one is on the way! Come celebrate and pick a gift.",
  'Graduation': "🎓 Come celebrate this achievement and pick a gift from the list!",
  'Aqiqa': "🌙 Join us to celebrate this blessed occasion and pick a gift!",
  'Anniversary': "💍 Join us to celebrate this special anniversary!",
  'Other': "🎉 You're invited! Come pick a gift and celebrate with us.",
}

/**
 * Retourne l'image à utiliser pour le partage
 * Priorité : image uploadée par l'organisateur → image par défaut du type → image Other
 */
export function getShareImage(event) {
  return event?.coverImage || defaultImages[event?.eventType] || defaultImages['Other']
}

/**
 * Retourne le message à utiliser pour le partage
 * Priorité : message personnalisé → message par défaut du type → message Other
 */
export function getShareMessage(event) {
  return event?.shareMessage || defaultMessages[event?.eventType] || defaultMessages['Other']
}

/**
 * Recadre une URL Cloudinary au ratio 1200x630 et force la conversion en JPG
 * pour assurer la compatibilité maximale avec WhatsApp, Facebook, etc.
 */
export function getOgImageUrl(url) {
  if (!url || !url.includes('res.cloudinary.com')) return url
  return url.replace('/upload/', '/upload/w_1200,h_630,c_fill,f_jpg/')
}

export { defaultImages, defaultMessages }
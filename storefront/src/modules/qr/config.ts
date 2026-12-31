export const shop = {
  name: "Maro.Shopping",
  home: "https://maro.shopping/",
  logo: "/images/logo-icon.png",
  phone: "+18687619822",
  displayPhone: "+1 (868) 761-9822",
  email: "info@maro.shopping",
  street: "3 Saddle Road",
  town: "Maraval",
  country: "Trinidad and Tobago",
  social: {
    Instagram: "https://www.instagram.com/maroshopping_tt/",
    Facebook: "https://www.facebook.com/p/MaroShopping-Shoppes-of-Maraval-61581274442979/",
    TikTok: "https://www.tiktok.com/@maroshopping_tt",
  },
} as const

export const address = shop.street + ", " + shop.town
export const directions = "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(address + ", " + shop.country)

export const journeys = {
  c: {
    title: "Be the first to know",
    image: "/images/qr/counter.jpg",
    description: "Join the Maro.Shopping VIP list for new arrivals and collection previews on WhatsApp.",
    action: "Join via WhatsApp",
    message: "Hi Maro.Shopping! Please add me to the VIP list. I agree to receive new arrivals and collection previews on WhatsApp. I can reply STOP at any time.",
    help: "Tap Send in WhatsApp to request membership. We’ll confirm by message. Reply STOP to opt out.",
  },
  w: {
    title: "Caught your eye?",
    image: "/images/qr/window.jpg",
    description: "Want to know the price or available sizes? Send us a photo of the look you like.",
    action: "Ask on WhatsApp",
    message: "Hi Maro.Shopping! I saw an outfit in your window. Could you tell me the price and which sizes are available?",
    help: "Attach a photo in WhatsApp or describe the outfit before you send.",
  },
} as const

export type Placement = keyof typeof journeys
export const whatsapp = (id: Placement) =>
  "https://wa.me/" + shop.phone.slice(1) + "?text=" + encodeURIComponent(journeys[id].message)

export function metadataFor(id: Placement) {
  return {
    title: { absolute: journeys[id].title + " | " + shop.name },
    description: journeys[id].description,
    robots: { index: false, follow: true },
  }
}

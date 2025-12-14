export interface Destination {
  id: string
  name: string
  country: string
  image: string
  shortDescription: string
  fullDescription: string
  highlights: string[]
  includes: string[]
  prices: {
    standard: number
    premium: number
    luxury: number
  }
  duration: string
  bestSeason: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  category: string
}

export interface CartItem {
  id: string
  product_id: string
  quantity: number
  product: Product
}

export interface Booking {
  destination: string
  full_name: string
  email: string
  phone: string
  travelers: number
  departure_date: string
  return_date: string
  package_type: "standard" | "premium" | "luxury"
  message?: string
}

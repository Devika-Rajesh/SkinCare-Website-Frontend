// Types for our product data
export type Product = {
  id: string
  name: string
  product_url: string
  label: string
  ingredients: string
  price: string
  rating?: number
  reviewCount?: number
  skinTypes?: string[]
  tags?: string[]
  benefits?: string[]
}

// This will be populated from the API
export let popularProducts: Product[] = []

// Function to initialize products from API
export async function initializeProducts(): Promise<Product[]> {
  if (popularProducts.length === 0) {
    try {
      const response = await fetch("/api/products")
      const data = await response.json()

      if (data && Array.isArray(data)) {
        // Direct array response
        popularProducts = data
      } else if (data.products && Array.isArray(data.products)) {
        // Response with products property
        popularProducts = data.products
      } else {
        console.error("Invalid data format from API:", data)
        // Use fallback data if API fails
        popularProducts = getFallbackProducts()
      }
    } catch (error) {
      console.error("Error initializing products:", error)
      // Use fallback data if API fails
      popularProducts = getFallbackProducts()
    }
  }
  return popularProducts
}

// Function to get all products
export function getAllProducts(): Product[] {
  return popularProducts
}

// Function to get products by type
export function getProductsByType(type: string): Product[] {
  // Normalize the requested type
  const normalizedType = type.toLowerCase() === "moisturiser" ? "moisturizer" : type

  // Filter products, considering both original and normalized labels
  return popularProducts.filter((product) => {
    const productType = product.label.toLowerCase()
    return (
      productType === normalizedType.toLowerCase() ||
      (productType === "moisturiser" && normalizedType.toLowerCase() === "moisturizer") ||
      (productType === "moisturizer" && normalizedType.toLowerCase() === "moisturiser")
    )
  })
}

// Function to get all product types
export function getAllProductTypes(): string[] {
  // Create a map to normalize product types
  const normalizeType = (type: string): string => {
    // Convert "Moisturiser" to "Moisturizer" for consistency
    if (type.toLowerCase() === "moisturiser") {
      return "Moisturizer"
    }
    return type
  }

  // Get unique product types with normalization
  const types = new Set(popularProducts.map((product) => normalizeType(product.label)))
  return Array.from(types)
}

// Function to get featured products (for homepage)
export function getFeaturedProducts(count = 5): Product[] {
  // If no products are loaded yet, return empty array
  if (popularProducts.length === 0) {
    return []
  }

  // Shuffle the products array to get random products
  const shuffled = [...popularProducts].sort(() => 0.5 - Math.random())
  // Return the first 'count' products
  return shuffled.slice(0, Math.min(count, shuffled.length))
}

// Function to extract skin benefits from ingredients (simplified)
export function extractSkinBenefits(ingredients: string): string[] {
  if (!ingredients) return []

  const benefitMap: Record<string, string[]> = {
    Glycerin: ["Hydrating", "Moisturizing"],
    Aloe: ["Soothing", "Calming"],
    Hyaluronic: ["Hydrating", "Plumping"],
    Niacinamide: ["Brightening", "Pore-Refining"],
    "Vitamin C": ["Brightening", "Antioxidant"],
    Retinol: ["Anti-Aging", "Renewing"],
    Salicylic: ["Exfoliating", "Acne-Fighting"],
    Ceramide: ["Barrier-Strengthening", "Moisturizing"],
    Peptide: ["Firming", "Anti-Aging"],
    Centella: ["Calming", "Redness-Reducing"],
    Squalane: ["Moisturizing", "Softening"],
    Panthenol: ["Soothing", "Hydrating"],
    SPF: ["Sun Protection"],
    Sunscreen: ["Sun Protection"],
    Allantoin: ["Soothing", "Healing"],
    "Witch Hazel": ["Astringent", "Pore-Refining"],
    Zinc: ["Oil-Control", "Soothing"],
    Lanolin: ["Moisturizing", "Barrier-Protecting"],
    Petrolatum: ["Occlusive", "Barrier-Protecting"],
    Charcoal: ["Purifying", "Detoxifying"],
    Chamomile: ["Calming", "Anti-inflammatory"],
  }

  const benefits = new Set<string>()

  // First check for direct ingredient matches
  for (const [ingredient, benefit] of Object.entries(benefitMap)) {
    if (ingredients.toLowerCase().includes(ingredient.toLowerCase())) {
      benefit.forEach((b) => benefits.add(b))
    }
  }

  // If no benefits found, check for individual ingredients in the comma-separated list
  if (benefits.size === 0 && ingredients.includes(",")) {
    const ingredientList = ingredients.split(",").map((i) => i.trim().toLowerCase())
    for (const [ingredient, benefit] of Object.entries(benefitMap)) {
      if (ingredientList.some((i) => i.includes(ingredient.toLowerCase()))) {
        benefit.forEach((b) => benefits.add(b))
      }
    }
  }

  return Array.from(benefits)
}

// Function to parse price to number
export function parsePriceToNumber(price: string): number {
  if (!price) return 0

  // Extract the numeric part from strings like "AED49.00"
  const match = price.match(/\d+(\.\d+)?/)
  return match ? Number.parseFloat(match[0]) : 0
}

// Function to format price consistently
export function formatPrice(price: string): string {
  const numericPrice = parsePriceToNumber(price)
  return `AED ${numericPrice.toFixed(2)}`
}

// Function to get random products for homepage
export function getRandomProductsForHomepage(count = 5): Product[] {
  return getFeaturedProducts(count)
}

// Fallback products in case API fails
function getFallbackProducts(): Product[] {
  return [
    {
      id: "product_1",
      name: "CeraVe Hydrating Cleanser",
      product_url: "https://static.thcdn.com/productimg/original/11798700-1565192205652221.jpg",
      label: "Cleanser",
      ingredients: "glycerin",
      price: "AED46.55",
      rating: 4.7,
      reviewCount: 156,
      skinTypes: ["Dry", "Normal"],
      tags: ["Hydrating", "Gentle"],
    },
    {
      id: "product_2",
      name: "PIXI Rose Tonic",
      product_url: "https://static.thcdn.com/productimg/original/11666123-1004969282141998.jpg",
      label: "Toner",
      ingredients: "glycerin",
      price: "AED49.00",
      rating: 4.5,
      reviewCount: 120,
      skinTypes: ["Dry", "Normal"],
      tags: ["Hydrating", "Soothing"],
    },
    {
      id: "product_3",
      name: "The Ordinary Natural Moisturising Factors + HA",
      product_url: "https://static.thcdn.com/productimg/original/11396687-9465232037657017.jpg",
      label: "Moisturiser",
      ingredients: "allantoin, glycerin",
      price: "AED25.48",
      rating: 4.8,
      reviewCount: 200,
      skinTypes: ["Dry", "Normal", "Sensitive"],
      tags: ["Hydrating", "Lightweight"],
    },
    {
      id: "product_4",
      name: "Neutrogena Oil Balancing Daily Exfoliator",
      product_url: "https://static.thcdn.com/productimg/original/12309592-1545153009934411.jpg",
      label: "Exfoliator",
      ingredients: "glycerin",
      price: "AED27.00",
      rating: 4.3,
      reviewCount: 89,
      skinTypes: ["Dry", "Normal"],
      tags: ["Exfoliating", "Oil Control"],
    },
  ]
}

// This function is kept for compatibility but is not used in this implementation
export async function fetchProductsFromCSV(url: string): Promise<Product[]> {
  console.error("fetchProductsFromCSV is not implemented in this version")
  return []
}

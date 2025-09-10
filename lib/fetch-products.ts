import Papa from "papaparse"
import type { Product } from "./product-data"

export async function fetchProductsFromCSV(url: string): Promise<Product[]> {
  try {
    const response = await fetch(url)
    const csvText = await response.text()

    return new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const products = results.data.map((item: any, index: number) => ({
            id: `product_${index + 1}`,
            name: item.name?.trim() || "",
            product_url: item.product_url || "",
            label: item.label || "",
            ingredients: item.ingredients || "",
            price: item.price || "AED0.00",
            // Generate some random ratings for display purposes
            rating: 4 + Math.random(),
            reviewCount: Math.floor(Math.random() * 200) + 50,
            skinTypes: ["All Skin Types"],
            tags: [],
          }))
          resolve(products as Product[])
        },
        error: (error) => {
          reject(error)
        },
      })
    })
  } catch (error) {
    console.error("Error fetching or parsing CSV:", error)
    return []
  }
}

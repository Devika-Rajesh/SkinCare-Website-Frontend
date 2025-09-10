import fs from "fs"
import path from "path"

// This script would be run during build or setup to copy the CSV file to the public directory
export async function setupCSV() {
  try {
    const sourcePath = path.join(process.cwd(), "popular.csv")
    const destPath = path.join(process.cwd(), "public", "popular.csv")

    // Create public directory if it doesn't exist
    if (!fs.existsSync(path.join(process.cwd(), "public"))) {
      fs.mkdirSync(path.join(process.cwd(), "public"))
    }

    // Copy the CSV file
    fs.copyFileSync(sourcePath, destPath)
    console.log("CSV file copied to public directory")

    return true
  } catch (error) {
    console.error("Error setting up CSV:", error)
    return false
  }
}

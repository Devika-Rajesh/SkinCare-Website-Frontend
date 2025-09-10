// Types for our quiz data
export type SkinQuizData = {
  skinType: string
  skinConcerns: string[]
  skinGoals: string[]
  currentRoutine: string
  age: string
  budget: string
  additionalInfo: string
  preferredStepCount: number
  routinePreference: "morning" | "evening" | "both"
}

// Default values for new quiz
export const defaultQuizData: SkinQuizData = {
  skinType: "",
  skinConcerns: [],
  skinGoals: [],
  currentRoutine: "",
  age: "",
  budget: "medium",
  additionalInfo: "",
  preferredStepCount: 3,
  routinePreference: "both",
}

// Types for routine products and steps
export type RoutineProduct = {
  id: string
  name: string
  description: string
  type: string
  price: number
  imageUrl: string
}

export type RoutineStep = {
  step: number
  type: string
  product: RoutineProduct
  instructions: string
}

export type RoutineResults = {
  id: string
  timestamp: number
  skinType: string
  concerns: string[]
  goals: string[]
  routine: RoutineStep[]
  preferredStepCount: number
  routinePreference: "morning" | "evening" | "both"
}

// Type for quiz response storage
export type QuizResponse = {
  id: string
  timestamp: number
  data: SkinQuizData
}

// In-memory database for quiz responses and routine results
const quizResponses: QuizResponse[] = []
const routineResults: RoutineResults[] = []

// Save quiz data to localStorage and our in-memory database
export function saveQuizData(data: SkinQuizData): string {
  try {
    // Save to localStorage
    localStorage.setItem("skinQuizData", JSON.stringify(data))

    // Generate a unique ID
    const id = `quiz_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`

    // Save to our in-memory database
    const quizResponse: QuizResponse = {
      id,
      timestamp: Date.now(),
      data: { ...data },
    }

    quizResponses.push(quizResponse)
    console.log("Quiz response saved:", quizResponse)
    console.log("Total quiz responses:", quizResponses.length)

    return id
  } catch (error) {
    console.error("Error saving quiz data:", error)
    return ""
  }
}

// Get quiz data from localStorage
export function getQuizData(): SkinQuizData | null {
  try {
    const data = localStorage.getItem("skinQuizData")
    if (data) {
      return JSON.parse(data)
    }
    return null
  } catch (error) {
    console.error("Error retrieving quiz data:", error)
    return null
  }
}

// Get all quiz responses
export function getAllQuizResponses(): QuizResponse[] {
  return [...quizResponses]
}

// Get a specific quiz response by ID
export function getQuizResponseById(id: string): QuizResponse | undefined {
  return quizResponses.find((response) => response.id === id)
}

// Save routine results to our in-memory database
export function saveRoutineResults(results: Omit<RoutineResults, "id" | "timestamp">): string {
  try {
    // Generate a unique ID
    const id = `routine_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`

    // Create the full routine object
    const routineResult: RoutineResults = {
      id,
      timestamp: Date.now(),
      ...results,
    }

    // Save to our in-memory database
    routineResults.push(routineResult)

    // Save to localStorage for easy retrieval
    localStorage.setItem("skinQuizResults", JSON.stringify(routineResult))

    console.log("Routine results saved:", routineResult)
    console.log("Total routine results:", routineResults.length)

    return id
  } catch (error) {
    console.error("Error saving routine results:", error)
    return ""
  }
}

// Get routine results from localStorage
export function getRoutineResults(): RoutineResults | null {
  try {
    const results = localStorage.getItem("skinQuizResults")
    if (results) {
      return JSON.parse(results)
    }
    return null
  } catch (error) {
    console.error("Error retrieving routine results:", error)
    return null
  }
}

// Get all routine results
export function getAllRoutineResults(): RoutineResults[] {
  return [...routineResults]
}

// Get a specific routine result by ID
export function getRoutineResultById(id: string): RoutineResults | undefined {
  return routineResults.find((result) => result.id === id)
}

// Get the latest routine result
export function getLatestRoutineResult(): RoutineResults | undefined {
  if (routineResults.length === 0) {
    // Try to get from localStorage if no results in memory
    const localResult = getRoutineResults()
    if (localResult) return localResult
    return undefined
  }

  return routineResults.reduce((latest, current) => {
    return current.timestamp > latest.timestamp ? current : latest
  }, routineResults[0])
}

// Sample product database (simplified mock data)
const productDatabase: RoutineProduct[] = [
  // Cleansers
  {
    id: "cleanser-1",
    name: "Gentle Foaming Cleanser",
    description: "A gentle cleanser that removes impurities without stripping your skin.",
    type: "cleanser",
    price: 45.99,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/1600/1600/10809273-5846201287817638.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "cleanser-2",
    name: "Hydrating Cream Cleanser",
    description: "A creamy cleanser that hydrates while cleansing.",
    type: "cleanser",
    price: 52.5,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/11798699-8445192205616437.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "cleanser-3",
    name: "Oil Control Gel Cleanser",
    description: "A gel cleanser that helps control oil and clear pores.",
    type: "cleanser",
    price: 48.75,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/11433848-9315153007432867.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },

  // Moisturizers
  {
    id: "moisturizer-1",
    name: "Hydrating Daily Moisturizer",
    description: "A lightweight moisturizer for everyday hydration.",
    type: "moisturizer",
    price: 65.0,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/11396687-9465232037657017.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "moisturizer-2",
    name: "Rich Repair Cream",
    description: "A rich cream for intense hydration and repair.",
    type: "moisturizer",
    price: 85.5,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/11798688-1675216504142096.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "moisturizer-3",
    name: "Oil-Free Gel Moisturizer",
    description: "A lightweight gel that hydrates without adding oil.",
    type: "moisturizer",
    price: 72.25,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/10026014-1745198358664056.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },

  // Serums
  {
    id: "serum-1",
    name: "Vitamin C Brightening Serum",
    description: "A powerful serum to brighten skin and fade dark spots.",
    type: "serum",
    price: 95.0,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/1600/1600/12036336-1094773325055592.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "serum-2",
    name: "Hyaluronic Acid Hydrating Serum",
    description: "An intensely hydrating serum for plump, dewy skin.",
    type: "serum",
    price: 88.5,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/12528852-2104900053288552.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "serum-3",
    name: "Niacinamide Pore Refining Serum",
    description: "A serum that refines pores and balances oil production.",
    type: "serum",
    price: 78.75,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/12188467-1804924701651786.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },

  // Treatments
  {
    id: "treatment-1",
    name: "Gentle Exfoliating Treatment",
    description: "A gentle exfoliator to remove dead skin cells and reveal brighter skin.",
    type: "treatment",
    price: 68.0,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/12528848-1884900052767224.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "treatment-2",
    name: "Hydrating Face Mask",
    description: "A hydrating mask for an instant moisture boost.",
    type: "treatment",
    price: 55.5,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/11855347-1095192919350616.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "treatment-3",
    name: "Retinol Night Treatment",
    description: "A gentle retinol treatment to improve skin texture and reduce fine lines.",
    type: "treatment",
    price: 105.75,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/11032875-1864880627216763.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },

  // Sunscreens
  {
    id: "sunscreen-1",
    name: "Daily Defense SPF 50",
    description: "A lightweight sunscreen for daily protection.",
    type: "sunscreen",
    price: 75.0,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/1600/1600/11117577-1204786221784362.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "sunscreen-2",
    name: "Hydrating Mineral Sunscreen SPF 30",
    description: "A hydrating mineral sunscreen for sensitive skin.",
    type: "sunscreen",
    price: 82.5,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/10540679-1805103528057777.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "sunscreen-3",
    name: "Oil-Free Matte Sunscreen SPF 40",
    description: "An oil-free sunscreen with a matte finish.",
    type: "sunscreen",
    price: 78.75,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/11362310-2524951684391922.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  // Toners
  {
    id: "toner-1",
    name: "Hydrating Toner",
    description: "A gentle, hydrating toner that balances skin's pH and prepares it for the next steps.",
    type: "toner",
    price: 42.5,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/12040136-1214969285563369.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "toner-2",
    name: "Clarifying Toner",
    description: "A refreshing toner that removes impurities and tightens pores.",
    type: "toner",
    price: 38.75,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/11091820-1385227169506587.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },

  // Exfoliators
  {
    id: "exfoliator-1",
    name: "Gentle Enzyme Exfoliator",
    description: "A gentle enzyme exfoliator that removes dead skin cells without irritation.",
    type: "exfoliator",
    price: 58.0,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/10626202-2065198359337898.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "exfoliator-2",
    name: "AHA/BHA Exfoliating Solution",
    description: "A chemical exfoliant that smooths skin texture and unclogs pores.",
    type: "exfoliator",
    price: 62.5,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/1600/1600/11785201-1524595733051726.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },

  // Eye Creams
  {
    id: "eyecream-1",
    name: "Hydrating Eye Cream",
    description: "A hydrating eye cream that reduces puffiness and dark circles.",
    type: "eyecream",
    price: 85.0,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/1600/1600/10475436-1784562884569177.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "eyecream-2",
    name: "Anti-Aging Eye Cream",
    description: "An anti-aging eye cream that reduces fine lines and wrinkles.",
    type: "eyecream",
    price: 95.5,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/11223509-1754927997851590.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },

  // Masks
  {
    id: "mask-1",
    name: "Hydrating Sheet Mask",
    description: "A hydrating sheet mask that delivers intense moisture to the skin.",
    type: "mask",
    price: 15.0,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/11381174-1014997239298952.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=2",
  },
  {
    id: "mask-2",
    name: "Clay Purifying Mask",
    description: "A clay mask that draws out impurities and excess oil.",
    type: "mask",
    price: 45.75,
    imageUrl: "https://www.lookfantastic.com/images?url=https://static.thcdn.com/productimg/original/15228011-9945270722875072.jpg&format=webp&auto=avif&width=820&height=820&fit=cover&dpr=216.html",
  },
]

// Generate a routine based on quiz data
export function generateRoutine(data: SkinQuizData): RoutineStep[] {
  const { skinType, skinConcerns, budget, preferredStepCount, routinePreference } = data

  // Define the steps we want to include based on the preferred step count
  const routineSteps: RoutineStep[] = []

  // Define the order of steps
  const stepOrder = ["cleanser", "exfoliator", "mask", "toner", "serum", "eyecream", "moisturizer", "sunscreen"]

  // Helper function to get products by type
  function getProductsByType(type: string): RoutineProduct[] {
    return productDatabase.filter((product) => product.type === type)
  }

  // Helper function to get a random product from a list
  function getRandomProduct(products: RoutineProduct[]): RoutineProduct {
    return products[Math.floor(Math.random() * products.length)]
  }

  // Helper function to add a step to the routine
  function addStep(type: string, instructions: string): void {
    const products = getProductsByType(type)
    if (products.length > 0) {
      routineSteps.push({
        step: routineSteps.length + 1,
        type,
        product: getRandomProduct(products),
        instructions,
      })
    }
  }

  // Instructions for each step type
  const instructions = {
    cleanser: "Apply to damp skin, massage gently, and rinse thoroughly with lukewarm water.",
    exfoliator:
      "Apply to clean, damp skin and gently massage in circular motions. Rinse thoroughly. Use 2-3 times per week.",
    mask: "Apply to clean skin, leave on for 10-15 minutes, then rinse. Use 1-2 times per week.",
    toner: "Apply to clean skin with a cotton pad or pat directly onto skin with hands.",
    serum: "Apply a few drops to clean skin and gently pat in until absorbed.",
    eyecream: "Gently pat a small amount around the eye area using your ring finger.",
    moisturizer: "Apply a small amount to face and neck, gently massaging until absorbed.",
    sunscreen: "Apply generously to face and neck as the final step of your morning routine.",
  }

  // Always include the minimum 3 steps: cleanser, toner, and moisturizer
  addStep("cleanser", instructions.cleanser)
  addStep("toner", instructions.toner)
  addStep("moisturizer", instructions.moisturizer)

  // If user wants more than the minimum 3 steps, add additional steps in the correct order
  if (preferredStepCount > 3) {
    // Create a list of additional steps to add based on the order
    const additionalSteps = stepOrder.filter((step) => {
      // Skip the minimum steps we've already added
      if (step === "cleanser" || step === "toner" || step === "moisturizer") {
        return false
      }

      // Skip sunscreen if not a morning routine
      if (step === "sunscreen" && routinePreference !== "morning" && routinePreference !== "both") {
        return false
      }

      return true
    })

    // Add additional steps until we reach the preferred step count
    for (const step of additionalSteps) {
      if (routineSteps.length >= preferredStepCount) {
        break
      }
      addStep(step, instructions[step as keyof typeof instructions])
    }
  }

  // Sort the routine by the defined step order
  routineSteps.sort((a, b) => {
    return stepOrder.indexOf(a.type) - stepOrder.indexOf(b.type)
  })

  // Update step numbers to be sequential
  routineSteps.forEach((step, index) => {
    step.step = index + 1
  })

  return routineSteps
}

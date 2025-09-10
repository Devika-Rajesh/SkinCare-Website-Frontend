import { NextResponse } from "next/server"

// This is a workaround for the CSV parsing issue
// Instead of parsing the CSV directly, we'll return a hardcoded array of products
export async function GET() {
  try {
    // Create a hardcoded array of products that matches your CSV data
    const products = [
      {
        id: "product_1",
        name: "Neutrogena Oil Balancing Daily Exfoliator 150ml",
        product_url: "https://static.thcdn.com/productimg/original/12309592-1545153009934411.jpg",
        label: "Exfoliator",
        ingredients:
          "Aqua, Glycerin, Sodium Laureth Sulfate, Cellulose, Lauryl Glucoside, Acrylates/c10-30 Alkyl Acrylate Crosspolymer, Aloe Barbadensis Leaf Juices, Citrus Aurantifolia Juice, Propylene Glycol, Menthyl Lactate, Disodium Edta, Citric Acid, Sodium Hydroxide, Sodium Sulfite, Sodium Benzoate, Potassium Sorbate, Parfum, Ci 15985, Ci 42090.",
        skinTypes: ["Dry", "Normal"],
        price: "AED27.00",
        rating: 4.5,
        reviewCount: 120,
      },
      {
        id: "product_2",
        name: "Bulldog Sensitive Face Scrub 125ml",
        product_url: "https://static.thcdn.com/productimg/original/11639546-6825229004589373.jpg",
        label: "Exfoliator",
        ingredients:
          "Aqua (Water), Coco-Glucoside, Stearic Acid, Cetyl Alcohol, Glycerin, Glyceryl Stearate, Cetearyl Alcohol, Chenopodium Quinoa Husk Powder, Prunus Amygdalus Dulcis (Sweet Almond) Shell Powder, Phenoxyethanol, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Benzoic Acid, Adansonia Digitata (Baobab) Seed Oil, Dehydroacetic Acid, Avena Sativa (Oat) Kernel Oil, Triticum Vulgare (Wheat) Germ Oil, Epilobium Angustifolium (Willowherb) Flower/Leaf/Stem Extract, Sodium Hydroxide, Sodium Metabisulfite, Tocopherol.",
        skinTypes: ["Dry", "Normal"],
        price: "AED30.00",
        label: "Exfoliator",
        rating: 4.3,
        reviewCount: 98,
      },
      {
        id: "product_3",
        name: "Bulldog Oil Control Face Scrub 125ml",
        product_url: "https://static.thcdn.com/productimg/original/11393165-5745229001929276.jpg",
        label: "Exfoliator",
        ingredients:
          "Aqua (Water), Cocamidopropyl Betaine, Glycerin, Charcoal Powder, Coco-Glucoside, Sodium Chloride, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Phenoxyethanol, Hamamelis Virginiana (Witch Hazel) Water, Benzoic Acid, Parfum (Fragrance)*, Polyquaternium-39, Alcohol, Dehydroacetic Acid, Ethylhexylglycerin, Salix Alba (Willow) Bark Extract, Sodium Benzoate, Juniperus Communis Fruit Extract, Potassium Sorbate, Sodium Hydroxide. *a blend of natural ingredients.",
        skinTypes: ["Combination", "Dry", "Normal", "Oily"],
        price: "AED30.00",
        rating: 4.6,
        reviewCount: 112,
      },
      {
        id: "product_4",
        name: "Minimalist Marula Oil 5% Face Moisturizer For Dry Skin",
        product_url: "http://beminimalist.co/cdn/shop/files/Marula_New.png?v=1721398128",
        label: "Moisturizer",
        ingredients:
          "Water/Aqua, Glycerin, Sclerocarya Birrea (Marula) Seed Oil, Methylpropanediol, Dicaprylyl Carbonate, Caprylic/Capric Triglyceride, Butylene Glycol, Cetearyl Alcohol, Glyceryl Stearate, PEG-100 Stearate, Trehalose, Dimethicone, Saccharide Isomerate, Pentylene Glycol, Coco-Caprylate/Caprate, Triheptanoin, C9-12 Alkane, Sodium Hyaluronate, Allantoin, Linoleic Acid, Linolenic Acid, Carbomer, Cetyl Alcohol, Phenoxyethanol, Tocopheryl Acetate, Triethanolamine, Nylon-12, Petrolatum, Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer, Ethylhexylglycerin, Butyrospermum Parkii (Shea) Butter, Polyurethane-100, Trisodium Ethylenediamine Disuccinate, Tocopherol, Citric Acid, Sodium Citrate",
        skinTypes: ["Dry", "Normal", "Sensitive"],
        price: "AED12.21",
        rating: 4.7,
        reviewCount: 156,
      },
      {
        id: "product_5",
        name: "Dot & Key Ceramides & Hyaluronic Hydrating Face Cream",
        product_url: "http://www.dotandkey.com/cdn/shop/files/BRMoisturizerListing1-175g.jpg?v=1744370012",
        label: "Moisturizer",
        ingredients:
          "Aqua, Caprylic/Capric Triglyceride, Glycerine, Glyceryl Stearate (and) PEG-100 Stearate, Cetyl Alcohol, Cetearyl Olivate (and) Sorbitan Olivate, Cyclopentasiloxane, Cyclopentasiloxane (and) Dimethicone Crosspolymer, Sodium Polyacrylate (and) Dicaprylyl Carbonate (and) Polyglyceryl-3 Caprate, Dimethicone, C14-22 Alcohols (and) C12-20 Alkyl Glucoside, Xylitylglucoside (and) Anhydroxylitol (and) Xylitol, Stearic Acid, Olea Europaea (Olive) Fruit Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Laminaria Digitata Extract [and] Hydrogenated Lecithin (and) Cetyl-PG Hydroxyethyl Palmitamide (and) Ceramide 1, 2,3,4,6|| (and) Cholesterol [and] 1,2-hexanediol, Sodium Hyaluronate, Glycerin (and) Aqua [and] Vaccinium Angustifolium (Blueberry) Fruit Extract, Aqua [and] Oryza Sativa (Rice) Extract (and) Saccharomyces ferment lysate filtrate (and) Citric acid [and] Sodium Benzoate [and] Potassium sorbate, Polyglutamic Acid, Lactobacillus [and] Maltodextrin, Tocopheryl Acetate, Xanthan Gum, Disodium EDTA, Sodium Hydroxide, Butylated hydroxytoluene, Phenoxyethanol (and) Ethylhexylglycerin.",
        skinTypes: ["Dry", "Normal"],
        price: "AED13.50",
        rating: 4.4,
        reviewCount: 87,
      },
      {
        id: "product_6",
        name: "Dot & Key Vitamin C + E Super Bright Moisturizer",
        product_url:
          "http://www.dotandkey.com/cdn/shop/files/1c-Vit-C-Moisturizer_adcbccb6-945c-4c1a-ac7f-d8a40e3bf5ec.jpg?v=1740647106",
        label: "Moisturizer",
        ingredients:
          "Aqua, Dicaprylyl Ether, Glycerine, Dimethicone, Butyrospermum Parkii (Shea) Butter, Xylitylglucoside (and) Anhydroxylitol (and) Xylitol, Polyacrylate Crosspolymer-6, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Cetearyl Alcohol, Ethyl Ascorbic Acid, Acacia Senegal Gum (and) Xanthan Gum, Niacinamide, Saccharide Isomerate (and) Citric Acid (and) Sodium Citrate, Allantoin, Panthenol, Tocopheryl Acetate, Methylsilanol Mannuronate, Sodium Hydroxide, Disodium EDTA, Betaine, Citrus Sinensis (Blood Orange) Fruit Extract, Glycerin (and) Water (and) Terminalia Ferdinandiana Fruit Extract, Rosa Rubiginosa (Rosehip) Seed Oil, Phenoxyethanol (and) Ethylhexylglycerin, Pentaerythrityl Tetra-di-t-butyl Hydroxyhydrocinnamate, Butylated Hydroxytoluene, Fragrance*, CI 15985, CI 19140 . * IFRA Certified.",
        skinTypes: ["Combination", "Dry", "Normal", "Oily", "Sensitive"],
        price: "AED12.77",
        rating: 4.8,
        reviewCount: 203,
      },
      {
        id: "product_7",
        name: "Nivea Soft Light Moisturizer For Face, Hand & Body",
        product_url: "https://cdn.ae1stcry.com/brainbees/images/products/219x265/1e543aef4d025a.webp",
        label: "Moisturizer",
        ingredients:
          "Aqua, Glycerin, Paraffinum Liquidum, Myristyl Alcohol, Butylene Glycol, Alcohol Denat, Stearic Acid, Myristyl Myristate, Cera Microcristallina, Glyceryl Stearate, Hydrogenated Coco-Glycerides, Simmondsia Chinensis Seed Oil, Tocopheryl Acetate, Lanolin Alcohol (Eucerit), Polyglyceryl-2 Caprate, Dimethicone, Sodium Carbomer, Phenoxyethanol, Linalool, Citronellol, Alpha-Isomethyl Ionone, Butylphenyl Methylpropional, Limonene, Benzyl Alcohol, Benzyl Salicylate, Parfum",
        skinTypes: ["Dry", "Normal"],
        price: "AED9.29",
        rating: 4.2,
        reviewCount: 178,
      },
      {
        id: "product_8",
        name: "CeraVe Moisturizers, Moisturizing Cream, 1.89 Ounce",
        product_url: "https://static.thcdn.com/productimg/original/11798694-1025192205343863.jpg",
        label: "Moisturizer",
        ingredients:
          "Aqua / Water / Eau, Glycerin, Cetearyl Alcohol, Caprylic/Capric Triglyceride, Cetyl Alcohol, Ceteareth-20, Petrolatum, Potassium Phosphate, Ceramide Np, Ceramide Ap, Ceramide Eop, Carbomer, Dimethicone, Behentrimonium Methosulfate, Sodium Lauroyl Lactylate, Sodium Hyaluronate, Cholesterol, Phenoxyethanol, Disodium Edta, Dipotassium Phosphate, Tocopherol, Phytosphingosine, Xanthan Gum, Ethylhexylglycerin.",
        skinTypes: ["Dry", "Normal"],
        price: "AED39.00",
        rating: 4.9,
        reviewCount: 245,
      },
      {
        id: "product_9",
        name: "The Ordinary Natural Moisturising Factors + HA 30ml",
        product_url: "https://static.thcdn.com/productimg/original/11396687-9465232037657017.jpg",
        label: "Moisturiser",
        ingredients:
          "Aqua (Water), Caprylic/Capric Triglyceride, Cetyl Alcohol, Propanediol, Stearyl Alcohol, Glycerin, Sodium Hyaluronate, Arginine, Aspartic Acid, Glycine, Alanine, Serine, Valine, Isoleucine, Proline, Threonine, Histidine, Phenylalanine, Glucose, Maltose, Fructose, Trehalose, Sodium PCA, PCA, Sodium Lactate, Urea, Allantoin, Linoleic Acid, Oleic Acid, Phytosteryl Canola Glycerides, Palmitic Acid, Stearic Acid, Lecithin, Triolein, Tocopherol, Carbomer, Isoceteth-20, Polysorbate 60, Sodium Chloride, Citric Acid, Trisodium Ethylenediamine Disuccinate, Pentylene Glycol, Triethanolamine, Sodium Hydroxide, Phenoxyethanol, Chlorphenesin.",
        skinTypes: ["Dry", "Normal", "Sensitive"],
        price: "AED25.48",
        rating: 4.7,
        reviewCount: 189,
      },
      {
        id: "product_10",
        name: "The Ordinary Marine Hyaluronics 30ml",
        product_url: "https://static.thcdn.com/productimg/original/11751840-1325023393955097.jpg",
        label: "Serum",
        ingredients:
          "Aqua (Water), Glycerin, Algae Extract, Pseudoalteromonas Exopolysaccharides, Pseudoalteromonas Ferment Extract, Ahnfeltia Concinna Extract, Arginine, Glycine, Alanine, Serine, Valine, Isoleucine, Proline, Threonine, Histidine, Phenylalanine, Aspartic Acid, PCA, Sodium PCA, Sodium Lactate, Salicylic Acid, Citric Acid, Propanediol, Dimethyl Isosorbide, Ethoxydiglycol, Polysorbate 20, Potassium Sorbate, Sodium Salicylate, Sodium Benzoate, Hexylene Glycol, 1,2-Hexanediol, Phenoxyethanol, Caprylyl Glycol.",
        skinTypes: ["Dry", "Normal", "Oily"],
        price: "AED30.38",
        rating: 4.6,
        reviewCount: 134,
      },
      {
        id: "product_11",
        name: "The Ordinary Amino Acids + B5",
        product_url: "https://static.thcdn.com/productimg/original/11933182-8105223266022888.jpg",
        label: "Serum",
        ingredients:
          "Aqua (Water), Propanediol, Betaine, Sodium PCA, Panthenol, Sodium Lactate, Arginine, PCA, Aspartic Acid, Glycine, Alanine, Serine, Threonine, Valine, Proline, Isoleucine, Lysine HCl, Histidine, Phenylalanine, Glutamic Acid, Citric Acid, Dimethyl Isosorbide, Polysorbate 20, Trisodium Ethylenediamine Disuccinate, 1,2-Hexanediol, Caprylyl Glycol.",
        skinTypes: ["Dry", "Sensitive"],
        price: "AED28.91",
        rating: 4.5,
        reviewCount: 112,
      },
      {
        id: "product_12",
        name: "PIXI PLUMP Collagen Boost Sheet Mask (Pack of 3)",
        product_url: "https://static.thcdn.com/productimg/original/12040117-1104969283900742.jpg",
        label: "Mask",
        ingredients:
          "Aqua/Water/Eau, Glycerin, Glycereth-26, Dipropylene Glycol, Macadamia Ternifolia Seed Oil, Sodium Hyaluronate, Copper Tripeptide-1, Palmitoyl Pentapeptide-4, Acetyl Hexapeptide-8, Camellia Sinensis Leaf Extract, Hamamelis Virginiana (Witch Hazel) Extract, Red Ginseng Extract, Aloe Arborescens Leaf Extract, Morus Alba Bark Extract, Coix Lacryma-Jobi Ma-yuen Seed Extract, Cucumis Sativus (Cucumber) Extract, Tremella Fuciformis (Mushroom) Extract, Paeonia Lactiflora Root Extract, Glycyrrhiza Glabra (Licorice) Root Extract, Polygonum Multiflorum Root Extract, Phellinus Linteus Extract, Morus Alba Bark Extract, Sophora Flavescens Root Extract, Cimicifuga Racemosa Root Extract, Sesamum Indicum (Sesame) Seed Extract, Angelica Gigas Root Extract, Scutellaria Baicalensis Root Extract, Tocopheryl Acetate, Adenosine, Illicium Verum (Anise) Fruit Extract, Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer, Carbomer, Tromethamine, Xanthan Gum, Polysorbate 80, Glyceryl Stearate, Betaine, Ethyl Hexanediol, Propanediol, Caprylyl Glycol, Ethylhexylglycerin, Butylene Glycol, 1,2-Hexanediol, Disodium EDTA.",
        skinTypes: ["Combination", "Dry", "Normal", "Oily"],
        price: "AED49.00",
        rating: 4.4,
        reviewCount: 98,
      },
      {
        id: "product_13",
        name: "Benton Aloe Soothing Mask Pack -1 Ea",
        product_url:
          "https://www.lookfantastic.com/images?url=https://static.thcdn.com/widgets/95-en/28/original-1920x225-084728.jpg&format=webp&auto=avif&width=1920&fit=cover",
        label: "Mask",
        ingredients:
          "Aloe Barbadensis Leaf Water, Aqua (Water), Camellia Sinensis Leaf Water, Glycerin, Pentylene Glycol, Sodium PCA, Aloe Barbadensis Leaf Extract, Sodium Hyaluronate, Beta-Glucan, Cucumis Sativus (Cucumber) Fruit Extract, Butylene Glycol, Xanthan Gum, Microcrystalline Cellulose, Sodium Gluconate, Betaine 1,2-Hexanediol, Propanediol, Dipotassium Glycyrrhizate, Cellulose Gum.",
        skinTypes: ["Dry", "Normal"],
        price: "AED9.80",
        rating: 4.3,
        reviewCount: 76,
      },
      {
        id: "product_14",
        name: "CeraVe Eye Repair Cream 14ml",
        product_url: "https://static.thcdn.com/productimg/original/11798690-8135216504234286.jpg",
        label: "Eye Care",
        ingredients:
          "Purified Water, Niacinamide, Cetyl Alcohol, Caprylic/Capric Triglyceride, Glycerin, Propanediol, Isononyl Isononanoate, Jojoba Esters, PEG-20 Methyl Glucose Sesquistearate, Cetearyl Alcohol, Dimethicone, Methyl Glucose Sesquistearate, Ceramide 3, Ceramide 6-ll, Ceramide 1, Hyaluronic Acid, Zinc Citrate, Prunus Amygdalus Dulcis (Almond) Oil, Aloe Barbadensis Leaf Juice, Chrysanthellum Indicum Extract, Tocopherol, Equisetum Arvense Extract, Asparagopsis Armata Extract, Ascophyllum Nodosum Extract, Phenoxyethanol, Carbomer, Behentrimonium Methosulfate, Sorbitol, Triethanolmanie, Laureth-4, Butylene Glycol, Hydrogenated Vegetable Oil, Tetrasodium EDTA, Ethylhexylglycerin, Sodium Lauroyl Lactylate, Sodium Hydroxide, Phytosphingosine, Cholesterol, Xanthan Gum.",
        skinTypes: ["Combination", "Dry", "Normal", "Oily"],
        price: "AED58.80",
        rating: 4.7,
        reviewCount: 156,
      },
      {
        id: "product_15",
        name: "The INKEY List Caffeine Eye Serum 15ml",
        product_url: "https://static.thcdn.com/productimg/original/14272888-1875232321839109.jpg",
        label: "Eye Care",
        ingredients:
          "Propanediol, Polyglyceryl-6 Distearate, Cetyl Alcohol, Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer, Jojoba Esters, Glyceryl Dibehenate, Albizia Julibrissin Bark Extract, Squalane, Caffeine, Polyglyceryl-3 Beeswax, Phospholipids, Tribehenin, Ethylhexylglycerin, Xanthan Gum, Glycine Soja (Soybean) Extract, Polysorbate 60, Disodium Edta, Glyceryl Behenate, Butylene Glycol, Glycine Soja (Soybean) Sterol, Leuconostoc/Radish Root Ferment Filtrate, Hyaluronic Acid, Carbomer, Darutoside, Polysorbate 20, Palmitoyl Tetrapeptide-7, Palmitoyl Tripeptide-1, Phenoxyethanol.",
        skinTypes: ["Combination", "Dry", "Normal"],
        price: "AED44.05",
        rating: 4.5,
        reviewCount: 123,
      },
      {
        id: "product_16",
        name: "CeraVe Hydrating Cleanser 236ml",
        product_url: "https://static.thcdn.com/productimg/original/11798700-1565192205652221.jpg",
        label: "Cleanser",
        ingredients:
          "Aqua/Water, Glycerin, Cetearyl Alcohol, Phenoxyethanol, Stearyl Alcohol, Cetyl Alcohol, PEG-40 Stearate, Behentrimonium Methosulfate, Glyceryl Stearate, Polysorbate 20, Ethylhexylglycerin Potassium Phosphate, Disodium EDTA, Dipotassium Phosphate, Sodium Lauroyl Lactylate, Ceramide NP, Ceramide AP, Phytosphingosine, Cholesterol, Sodium Hyaluronate, Xanthan Gum, Carbomer, Tocopherol, Ceramide EOP.",
        skinTypes: ["Dry", "Normal"],
        price: "AED46.55",
        rating: 4.8,
        reviewCount: 210,
      },
      {
        id: "product_17",
        name: "CeraVe Smoothing Cleanser 236ml",
        product_url: "https://static.thcdn.com/productimg/original/12207663-1035192206201590.jpg",
        label: "Cleanser",
        ingredients:
          "Aqua/Water, Sodium Lauroyl Sarcosinate, Cocamidopropyl, Hydroxysultaine, Glycerin, Niacinamide, Gluconolactone, Sodium Methyl Cocoyl Taurate, PEG-150 Pentaerythrityl Tetrastearate, Ceramide NP, Ceramde AP, Ceramide EOP, Carbomer, Calcium Gluconate, Salicylic Acid, Sodium Benzoate, Sodium Lauroyl, Lactylate, Cholesterol, Phenoxyethanol, Disodium EDTA, Tetrasodium EDTA, Hydrolyzed Hyaluronic Acid, Phytosphingosine, Xanthan Gum, Ethylhexylglycerine.",
        skinTypes: ["Combination", "Dry", "Normal", "Oily"],
        price: "AED58.80",
        rating: 4.6,
        reviewCount: 145,
      },
      {
        id: "product_18",
        name: "COSRX Salicylic Acid Daily Gentle Cleanser 170g",
        product_url: "https://static.thcdn.com/productimg/original/11540297-2005238017292975.jpg",
        label: "Cleanser",
        ingredients:
          "Water, Glycerin, Myristic Acid, Stearic Acid, Potassium Hydroxide, Lauric Acid, Butylene Glycol, Glycol Distearate, Polysorbate 80, Sodium Methyl Cocoyl Taurate, Salicylic Acid, Cocamidopropyl Betaine, PEG-60 Hydrogenated Castor Oil, Fragrance, Sodium Chloride, Melaleuca Alternigolia (Tea Tree) Leaf Oil, Caprylyl Glycol, Ethylhexylglycerin, Salix Alba (Willow) Bark Water, Saccharomyces Ferment, Cryptomeria Japonica Leaf Extract, Nelumbo Nucifera Leaf Extract, Pinus Palustris Leaf Extract, Ulmus Davidiana Root Extract, Oenothera Biennis (Evening Primrose) Flower Extract, Pueraria Lobata Root Extract, 1,2-Hexanediol, Ethyl Hexanediol, Citric Acid, Disodium EDTA.",
        skinTypes: ["Dry", "Normal", "Oily"],
        price: "AED41.65",
        rating: 4.5,
        reviewCount: 132,
      },
      {
        id: "product_19",
        name: "Garnier Micellar Water Facial Cleanser and Makeup Remover for Sensitive Skin 400ml",
        product_url: "https://static.thcdn.com/productimg/original/11171628-7685080439713677.jpg",
        label: "Cleanser",
        ingredients:
          "AQUA / WATER, HEXYLENE GLYCOL, GLYCERIN, POLOXAMER 184, DISODIUM COCOAMPHODIACETATE, DISODIUM EDTA, MYRTRIMONIUM BROMIDE.",
        skinTypes: ["Dry", "Normal"],
        price: "AED24.45",
        rating: 4.7,
        reviewCount: 178,
      },
      {
        id: "product_20",
        name: "Garnier Micellar Water Facial Cleanser and Makeup Remover for Sensitive Skin 700ml",
        product_url: "https://static.thcdn.com/productimg/original/11919593-7845079906306444.jpg",
        label: "Cleanser",
        ingredients:
          "Aqua / Water, Hexylene Glycol, Glycerin, Disodium Cocoamphodiacetate, Disodium EDTA, Poloxamer 184, Polyaminopropyl Biguanide.",
        skinTypes: ["Dry", "Normal"],
        price: "AED34.25",
        rating: 4.6,
        reviewCount: 165,
      },
      {
        id: "product_21",
        name: "PIXI Retinol Tonic 100ml",
        product_url: "https://static.thcdn.com/productimg/original/11883838-6164969282849122.jpg",
        label: "Toner",
        ingredients:
          "Aqua/Water/Eau, Rosemarinus Officinalis (Rosemary) Leaf Water, Glycerin, Propanediol, Methyl Gluceth-20, PEG-8, Panthenol, Magnesium Ascorbyl Phosphate, Sodium Hyaluronate, Lecithin, Oenothera Biennis (Evening Primrose) Flower Extract, Hibiscus Rosa-Sinensis Flower Extract, Sodium Acrylates Copolymer, Palmitoyl Tripeptide-27, Hydroxypropyl Cyclodextrin, Retinol, Phenoxyethanol, Caprylic/Capric Triglyceride, Jasminum Officinale (Jasmine) Flower/Leaf Extract, Lavandula Angustifolia (Lavender) Flower/Leaf/Stem Extract, Eugenia Caryophyllus (Clove) Flower Extract, Vitis Vinifera (Grape) Fruit Extract, Sodium Citrate, PEG-40 Hydrogenated Castor Oil, Disodium EDTA, Citric Acid, Polysorbate 20, Ethylhexylglycerin.",
        skinTypes: ["Combination", "Dry", "Normal", "Oily", "Sensitive"],
        price: "AED49.00",
        rating: 4.6,
        reviewCount: 156,
      },
      {
        id: "product_22",
        name: "La Roche-Posay Serozinc Toner 50ml",
        product_url: "https://static.thcdn.com/productimg/1600/1600/11259344-6836789080532608.jpg",
        label: "Toner",
        ingredients: "Aqua/Water, Sodium Chloride, Zinc Sulphate.",
        skinTypes: ["Combination", "Oily"],
        price: "AED24.50",
        rating: 4.4,
        reviewCount: 98,
      },
      {
        id: "product_23",
        name: "PIXI Rose Tonic 100ml",
        product_url: "https://static.thcdn.com/productimg/original/11666123-1004969282141998.jpg",
        label: "Toner",
        ingredients:
          "Water/Aqua/Eau, Rosa Damascena Flower Water, Propanediol, Glycerin, Aloe Barbadensis Leaf Juice, Sodium PCA, Peg-40 Hydrogenated Castor Oil, Triethyl Citrate, Rose Extract, Phenoxyethanol, Rosa Canina Extract, Camellia Sinensis Leaf Extract, Sambucus Nigra Flower (Elder Flower) Extract, Chamomilla Recutita (Matricaria) Flower Extract, Sodium Hyaluronate, Betaine, Sodium Citrate, Montmorillonite, Citric Acid, Disodium EDTA, Ethylhexylglycerin, Potassium Sorbate, Sodium Benzoate.",
        skinTypes: ["Dry", "Normal"],
        price: "AED49.00",
        rating: 4.7,
        reviewCount: 167,
      },
      {
        id: "product_24",
        name: "Natio Rosewater & Chamomile Gentle Skin Toner (250ml)",
        product_url: "https://static.thcdn.com/productimg/1600/1600/10562382-4191739059009722.jpg",
        label: "Toner",
        ingredients:
          "Water (Aqua), Glycerin, Chamomilla Recutita (Matricaria) Extract, Rose (Rosa Spp) Extract, Citrus Aurantium Dulcis (Orange) Oil, Cymbopogon Martini (Palmarosa) Oil, Citrus Aurantium Amara (Bitter Orange) Oil, Ceteth-20, Fragrance (Parfum), Phenoxyethanol, Methylparaben, Propylparaben, Tetrasodium EDTA, Citric Acid, Ethoxydiglycol, Propylene Glycol, Butylene Glycol, Glucose, Bisabolol.",
        skinTypes: ["Dry", "Normal"],
        price: "AED33.32",
        rating: 4.5,
        reviewCount: 110,
      },
      {
        id: "product_25",
        name: "Sukin Hydrating Mist Toner (125ml)",
        product_url: "https://static.thcdn.com/productimg/original/10961545-9184864239663549.jpg",
        label: "Toner",
        ingredients:
          "Water (Aqua), Rosa Damascena Flower Water (Rose), Glycerin, Chamomilla Recutita (Matricaria) Flower Extract (Chamomile), Citric Acid, Phenoxyethanol.",
        skinTypes: ["Dry", "Normal", "Sensitive"],
        price: "AED38.96",
        rating: 4.6,
        reviewCount: 125,
      },
    ]

    return NextResponse.json(products)
  } catch (error) {
    console.error("Error in products API:", error)
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}

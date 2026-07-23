export const PRODUCTS = [
  {
    id: "duropedic-posture-perfect",
    name: "Duropedic Posture Perfect",
    category: "mattresses",
    subcategory: "duropedic",
    tagline: "India's #1 Doctor Recommended Orthopedic Mattress",
    badge: "Doctor Recommended",
    rating: 4.9,
    reviewsCount: 3420,
    basePrice: 18499,
    originalPrice: 24999,
    discountPercent: 26,
    image: "/images/ortho_mattress.jpg",
    firmness: "Firm (Orthopedic Support)",
    firmnessScore: 8,
    warranty: "10 Years",
    trialDays: 100,
    description: "Engineered with 5-Zone Full Body Support technology tested and recommended by the National Health Academy. Designed to align your spine perfectly and alleviate chronic back pain.",
    highlights: [
      "5-Zone Orthopedic Support Foam",
      "Tested & Recommended by National Health Academy",
      "Anti-Microbial Fabric Treatment",
      "Zero Motion Transfer",
      "100 Nights Free Trial"
    ],
    sizes: [
      { label: "Single (72 x 36 in)", priceMultiplier: 0.7 },
      { label: "Queen (72 x 60 in)", priceMultiplier: 1.0 },
      { label: "King (72 x 72 in)", priceMultiplier: 1.25 },
      { label: "Custom Size", priceMultiplier: 1.35 }
    ],
    thicknesses: ["5 Inch", "6 Inch", "8 Inch"],
    layers: [
      { title: "Anti-Microbial Knitted Fabric", desc: "Hypoallergenic breathable top fabric treated with Anti-Dustmite technology." },
      { title: "Adaptative Memory Foam", desc: "Contours to your body curves to eliminate pressure points." },
      { title: "5-Zone Support Layer", desc: "Targeted support for head, shoulders, lower back, knees, and ankles." },
      { title: "High Resilience Base Foam", desc: "Provides high durability and prevents mattress sagging over time." }
    ]
  },
  {
    id: "airboost-610-ai-pro",
    name: "Airboost 6.10 AI Pro",
    category: "mattresses",
    subcategory: "airboost",
    tagline: "Smart Airflow & Adjustable Firmness Tech",
    badge: "New Launch",
    rating: 4.8,
    reviewsCount: 890,
    basePrice: 22999,
    originalPrice: 31999,
    discountPercent: 28,
    image: "/images/ortho_mattress.jpg",
    firmness: "Medium Firm (Breathable)",
    firmnessScore: 6.5,
    warranty: "10 Years",
    trialDays: 100,
    description: "Features high-breathability Airboost cell technology that enhances airflow by 4x, keeping you cool all night while delivering optimal spinal alignment.",
    highlights: [
      "4x Extra Airflow Breathable Cell Structure",
      "Cooling Phase-Change Fabric",
      "Independent Pocket Springs",
      "Hypoallergenic Shield"
    ],
    sizes: [
      { label: "Single (72 x 36 in)", priceMultiplier: 0.7 },
      { label: "Queen (72 x 60 in)", priceMultiplier: 1.0 },
      { label: "King (72 x 72 in)", priceMultiplier: 1.25 }
    ],
    thicknesses: ["6 Inch", "8 Inch", "10 Inch"],
    layers: [
      { title: "Cool-Touch Ice Fabric", desc: "Instant cooling surface temperature reduction by up to 3°C." },
      { title: "Airboost Open-Cell Foam", desc: "Maximum ventilation foam structure preventing heat retention." },
      { title: "3-Zone Pocket Spring Core", desc: "Independent pocket coils preventing partner sleep disturbance." }
    ]
  },
  {
    id: "livein-rollpack-mattress",
    name: "LiveIn Bed-in-a-Box Mattress",
    category: "mattresses",
    subcategory: "livein",
    tagline: "Unroll Comfort in Minutes - Memory Foam Comfort",
    badge: "Best Seller",
    rating: 4.8,
    reviewsCount: 5210,
    basePrice: 9999,
    originalPrice: 15499,
    discountPercent: 35,
    image: "/images/ortho_mattress.jpg",
    firmness: "Medium Soft (Plush Hug)",
    firmnessScore: 5.5,
    warranty: "10 Years",
    trialDays: 100,
    description: "Delivered in a compact vacuum-sealed box. Easy to set up - unbox, unroll, and watch it expand into a luxurious memory foam mattress.",
    highlights: [
      "Vacuum Packed Bed-in-a-Box",
      "Triple Anti-Microbial Shield",
      "Pressure Relief Memory Foam",
      "100 Nights Risk-Free Trial"
    ],
    sizes: [
      { label: "Single (72 x 36 in)", priceMultiplier: 0.7 },
      { label: "Queen (72 x 60 in)", priceMultiplier: 1.0 },
      { label: "King (72 x 72 in)", priceMultiplier: 1.25 }
    ],
    thicknesses: ["6 Inch", "8 Inch"],
    layers: [
      { title: "Zippered Washable Cover", desc: "Easy removal for machine washing." },
      { title: "Pressure Relief Memory Foam", desc: "Sinks smoothly to relieve body stress." },
      { title: "High-Density Support Core", desc: "Ensures longevity and shape retention." }
    ]
  },
  {
    id: "avalon-motorized-recliner",
    name: "Avalon Motorized Electric Recliner",
    category: "recliners",
    subcategory: "recliners",
    tagline: "Ergonomic Power Recliner with USB Charging",
    badge: "Luxury Comfort",
    rating: 4.95,
    reviewsCount: 1140,
    basePrice: 28999,
    originalPrice: 42999,
    discountPercent: 32,
    image: "/images/recliner.jpg",
    firmness: "Plush Plush Ergonomic",
    firmnessScore: 4,
    warranty: "3 Years Motor / 5 Years Frame",
    trialDays: 30,
    description: "Experience effortless electric reclining with smooth motor operation, integrated USB fast charging port, and extra lumbar cushioning for ultimate relaxation.",
    highlights: [
      "One-Touch Smooth Electric Recline",
      "Built-in USB Charging Port",
      "High Resilient Moulded Foam",
      "Heavy-Duty German Steel Mechanism",
      "Stain-Resistant Premium Fabric"
    ],
    sizes: [
      { label: "Standard Single Seater", priceMultiplier: 1.0 }
    ],
    thicknesses: ["Standard Comfort Fit"],
    layers: [
      { title: "Breathable Premium Upholstery", desc: "Soft touch stain-resistant premium weave." },
      { title: "High Resilient Pocket Cushion", desc: "Dual layer pocket spring and foam support." },
      { title: "Motorized Steel Recline Mechanism", desc: "German engineered silent electric motor." }
    ]
  },
  {
    id: "haven-3seater-sofa",
    name: "Haven 3-Seater Upholstered Sofa",
    category: "sofas",
    subcategory: "sofas",
    tagline: "Modern Minimalist Living Room Sofa",
    badge: "Top Rated",
    rating: 4.7,
    reviewsCount: 940,
    basePrice: 24999,
    originalPrice: 36999,
    discountPercent: 32,
    image: "/images/sofa.jpg",
    firmness: "Medium Comfort",
    firmnessScore: 6,
    warranty: "5 Years",
    trialDays: 14,
    description: "Crafted with solid Sheesham wood frame and high-density Duroflex foam cushions. Designed for timeless elegance and cozy everyday living.",
    highlights: [
      "Solid Hardwood Structure",
      "High Density Sag-Free Cushioning",
      "Easy Clean Stain-Resistant Fabric",
      "Includes 2 Complementary Accent Pillows"
    ],
    sizes: [
      { label: "2-Seater", priceMultiplier: 0.8 },
      { label: "3-Seater", priceMultiplier: 1.0 },
      { label: "L-Shape Sectional", priceMultiplier: 1.5 }
    ],
    thicknesses: ["Standard"],
    layers: [
      { title: "Treated Hardwood Frame", desc: "Termite resistant solid wood frame." },
      { title: "Multi-Density Duroflex Foam", desc: "Combines plush top layer with supportive base." }
    ]
  },
  {
    id: "duropedic-contour-pillow",
    name: "Duropedic Ergonomic Memory Foam Pillow",
    category: "pillows",
    subcategory: "pillows",
    tagline: "Cervical Neck Support & Orthopedic Alignment",
    badge: "Doctor Approved",
    rating: 4.85,
    reviewsCount: 2890,
    basePrice: 1999,
    originalPrice: 2999,
    discountPercent: 33,
    image: "/images/pillows.jpg",
    firmness: "Medium Firm Neck Contour",
    firmnessScore: 7,
    warranty: "1 Year",
    trialDays: 14,
    description: "Specially contoured to support the natural curve of your neck and head. Reduces neck stiffness, headaches, and shoulder tension.",
    highlights: [
      "Dual Height Cervical Contour Design",
      "100% High Density Memory Foam",
      "Removable Cool-Touch Zipper Cover",
      "Ideal for Back & Side Sleepers"
    ],
    sizes: [
      { label: "Standard Pack of 1", priceMultiplier: 1.0 },
      { label: "Twin Pack of 2 (Save 15%)", priceMultiplier: 1.7 }
    ],
    thicknesses: ["Standard Contour"],
    layers: [
      { title: "Cool-Knit Cover", desc: "Machine washable breathable cover." },
      { title: "Visco-Elastic Memory Foam", desc: "Adapts precisely to head weight and posture." }
    ]
  }
];

export const CATEGORIES = [
  { id: "all", name: "All Products", icon: "Grid" },
  { id: "mattresses", name: "Mattresses", icon: "Bed" },
  { id: "recliners", name: "Recliners", icon: "Armchair" },
  { id: "sofas", name: "Sofas & Seating", icon: "Sofa" },
  { id: "pillows", name: "Pillows & Accessories", icon: "Sparkles" }
];

export const SLEEP_QUIZ_QUESTIONS = [
  {
    id: "user_type",
    question: "Who are you buying this mattress for?",
    options: [
      { label: "Myself / Spouse", icon: "User", tag: "Adult" },
      { label: "Parents / Elderly", icon: "HeartPulse", tag: "Senior" },
      { label: "Kids / Teenager", icon: "Smile", tag: "Kids" },
      { label: "Guest Room", icon: "Home", tag: "Guest" }
    ]
  },
  {
    id: "primary_need",
    question: "What is your main comfort priority?",
    options: [
      { label: "Back Pain & Spine Relief", icon: "Stethoscope", recommendedSubcategory: "duropedic" },
      { label: "Cooling & Hot Sleeper Protection", icon: "Wind", recommendedSubcategory: "airboost" },
      { label: "Convenience & Bed-in-a-Box", icon: "Box", recommendedSubcategory: "livein" },
      { label: "Luxurious Plush Feel", icon: "Sparkles", recommendedSubcategory: "airboost" }
    ]
  },
  {
    id: "sleeping_position",
    question: "What is your primary sleeping position?",
    options: [
      { label: "Back Sleeper", icon: "UserCheck" },
      { label: "Side Sleeper", icon: "Moon" },
      { label: "Stomach Sleeper", icon: "Sun" },
      { label: "Combination Sleeper", icon: "RotateCw" }
    ]
  },
  {
    id: "firmness_preference",
    question: "What level of mattress firmness do you prefer?",
    options: [
      { label: "Firm Orthopedic (Doctor Recommended)", value: "Firm (Orthopedic Support)" },
      { label: "Medium Firm (Balanced Support)", value: "Medium Firm (Breathable)" },
      { label: "Soft & Plush (Cloud Like)", value: "Medium Soft (Plush Hug)" }
    ]
  }
];

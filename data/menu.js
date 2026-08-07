export const MENU_CATEGORIES = [
  "Signature",
  "Pizza",
  "Shawarma",
  "Burgers",
  "BBQ",
  "Karahi",
  "Rice",
  "Starters",
  "Desserts",
];

export const MENU_ITEMS = [
  // Pizza
  { id: "p1", name: "Malai Raja Pizza", desc: "Signature creamy mayo-swirl with premium chicken", price: 1380, image: "/assets/malia%20raaja.webp", category: "Pizza", signature: true },
  { id: "p2", name: "Pizza Flavourz Special", desc: "Our house special with spiral mayo drizzle", price: 1250, image: "/assets/flavours%20special%20pizza.PNG", category: "Pizza", signature: true },
  { id: "p3", name: "Thin Crust Pizza", desc: "Crispy thin crust with mayo drizzle", price: 1200, image: "/assets/thin.webp", category: "Pizza", signature: true },
  { id: "p4", name: "Crazy Crust Pizza", desc: "Heavily filled with cheese and chicken", price: 1320, category: "Pizza", signature: true },
  { id: "p5", name: "Cheese Pizza", desc: "Pure mozzarella delight", price: 800, category: "Pizza", isVeg: true },
  { id: "p6", name: "Pizza Vegetarian", desc: "Fresh vegetables, olives and mushrooms", price: 870, category: "Pizza", isVeg: true },
  { id: "p7", name: "Pizza Fajita", desc: "Chicken, bell pepper, and onion with fajita sauce", price: 1200, category: "Pizza" },
  { id: "p8", name: "Pizza B.B.Q", desc: "Smoky BBQ sauce with tender chicken", price: 1200, category: "Pizza" },
  // Burgers
  { id: "b1", name: "Zinger Burger", desc: "Crispy chicken fillet with cheese and sesame bun", price: 430, image: "/assets/zinger%20burger.webp", category: "Burgers", signature: true },
  { id: "b2", name: "Double Decker", desc: "Two crispy fillets with extra cheese", price: 680, category: "Burgers" },
  { id: "b3", name: "Chicken Hot Shot", desc: "The ultimate gourmet chicken burger", price: 800, category: "Burgers" },
  // Shawarma
  { id: "s1", name: "Zinger Shawarma", desc: "Best shawarma in Kamalia with crispy zinger", price: 430, image: "/assets/zinger%20swarma.jpg", category: "Shawarma", signature: true },
  { id: "s2", name: "Supreme Shawarma", desc: "Loaded with meat and custom sauces", price: 600, category: "Shawarma", signature: true },
  { id: "s3", name: "Chicken Shawarma", desc: "Classic Kamalia-style chicken shawarma", price: 240, image: "/assets/chicken%20swarma.webp", category: "Shawarma" },
  // BBQ
  { id: "bbq1", name: "Chicken Tikka Skewers", desc: "Served on slate with lemon and rosemary", price: 400, image: "/assets/bbq%20chicken.jpg", category: "BBQ", signature: true },
  { id: "bbq2", name: "Chicken Malai Boti", desc: "12 pieces of creamy, melt-in-mouth chicken", price: 1220, category: "BBQ", signature: true },
  { id: "bbq3", name: "Flavourz BBQ Platter", desc: "24-piece signature platter", price: 2340, category: "BBQ" },
  // Karahi
  { id: "k1", name: "White Chicken Karahi", desc: "Creamy white gravy, mildly spiced", price: 1150, category: "Karahi", signature: true },
  { id: "k2", name: "Chicken Karahi", desc: "Traditional red karahi", price: 970, category: "Karahi", signature: true },
  { id: "k3", name: "Mutton Karahi", desc: "Rich, slow-cooked mutton karahi", price: 2050, category: "Karahi" },
  // Rice
  { id: "r1", name: "Special Chicken Biryani", desc: "Aromatic basmati rice with chicken", price: 420, category: "Rice" },
  { id: "r2", name: "Mutton Pulao", desc: "Rich mutton broth pulao", price: 620, category: "Rice" },
  { id: "r3", name: "Jungli Pulao", desc: "Hearty mixed meat pulao", price: 650, category: "Rice" },
  // Starters
  { id: "st1", name: "Lounge Broast", desc: "Crispy fried chicken (quarter: 1 leg, 1 thigh, roll, fries)", price: 749, image: "/assets/chicken.webp", category: "Starters", signature: true },
  { id: "st2", name: "Chicken Pakora", desc: "Spiced batter-fried chicken bites", price: 900, category: "Starters" },
  { id: "st3", name: "Hot Wings", desc: "12 pieces of fiery hot wings", price: 750, category: "Starters" },
  // Desserts
  { id: "d1", name: "Custom Cakes & Desserts", desc: "Freshly baked cakes and chilled shakes from our café display", price: 500, image: "/assets/custom%20cakes.PNG", category: "Desserts", signature: true },
];

/**
 * Curated, shoppable recipes. Ingredients are referenced by catalogue slug
 * (the English product slugs), so "Add all ingredients" can pull the real
 * product ids and stock from the shop API.
 */
export type RecipeIngredient = {
  slug: string;
  qty: number;
  unit: string;
};

export type Recipe = {
  id: string;
  name: string;
  description: string;
  servings: number;
  timeMinutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  ingredients: RecipeIngredient[];
  steps: string[];
};

export const RECIPES: Recipe[] = [
  {
    id: "chicken-biryani",
    name: "Chicken Biryani",
    description: "Fragrant chicken layered over saffron basmati rice with onion, garlic and ginger.",
    servings: 4,
    timeMinutes: 45,
    difficulty: "Medium",
    ingredients: [
      { slug: "chicken-breast", qty: 500, unit: "g" },
      { slug: "sona-masuri-rice", qty: 500, unit: "g" },
      { slug: "red-onion", qty: 1, unit: "pcs" },
      { slug: "garlic", qty: 4, unit: "cloves" },
      { slug: "ginger", qty: 1, unit: "inch" },
    ],
    steps: [
      "Fry the chicken with onion, garlic and ginger until browned.",
      "Parboil the rice with salt; layer with the chicken and steam 20 minutes.",
      "Garnish with the remaining green chilies and serve.",
    ],
  },
  {
    id: "mutton-curry",
    name: "Mutton Curry",
    description: "Slow-cooked mutton with onion, garlic and ginger, served with rice.",
    servings: 4,
    timeMinutes: 50,
    difficulty: "Medium",
    ingredients: [
      { slug: "mutton-khashi", qty: 500, unit: "g" },
      { slug: "sona-masuri-rice", qty: 500, unit: "g" },
      { slug: "red-onion", qty: 1, unit: "pcs" },
      { slug: "garlic", qty: 4, unit: "cloves" },
    ],
    steps: [
      "Brown the mutton, then soften the onion, garlic and ginger.",
      "Simmer with spices until the meat is tender.",
      "Serve with rice.",
    ],
  },
  {
    id: "hilsha-rice",
    name: "Hilsha & Rice",
    description: "Padma hilsha fish steamed with rice, onion and green chilies.",
    servings: 4,
    timeMinutes: 55,
    difficulty: "Medium",
    ingredients: [
      { slug: "padma-hilsha-fish", qty: 500, unit: "g" },
      { slug: "aromatic-rice", qty: 500, unit: "g" },
      { slug: "red-onion", qty: 1, unit: "pcs" },
      { slug: "green-chilies", qty: 10, unit: "pcs" },
    ],
    steps: [
      "Layer the fish with rice and onion in a pot; steam until done.",
      "Rest 5 minutes, then serve hot.",
    ],
  },
  {
    id: "lentil-soup",
    name: "Lentil Soup with Bread",
    description: "Yellow lentil soup with onion and green chilies, with bread on the side.",
    servings: 4,
    timeMinutes: 30,
    difficulty: "Easy",
    ingredients: [
      { slug: "red-lentils-masoor-dal", qty: 200, unit: "g" },
      { slug: "country-bread-loaf", qty: 2, unit: "loaves" },
      { slug: "red-onion", qty: 1, unit: "pcs" },
      { slug: "green-chilies", qty: 5, unit: "pcs" },
    ],
    steps: [
      "Simmer the lentils with onion until soft.",
      "Season with green chilies and serve with bread.",
    ],
  },
  {
    id: "veg-rice-bowl",
    name: "Vegetable Rice Bowl",
    description: "Seasonal vegetables over rice — quick, light and full of flavour.",
    servings: 4,
    timeMinutes: 25,
    difficulty: "Easy",
    ingredients: [
      { slug: "mixed-seasonal-vegetables", qty: 500, unit: "g" },
      { slug: "aromatic-rice", qty: 500, unit: "g" },
      { slug: "carrot", qty: 1, unit: "1 kg" },
    ],
    steps: [
      "Cook the rice; steam or stir-fry the vegetables.",
      "Combine and season with a pinch of salt.",
    ],
  },
  {
    id: "beef-curry",
    name: "Beef Curry",
    description: "Tender beef with onion, garlic and ginger, with rice.",
    servings: 4,
    timeMinutes: 55,
    difficulty: "Medium",
    ingredients: [
      { slug: "beef-premium-cut", qty: 500, unit: "g" },
      { slug: "sona-masuri-rice", qty: 500, unit: "g" },
      { slug: "red-onion", qty: 1, unit: "pcs" },
      { slug: "garlic", qty: 4, unit: "cloves" },
      { slug: "ginger", qty: 1, unit: "inch" },
    ],
    steps: [
      "Brown the beef, then soften the onion, garlic and ginger.",
      "Simmer until the beef is tender.",
      "Serve with rice.",
    ],
  },
];

/** Scale an ingredient quantity for a different number of servings. */
export function scaleQty(baseQty: number, baseServings: number, servings: number): number {
  if (servings <= 0) return baseQty;
  return Math.max(1, Math.round((baseQty * servings) / baseServings));
}

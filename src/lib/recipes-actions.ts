import { addToCart } from "./cart-api";
import type { Product } from "./catalog";
import type { Recipe } from "./recipes";
import { scaleQty } from "./recipes";

export type RecipeAddResult = {
  added: number;
  skipped: { name: string; reason: string }[];
};

/**
 * "Add all ingredients": add every recipe ingredient to the basket at the
 * scaled quantity, skipping unavailable or out-of-stock products (the same
 * tolerant behaviour as the buy-again / saved-list bulk adds).
 */
export async function addRecipeToCart(
  recipe: Recipe,
  servings: number,
  products: Map<string, Product | null>,
): Promise<RecipeAddResult> {
  const result: RecipeAddResult = { added: 0, skipped: [] };
  for (const ingredient of recipe.ingredients) {
    const product = products.get(ingredient.slug) ?? null;
    if (!product) {
      result.skipped.push({ name: ingredient.slug, reason: "Product not found." });
      continue;
    }
    if (product.status !== "active" || product.stock <= 0) {
      result.skipped.push({ name: product.name, reason: "Unavailable or out of stock." });
      continue;
    }
    const qty = scaleQty(ingredient.qty, recipe.servings, servings);
    try {
      await addToCart(product.id, qty);
      result.added += 1;
    } catch (error) {
      result.skipped.push({
        name: product.name,
        reason: error instanceof Error ? error.message : "Could not add.",
      });
    }
  }
  return result;
}

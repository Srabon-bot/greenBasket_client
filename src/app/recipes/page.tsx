import type { Metadata } from "next";
import { serverApiUrl } from "@/lib/server-api";
import { RECIPES } from "@/lib/recipes";
import type { Product } from "@/lib/catalog";
import { RecipeCard } from "@/components/customer/RecipeCard";

export const metadata: Metadata = { title: "Recipes" };

async function fetchProductBySlug(slug: string): Promise<Product | null> {
  try {
    const res = await fetch(`${serverApiUrl()}/api/products/${encodeURIComponent(slug)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return null;
    return (await res.json()) as Product;
  } catch {
    return null;
  }
}

export default async function RecipesPage() {
  const slugs = [...new Set(RECIPES.flatMap((recipe) => recipe.ingredients.map((i) => i.slug)))];
  const products = await Promise.all(slugs.map((slug) => fetchProductBySlug(slug)));
  const productMap = new Map<string, Product | null>();
  slugs.forEach((slug, index) => productMap.set(slug, products[index]));

  return (
    <main className="page wrap">
      <header className="shop-head">
        <p className="sign-kicker">Curated meals</p>
        <h1>Shoppable recipes</h1>
        <p className="muted">
          Six bazaar-style recipes from our catalogue — scale the servings and add every
          ingredient to your basket in one tap.
        </p>
      </header>
      <div className="dash-stack">
        {RECIPES.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} products={productMap} />
        ))}
      </div>
    </main>
  );
}

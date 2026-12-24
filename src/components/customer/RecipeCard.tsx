"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Recipe } from "@/lib/recipes";
import type { Product } from "@/lib/catalog";
import { addRecipeToCart, type RecipeAddResult } from "@/lib/recipes-actions";
import { scaleQty } from "@/lib/recipes";

/**
 * One curated recipe: ingredient list at the chosen servings, a servings
 * scaler and an "Add all ingredients" button (tolerant bulk add).
 */
export function RecipeCard({ recipe, products }: { recipe: Recipe; products: Map<string, Product | null> }) {
  const [servings, setServings] = useState(recipe.servings);
  const [busy, setBusy] = useState(false);

  function changeServings(delta: number) {
    setServings((current) => Math.min(12, Math.max(1, current + delta)));
  }

  async function addAll() {
    setBusy(true);
    try {
      const result = await addRecipeToCart(recipe, servings, products);
      if (result.added === 0) {
        toast.error("Nothing could be added", {
          description: "These ingredients are currently unavailable or out of stock.",
        });
      } else {
        toast.success(`“${recipe.name}” ingredients added`, {
          description: `${result.added} item${result.added === 1 ? "" : "s"} added to your basket.`,
        });
        if (result.skipped.length > 0) {
          toast.warning("Some ingredients were skipped", {
            description: result.skipped.map((s) => `${s.name}: ${s.reason}`).join("; "),
          });
        }
      }
    } catch (error) {
      toast.error("Could not add the recipe", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel" aria-labelledby={`recipe-${recipe.id}`}>
      <div className="section-head">
        <div>
          <h2 id={`recipe-${recipe.id}`} style={{ margin: 0 }}>{recipe.name}</h2>
          <p className="muted" style={{ margin: "4px 0 0", fontSize: 14 }}>
            {recipe.description}
          </p>
        </div>
        <div className="row-actions">
          <span className="muted" style={{ fontSize: 14 }}>Serves {servings}</span>
          <button type="button" className="btn btn-line" onClick={() => changeServings(-1)} disabled={servings <= 1}>−</button>
          <button type="button" className="btn btn-line" onClick={() => changeServings(1)} disabled={servings >= 12}>+</button>
        </div>
      </div>
      <p className="muted" style={{ margin: "8px 0 0", fontSize: 14 }}>
        About {recipe.timeMinutes} minutes · {recipe.difficulty}
      </p>
      <ul className="order-lines">
        {recipe.ingredients.map((ingredient) => {
          const product = products.get(ingredient.slug) ?? null;
          const qty = scaleQty(ingredient.qty, recipe.servings, servings);
          return (
            <li key={ingredient.slug} className="order-line">
              <div>
                <b>{product?.name ?? ingredient.slug}</b>
                <p className="muted" style={{ margin: 0, fontSize: 14 }}>
                  ×{qty} {ingredient.unit}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      <ol className="order-events">
        {recipe.steps.map((step, index) => (
          <li key={index}>
            <b>{index + 1}.</b> {step}
          </li>
        ))}
      </ol>
      <button type="button" className="btn btn-solid" onClick={() => void addAll()} disabled={busy}>
        {busy ? "Adding…" : "Add all ingredients"}
      </button>
    </section>
  );
}

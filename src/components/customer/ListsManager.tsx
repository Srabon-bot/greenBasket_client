"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import {
  addListToCart,
  bulkAddMessage,
  createListFromCart,
  deleteSavedList,
  type SavedList,
} from "@/lib/lists-api";

/** Saved bazar lists: save the current basket, rebuild it later, delete it. */
export function ListsManager({ initialLists }: { initialLists: SavedList[] }) {
  const router = useRouter();
  const [lists, setLists] = useState(initialLists);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  async function saveCart() {
    const trimmed = name.trim();
    if (!trimmed) {
      toast.error("Give your list a name first.");
      return;
    }
    setBusy(true);
    try {
      const created = await createListFromCart(trimmed);
      setLists((prev) => [created, ...prev]);
      setName("");
      toast.success(`Saved “${created.name}”`, {
        description: `${created.itemCount} item${created.itemCount === 1 ? "" : "s"} saved from your basket.`,
      });
    } catch (error) {
      toast.error("Could not save this list", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function addToCart(list: SavedList) {
    setBusy(true);
    try {
      const result = await addListToCart(list.id);
      if (result.added === 0) {
        toast.error("Nothing could be added", {
          description: "These items are currently unavailable or out of stock.",
        });
      } else {
        toast.success(`“${list.name}” added to your basket`, { description: bulkAddMessage(result) });
      }
      router.refresh();
    } catch (error) {
      toast.error("Could not add this list", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function remove(list: SavedList) {
    setBusy(true);
    try {
      await deleteSavedList(list.id);
      setLists((prev) => prev.filter((entry) => entry.id !== list.id));
      toast.success(`Deleted “${list.name}”`);
    } catch (error) {
      toast.error("Could not delete this list", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="dash-stack">
      <section className="panel" aria-labelledby="save-cart-title">
        <h2 id="save-cart-title">Save your current basket</h2>
        <p className="muted" style={{ marginTop: 0 }}>
          Name it (for example “Friday bazar”) and rebuild it in one tap next time — prices and
          stock are re-checked when you add it back.
        </p>
        <form
          className="filter-search"
          onSubmit={(event) => {
            event.preventDefault();
            void saveCart();
          }}
        >
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="List name"
            aria-label="List name"
            maxLength={60}
            className="inline-input"
          />
          <button type="submit" className="btn btn-solid" disabled={busy}>
            {busy ? "Saving…" : "Save basket as list"}
          </button>
        </form>
      </section>

      {lists.length === 0 ? (
        <div className="empty-inline">
          No saved lists yet. Fill your basket, save it above, and it will live here.{" "}
          <Link href="/shop" className="auth-link">
            Start shopping
          </Link>
        </div>
      ) : (
        lists.map((list) => (
          <section key={list.id} className="panel" aria-labelledby={`list-${list.id}`}>
            <div className="section-head">
              <h2 id={`list-${list.id}`} style={{ margin: 0 }}>
                {list.name}
              </h2>
              <div className="row-actions">
                <button
                  type="button"
                  className="btn btn-solid"
                  onClick={() => void addToCart(list)}
                  disabled={busy}
                >
                  Add all to basket
                </button>
                <button
                  type="button"
                  className="btn btn-line"
                  onClick={() => void remove(list)}
                  disabled={busy}
                >
                  Delete
                </button>
              </div>
            </div>
            <p className="muted" style={{ marginTop: 0, fontSize: 14 }}>
              {list.itemCount} item{list.itemCount === 1 ? "" : "s"} · saved{" "}
              {new Date(list.createdAt).toLocaleDateString("en-GB")}
            </p>
            <ul className="order-lines">
              {list.items.map((item) => (
                <li key={item.productId} className="order-line">
                  <span className="cart-thumb">
                    {item.product?.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.product.image} alt="" loading="lazy" />
                    ) : (
                      <span aria-hidden="true">🥬</span>
                    )}
                  </span>
                  <div>
                    <b>{item.product?.name ?? "No longer available"}</b>
                    <p className="muted" style={{ margin: 0, fontSize: 14 }}>
                      ×{item.qty} · {item.product?.unit ?? "pc"}
                      {item.product ? ` · ৳${item.product.finalPrice}` : ""}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}

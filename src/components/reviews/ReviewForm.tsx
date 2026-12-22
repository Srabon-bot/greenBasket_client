"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";
import type { OrderList } from "@/lib/order-types";

/**
 * Review only against a real purchase: the API checks the chosen order
 * contains this product and belongs to the signed-in customer.
 */
export function ReviewForm({ productId }: { productId: string }) {
  const router = useRouter();
  const [orders, setOrders] = useState<{ id: string; label: string }[] | null>(null);
  const [orderId, setOrderId] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    apiRequest<OrderList>("/orders?limit=20")
      .then((list) => {
        if (!alive) return;
        const eligible = list.items
          .filter((order) => order.lines.some((line) => line.productId === productId))
          .map((order) => ({
            id: order.id,
            label: `${order.orderNumber} · ${new Date(order.createdAt).toLocaleDateString("en-GB")}`,
          }));
        setOrders(eligible);
        if (eligible[0]) setOrderId(eligible[0].id);
      })
      .catch(() => alive && setOrders([]));
    return () => {
      alive = false;
    };
  }, [productId]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!orderId) return;
    setBusy(true);
    try {
      await apiRequest("/reviews", {
        method: "POST",
        body: JSON.stringify({ orderId, productId, rating, comment: comment.trim() || undefined }),
      });
      toast.success("Review posted — thank you!");
      setComment("");
      router.refresh();
    } catch (error) {
      toast.error("Could not post review", {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setBusy(false);
    }
  }

  if (orders === null) return <p className="muted">Checking your orders…</p>;
  if (orders.length === 0) {
    return (
      <p className="muted">
        Order this product first — reviews are tied to a real purchase so they stay trustworthy.
      </p>
    );
  }

  return (
    <form className="dash-form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="review-order">Your purchase</label>
        <select id="review-order" value={orderId} onChange={(e) => setOrderId(e.target.value)}>
          {orders.map((order) => (
            <option key={order.id} value={order.id}>{order.label}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <span id="review-rating-label">Your rating</span>
        <div className="star-pick" role="radiogroup" aria-labelledby="review-rating-label">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={rating === value}
              aria-label={`${value} star${value === 1 ? "" : "s"}`}
              className={`star-btn${value <= rating ? " on" : ""}`}
              onClick={() => setRating(value)}
            >
              ★
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <label htmlFor="review-comment">Comment (optional)</label>
        <textarea
          id="review-comment"
          rows={3}
          maxLength={500}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="How was the quality and freshness?"
        />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-solid" disabled={busy || !orderId}>
          {busy ? "Posting…" : "Post review"}
        </button>
      </div>
    </form>
  );
}

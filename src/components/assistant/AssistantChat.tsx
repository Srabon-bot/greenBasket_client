"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { STARTER_PROMPTS, sendAssistantMessage } from "@/lib/assistant";
import type { Product } from "@/lib/catalog";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { AnswerText } from "@/components/assistant/AnswerText";
import { addToCart } from "@/lib/cart-api";

type Message = {
  id: number;
  role: "user" | "assistant" | "error";
  text: string;
  products?: Product[];
};

const SESSION_KEY = "gb-assistant-session";
let nextId = 1;

/** One conversation against the grounded API; session continues across refreshes. */
export function AssistantChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    setMessages((current) => [...current, { id: nextId++, role: "user", text: trimmed }]);
    setInput("");
    setBusy(true);
    try {
      const sessionId = window.sessionStorage.getItem(SESSION_KEY) ?? undefined;
      const reply = await sendAssistantMessage(trimmed, sessionId);
      window.sessionStorage.setItem(SESSION_KEY, reply.sessionId);
      setMessages((current) => [
        ...current,
        { id: nextId++, role: "assistant", text: reply.answer, products: reply.products },
      ]);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong.";
      setMessages((current) => [...current, { id: nextId++, role: "error", text: message }]);
      toast.error("The assistant could not answer", { description: message });
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  function reset() {
    window.sessionStorage.removeItem(SESSION_KEY);
    setMessages([]);
    inputRef.current?.focus();
  }

  const [addingAll, setAddingAll] = useState<string | null>(null);

  async function addAll(message: Message) {
    if (!message.products || addingAll) return;
    setAddingAll(String(message.id));
    let added = 0;
    try {
      for (const product of message.products) {
        if (product.stock > 0) {
          await addToCart(product.id);
          added += 1;
        }
      }
      toast.success(added > 0 ? `${added} item${added === 1 ? "" : "s"} added to your basket` : "Nothing could be added");
    } catch (error) {
      toast.error("Could not add everything", {
        description: error instanceof Error ? error.message : "Some items may already be in your cart.",
      });
    } finally {
      setAddingAll(null);
    }
  }

  return (
    <section className="assistant-shell" aria-label="Grocery assistant chat">
      <div className="assistant-log" ref={logRef} role="log" aria-live="polite" aria-label="Conversation">
        {messages.length === 0 ? (
          <div className="assistant-welcome">
            <p className="muted" style={{ margin: "0 0 10px" }}>Start with one of these, or ask your own question:</p>
            <div className="assistant-starters">
              {STARTER_PROMPTS.map((prompt) => (
                <button key={prompt.label} type="button" className="starter-chip" onClick={() => send(prompt.text)} disabled={busy}>
                  {prompt.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {messages.map((message) => (
          <article key={message.id} className={`chat-msg from-${message.role}`}>
            <p className="chat-role">{message.role === "user" ? "You" : message.role === "assistant" ? "GreenBasket assistant" : "Problem"}</p>
            {message.role === "assistant" ? <div className="chat-text"><AnswerText text={message.text} /></div> : <p className="chat-text">{message.text}</p>}
            {message.products && message.products.length > 0 ? (
              <ul className="chat-products" aria-label="Recommended products">
                {message.products.map((product) => (
                  <li key={product.id} className="chat-product">
                    <Link href={`/shop/${product.slug || product.id}`} className="chat-product-media" aria-label={product.name}>
                      {product.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={product.image} alt="" loading="lazy" />
                      ) : (
                        <span aria-hidden="true">🥬</span>
                      )}
                    </Link>
                    <div className="chat-product-body">
                      <Link href={`/shop/${product.slug || product.id}`} className="chat-product-name">{product.name}</Link>
                      <span className="muted small">{product.storeName ?? "GreenBasket"} · {product.unit}</span>
                      <b>৳{product.finalPrice}</b>
                    </div>
                    <AddToCartButton productId={product.id} stock={product.stock} label="Add" />
                  </li>
                ))}
              </ul>
            ) : null}
            {message.products && message.products.length > 0 ? (
              <div className="chat-products-foot">
                <span className="muted small">
                  These {message.products.length} item{message.products.length === 1 ? "" : "s"} · ৳
                  {message.products.reduce((sum, p) => sum + p.finalPrice, 0).toFixed(0)}
                </span>
                <button
                  type="button"
                  className="btn btn-line btn-xs chat-add-all"
                  onClick={() => addAll(message)}
                  disabled={addingAll !== null}
                >
                  {addingAll === String(message.id) ? "Adding…" : "Add all to cart"}
                </button>
              </div>
            ) : null}
          </article>
        ))}

        {busy ? (
          <p className="chat-msg from-assistant chat-typing" aria-label="Assistant is thinking">
            <span className="typing-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="typing-text">Checking the board…</span>
          </p>
        ) : null}
      </div>

      <form
        className="assistant-composer"
        onSubmit={(event) => {
          event.preventDefault();
          void send(input);
        }}
      >
        <label className="sr-only" htmlFor="assistant-input">Your grocery question</label>
        <textarea
          id="assistant-input"
          ref={inputRef}
          rows={2}
          maxLength={2000}
          value={input}
          placeholder="e.g. What do I need for a week of breakfasts for two?"
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              void send(input);
            }
          }}
          disabled={busy}
        />
        <div className="composer-actions">
          <span className="muted small">{input.length}/2000</span>
          {messages.length > 0 ? (
            <button type="button" className="btn btn-line" onClick={reset} disabled={busy}>
              New chat
            </button>
          ) : null}
          <button type="submit" className="btn btn-solid" disabled={busy || input.trim().length === 0}>
            {busy ? "Thinking…" : "Send"}
          </button>
        </div>
      </form>
    </section>
  );
}

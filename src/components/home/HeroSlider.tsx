"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/** Per-slide photo chosen to match the slide's promise (verified visually). */
const img = (id: string) =>
  `https://images.unsplash.com/${id}?q=85&w=2400&auto=format&fit=crop`;

const SLIDES = [
  {
    image: img("photo-1488459716781-31db52582fe9"),
    kicker: "From Dhaka neighbourhood stores, delivered today",
    title: (
      <>
        Fresh groceries, <span className="hl">straight from the bazar.</span>
      </>
    ),
    lead: "Rice, fish, mangoes and daily needs from three neighbourhood stores in Dhanmondi, Uttara and Mirpur. Pay cash on delivery or online.",
    cta: { label: "Shop now", href: "/shop" },
    secondary: { label: "Today's offers", href: "#offers" },
  },
  {
    image: img("photo-1510130387422-82bed34b37e9"),
    kicker: "Checked at dawn, weighed honestly",
    title: (
      <>
        Today's catch, <span className="hl">still glistening.</span>
      </>
    ),
    lead: "Live rui and rohu, seasonal fruit and leafy greens arrive each morning. Stock counts on every card are the real shelf counts.",
    cta: { label: "Browse the catch", href: "/shop?search=fish" },
    secondary: { label: "How it works", href: "#how" },
  },
  {
    image: img("photo-1542838132-92c53300491e"),
    kicker: "Bazar prices, no haggling needed",
    title: (
      <>
        Fair prices, <span className="hl">zero bargaining.</span>
      </>
    ),
    lead: "Discounts are shown struck-through on the card, delivery fees before you pay, and the rider takes cash at your door.",
    cta: { label: "See special offers", href: "#offers" },
    secondary: { label: "Why GreenBasket", href: "#why" },
  },
];

/**
 * Three-slide signboard. Autoplay pauses on hover/focus and never runs
 * for reduced-motion users; dots are real buttons with aria state.
 */
export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, 6000);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [paused]);

  return (
    <div
      className="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero-slides" aria-live="off">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.kicker}
            className={`hero-slide${i === index ? " on" : ""}`}
            aria-hidden={i !== index}
            inert={i !== index}
          >
            <span
              className="hero-slide-bg"
              style={{ backgroundImage: `url("${slide.image}")` }}
              aria-hidden="true"
            />
            <p className="sign-kicker">{slide.kicker}</p>
            <h1>{slide.title}</h1>
            <p className="lead">{slide.lead}</p>
            <div className="hero-ctas" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link className="btn btn-solid" href={slide.cta.href} tabIndex={i === index ? undefined : -1}>
                {slide.cta.label}
              </Link>
              <Link className="btn btn-line" href={slide.secondary.href} tabIndex={i === index ? undefined : -1}>
                {slide.secondary.label}
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="hero-dots" role="tablist" aria-label="Hero slides">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.kicker}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show slide ${i + 1}: ${slide.kicker}`}
            className={`hero-dot${i === index ? " on" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

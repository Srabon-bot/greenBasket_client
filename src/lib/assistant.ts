import { apiRequest } from "./client-api";
import type { Product } from "./catalog";

export type AssistantReply = {
  answer: string;
  products: Product[];
  sessionId: string;
};

/** Asks the grounded assistant; the API enforces role, rate limit and grounding. */
export async function sendAssistantMessage(
  message: string,
  sessionId?: string,
): Promise<AssistantReply> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45_000);
  try {
    return await apiRequest<AssistantReply>("/ai/chat", {
      method: "POST",
      body: JSON.stringify({ message, sessionId }),
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("The assistant took too long to answer. Please try again.");
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

export const STARTER_PROMPTS = [
  { label: "Weekly basket", text: "Build a weekly grocery list for a family of four in Bangladesh." },
  { label: "Meal ingredients", text: "What do I need to cook chicken biryani for 6 people?" },
  { label: "Unavailable swap", text: "If you don't have an item in stock, what is the closest alternative?" },
  { label: "Snacks under budget", text: "Suggest snacks for a small party under 500 taka." },
  { label: "Units help", text: "How much rice should I buy for 6 people, and how do your units work?" },
] as const;

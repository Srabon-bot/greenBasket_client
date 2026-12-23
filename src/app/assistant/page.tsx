import type { Metadata } from "next";
import { requireRole } from "@/lib/roles";
import { fetchAssistantHealth } from "@/lib/server-assistant";
import { AssistantChat } from "@/components/assistant/AssistantChat";

export const metadata: Metadata = { title: "AI grocery assistant" };
export const dynamic = "force-dynamic";

export default async function AssistantPage() {
  await requireRole("customer", "/assistant");
  const health = await fetchAssistantHealth();

  return (
    <main className="page wrap assistant-page">
      <header className="shop-head">
        <p className="sign-kicker">Ask the bazar</p>
        <h1>Grocery assistant</h1>
        <p className="muted">
          Weekly lists, meal ingredients, unit help or budget snacks — answered only from the live
          GreenBasket catalogue{health?.configured ? "" : " (assistant is offline right now)"}.
        </p>
      </header>

      {!health ? (
        <div className="panel health-bad" role="alert">
          <p style={{ margin: 0 }}><b>The assistant service could not be reached.</b> Try again in a moment.</p>
        </div>
      ) : !health.configured ? (
        <div className="panel health-bad" role="status">
          <p style={{ margin: 0 }}><b>The assistant is not configured on the server yet.</b> Everything else in the shop still works.</p>
        </div>
      ) : (
        <AssistantChat />
      )}
    </main>
  );
}

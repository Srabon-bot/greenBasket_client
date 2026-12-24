import type { Metadata } from "next";
import { serverGet } from "@/lib/server-request";
import { ApiError } from "@/components/dashboard/DashShell";
import { ListsManager } from "@/components/customer/ListsManager";
import type { SavedList } from "@/lib/lists-api";

export const metadata: Metadata = { title: "My lists" };

export default async function AccountListsPage() {
  const result = await serverGet<{ items: SavedList[] }>("/lists");

  if (!result.ok) {
    return <ApiError message={result.error} retryHref="/dashboard/account/lists" />;
  }

  return (
    <div className="dash-stack">
      <section>
        <h2>Saved bazar lists</h2>
        <p className="muted" style={{ marginTop: 0 }}>
          Reusable baskets for your weekly shop — rebuild any list at current prices and stock.
        </p>
      </section>
      <ListsManager initialLists={result.data.items} />
    </div>
  );
}

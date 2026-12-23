type BarRow = { label: string; value: number; tone?: "good" | "warn" | "bad" | "info" };

/**
 * Distribution chart from already-fetched dynamic stats: each bar is
 * sized as its share of the listed total, so the visual always ties
 * back to the numbers on the same page.
 */
export function StatBars({ title, rows }: { title: string; rows: BarRow[] }) {
  const total = rows.reduce((sum, row) => sum + Math.max(0, row.value), 0);
  return (
    <section className="panel stat-bars" aria-labelledby="stat-bars-title">
      <h3 id="stat-bars-title">{title}</h3>
      <div className="sb-rows">
        {rows.map((row) => {
          const share = total > 0 ? Math.round((Math.max(0, row.value) / total) * 100) : 0;
          return (
            <div key={row.label} className="sb-row">
              <span className="sb-label">{row.label}</span>
              <span
                className="sb-track"
                role="img"
                aria-label={`${row.label}: ${row.value} (${share}% of ${total})`}
              >
                <span className={`sb-fill tone-${row.tone ?? "info"}`} style={{ width: `${share}%` }} />
              </span>
              <b className="sb-value">{row.value}</b>
            </div>
          );
        })}
      </div>
    </section>
  );
}

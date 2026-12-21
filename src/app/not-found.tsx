import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page wrap" style={{ paddingTop: 48 }}>
      <section className="panel" style={{ textAlign: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="empty-medal"
          src="/pattern/medallion-flower.svg"
          alt=""
          style={{ height: 64, width: 64, margin: "0 auto 12px" }}
        />
        <h1 style={{ fontSize: 32, marginBottom: 8 }}>This aisle is empty</h1>
        <p className="muted" style={{ margin: "0 0 18px" }}>
          The page you asked for is not on this shelf.
        </p>
        <Link className="btn btn-solid" href="/">
          Back to home
        </Link>
      </section>
    </main>
  );
}

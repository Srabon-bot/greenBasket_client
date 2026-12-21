export default function ShopLoading() {
  return (
    <main className="page wrap shop-page" aria-busy="true" aria-label="Loading the shop">
      <div className="skel" style={{ height: 42, width: 240, marginBottom: 10 }} />
      <div className="skel" style={{ height: 18, width: 320, marginBottom: 22 }} />
      <div className="skel" style={{ height: 150, marginBottom: 24 }} />
      <div className="product-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="skel" style={{ height: 290 }} />
        ))}
      </div>
    </main>
  );
}

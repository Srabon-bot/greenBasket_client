export default function CartLoading() {
  return (
    <main className="page wrap cart-page" aria-busy="true" aria-label="Loading your cart">
      <div className="skel" style={{ height: 42, width: 200, marginBottom: 10 }} />
      <div className="skel" style={{ height: 18, width: 260, marginBottom: 22 }} />
      <div className="cart-layout">
        <div className="skel" style={{ height: 320 }} />
        <div className="skel" style={{ height: 260 }} />
      </div>
    </main>
  );
}

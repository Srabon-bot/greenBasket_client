export default function Loading() {
  return (
    <main className="page wrap" style={{ paddingTop: 28 }} aria-label="Loading">
      <div className="skel" style={{ height: 220, marginBottom: 18 }} />
      <div className="grid-3">
        <div className="skel" style={{ height: 150 }} />
        <div className="skel" style={{ height: 150 }} />
        <div className="skel" style={{ height: 150 }} />
      </div>
    </main>
  );
}

export default function Loading() {
  return (
    <main className="page dash-page-full" style={{ paddingTop: 28 }} aria-label="Loading dashboard">
      <div className="skel" style={{ height: 48, width: 300, marginBottom: 18 }} />
      <div className="grid-3">
        <div className="skel" style={{ height: 120 }} />
        <div className="skel" style={{ height: 120 }} />
        <div className="skel" style={{ height: 120 }} />
      </div>
      <div className="skel" style={{ height: 260, marginTop: 18 }} />
    </main>
  );
}

export default function Loading() {
  return (
    <main className="route-loading" aria-busy="true" aria-label="Loading page">
      <span className="route-loading__mark" aria-hidden="true" />
      <p>Loading…</p>
    </main>
  );
}

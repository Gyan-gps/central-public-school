"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="shell">
      <section className="panel">
        <h1>Something went wrong</h1>
        <button onClick={reset}>Try again</button>
      </section>
    </main>
  );
}

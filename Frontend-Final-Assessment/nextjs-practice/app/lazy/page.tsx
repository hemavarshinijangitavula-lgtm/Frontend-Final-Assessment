 "use client";

import dynamic from "next/dynamic";

const LazyMessage = dynamic(() => import("@/components/LazyMessage"), {
  loading: () => <p>Loading component...</p>,
});

export default function LazyPage() {
  return (
    <main>
      <section className="panel">
        <h1>Lazy Loading Example</h1>
        <p>The component below is loaded dynamically on the client.</p>
        <LazyMessage />
      </section>
    </main>
  );
}

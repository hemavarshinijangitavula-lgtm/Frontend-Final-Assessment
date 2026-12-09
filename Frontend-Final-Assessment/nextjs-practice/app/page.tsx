import NavBar from "@/components/NavBar";

export default function HomePage() {
  return (
    <main>
      <NavBar />
      <section className="panel">
        <h1>Hello, World!</h1>
        <p>This is my first Next.js App Router page.</p>
        <p>The navigation above opens another page using a reusable component.</p>
      </section>
    </main>
  );
}

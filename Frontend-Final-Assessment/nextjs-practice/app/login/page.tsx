 "use client";

import { useState, FormEvent } from "react";

export default function LoginPage() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Demo form submitted. This is not real authentication.");
  }

  return (
    <main>
      <section className="panel">
        <h1>Demo Login Form</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" required placeholder="you@example.com" />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" required minLength={6} />
          <button type="submit">Log in</button>
        </form>
        <p aria-live="polite">{message}</p>
      </section>
    </main>
  );
}

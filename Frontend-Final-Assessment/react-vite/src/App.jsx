import { useState } from "react";

function WelcomeCard({ name }) {
  return <p className="welcome">Hello, {name}! Welcome to React.</p>;
}

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="container">
      <h1>My First React App</h1>
      <WelcomeCard name="Frontend Learner" />
      <p>Button clicked: {count} times</p>
      <button onClick={() => setCount((current) => current + 1)}>
        Increase count
      </button>
    </main>
  );
}

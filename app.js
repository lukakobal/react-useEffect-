import { useState, useEffect } from "react";
import "./styles.css";

export default function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMessage("Effect has run");
  }, []);

  return (
    <div>
      <h1>Count: {count}</h1>
      <p>{message}</p>

      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

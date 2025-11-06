import { useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [op, setOp] = useState("add");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function calculate(e) {
    e.preventDefault();
    setError("");
    setResult(null);

    const aNum = Number(a);
    const bNum = Number(b);
    if (Number.isNaN(aNum) || Number.isNaN(bNum)) {
      setError("Please enter valid numbers.");
      return;
    }

    try {
      const res = await fetch(`${API}/api/calc`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ a: aNum, b: bNum, op })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }
      setResult(data.result);
    } catch (err) {
      setError("Network error.");
    }
  }

  return (
    <div style={{ maxWidth: 520, margin: "40px auto", fontFamily: "Inter, system-ui, Arial" }}>
      <h1>React + Express Calculator</h1>
      <form onSubmit={calculate} style={{ display: "grid", gap: 12 }}>
        <label>
          A
          <input
            type="number"
            value={a}
            onChange={(e) => setA(e.target.value)}
            placeholder="Enter first number"
            style={{ width: "100%", padding: 8 }}
            required
          />
        </label>
        <label>
          B
          <input
            type="number"
            value={b}
            onChange={(e) => setB(e.target.value)}
            placeholder="Enter second number"
            style={{ width: "100%", padding: 8 }}
            required
          />
        </label>
        <label>
          Operation
          <select value={op} onChange={(e) => setOp(e.target.value)} style={{ width: "100%", padding: 8 }}>
            <option value="add">Add (+)</option>
            <option value="sub">Subtract (-)</option>
            <option value="mul">Multiply (×)</option>
            <option value="div">Divide (÷)</option>
          </select>
        </label>
        <button type="submit" style={{ padding: 10, fontWeight: 600 }}>Calculate</button>
      </form>

      <div style={{ marginTop: 16 }}>
        {error && <p style={{ color: "crimson" }}>Error: {error}</p>}
        {result !== null && <p>Result: <strong>{result}</strong></p>}
      </div>

      <hr style={{ margin: "24px 0" }} />
      <p>
        API URL: <code>{API}</code>
      </p>
    </div>
  );
}

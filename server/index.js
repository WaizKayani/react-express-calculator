import express from "express";
import cors from "cors";
import { z } from "zod";

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" })); // Vite default

// Schema validation for safety
const CalcSchema = z.object({
  a: z.number(),
  b: z.number(),
  op: z.enum(["add", "sub", "mul", "div"])
});

app.post("/api/calc", (req, res) => {
  const parsed = CalcSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input", issues: parsed.error.issues });
  }
  const { a, b, op } = parsed.data;

  if (op === "div" && b === 0) {
    return res.status(400).json({ error: "Division by zero" });
  }

  const result =
    op === "add" ? a + b :
    op === "sub" ? a - b :
    op === "mul" ? a * b :
    a / b;

  res.json({ result });
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));


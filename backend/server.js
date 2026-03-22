import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

let todos = [
  { id: 1, text: "Вивчити Express" },
  { id: 2, text: "Підключити React" }
];

app.get("/todos", (req, res) => {
  res.json(todos);
});

app.post("/todos", (req, res) => {
  const newTodo = {
    id: Date.now(),
    text: req.body.text,
  };

  todos.push(newTodo);
  res.json(newTodo);
});

app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  todos = todos.filter(t => t.id !== id);
  res.json({ success: true });
});

app.put("/todos/:id", (req, res) => {
  const id = Number(req.params.id);

  todos = todos.map(t =>
    t.id === id ? { ...t, text: req.body.text } : t
  );

  res.json({ success: true });
});

app.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);

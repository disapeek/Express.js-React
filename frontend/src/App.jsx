import { useEffect, useState } from "react";
import TodoList from "./components/TodoList";

const API = "http://localhost:3000/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  const addTodo = async () => {
    if (!text.trim()) return;

    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });

    const newTodo = await res.json();
    setTodos([...todos, newTodo]);
    setText("");
  };

  const deleteTodo = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setTodos(todos.filter(t => t.id !== id));
  };

  const editTodo = async (id, newText) => {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newText })
    });

    setTodos(
      todos.map(t =>
        t.id === id ? { ...t, text: newText } : t
      )
    );
  };

  return (
    <div className="app">
      <h1>Fullstack Todo</h1>

      <div className="add">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Нова задача..."
        />
        <button onClick={addTodo}>Додати</button>
      </div>

      <TodoList
        todos={todos}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  );
}

export default App;

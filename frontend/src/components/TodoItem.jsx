import { useState } from "react";

function TodoItem({ todo, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  return (
    <div className="todo">
      {editing ? (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button onClick={() => {
            onEdit(todo.id, text);
            setEditing(false);
          }}>
            OK
          </button>
        </>
      ) : (
        <>
          <span>{todo.text}</span>
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={() => onDelete(todo.id)}>Delete</button>
        </>
      )}
    </div>
  );
}

export default TodoItem;

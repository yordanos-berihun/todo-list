import React, { useState, useEffect } from "react";

// Main Todo App Component
export default function App() {
  // 1. Load todos from localStorage (if present) on first run
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. Store text for adding and editing todos
  const [input, setInput] = useState("");

  // 3. Store the search/filter keyword
  const [search, setSearch] = useState("");

  // 4. Index of the todo being edited (-1 means none)
  const [editingIdx, setEditingIdx] = useState(null);

  // 5. Any time todos changes, save them in localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // 6. Add a new todo (if input is not empty)
  function addTodo() {
    if (input.trim() === "") return;
    setTodos([...todos, { text: input, done: false }]);
    setInput("");
  }

  // 7. Start editing a todo
  function editTodo(idx) {
    setEditingIdx(idx);
    setInput(todos[idx].text);
  }

  // 8. Save changes to an edited todo
  function saveEdit(idx) {
    if (!input.trim()) return;
    setTodos(todos.map((todo, i) =>
      i === idx ? { ...todo, text: input } : todo
    ));
    setEditingIdx(null);
    setInput("");
  }

  // 9. Toggle a todo done/undone
  function toggleDone(idx) {
    setTodos(todos.map((todo, i) =>
      i === idx ? { ...todo, done: !todo.done } : todo
    ));
  }

  // 10. Delete a todo
  function removeTodo(idx) {
    setTodos(todos.filter((_, i) => i !== idx));
    setEditingIdx(null);
    setInput("");
  }

  // 11. Filter the todos based on search text (case-insensitive)
  const filteredTodos = todos.filter(todo =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  // 12. Render the app
  return (
    <div style={{ maxWidth: 500, margin: "3rem auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{textAlign: "center"}}>Todo List</h1>

      {/* Search bar for filtering */}
      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search todos..."
        style={{ marginBottom: 20, width: "100%", padding: 8, fontSize: "1.1em" }}
      />

      {/* Input for adding or editing todos */}
      <div style={{ marginBottom: 12 }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={editingIdx !== null ? "Edit todo..." : "Add todo..."}
          style={{ padding: 8, fontSize: "1.1em", width: "70%" }}
        />
        {editingIdx !== null ? (
          <button onClick={() => saveEdit(editingIdx)} style={{ padding: "8px 18px", marginLeft: 8 }}>Save</button>
        ) : (
          <button onClick={addTodo} style={{ padding: "8px 18px", marginLeft: 8 }}>Add</button>
        )}
      </div>

      {/* Todo List */}
      <ul style={{ padding: 0, listStyle: "none" }}>
        {filteredTodos.length === 0 && (
          <li style={{ color: "gray", textAlign: "center" }}>No todos found</li>
        )}
        {filteredTodos.map((todo, idx) => (
          <li
            key={idx}
            style={{
              background: "#f9f9f9",
              marginBottom: 8,
              display: "flex",
              alignItems: "center",
              padding: 8,
              borderRadius: 4,
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            {/* Show text, strikethrough if done */}
            <span
              style={{
                textDecoration: todo.done ? "line-through" : "none",
                flex: 1,
                color: todo.done ? "gray" : "black"
              }}
            >
              {todo.text}
            </span>
            {/* Mark done */}
            <button onClick={() => toggleDone(idx)} style={{ marginLeft: 6 }}>
              {todo.done ? "Undo" : "Done"}
            </button>
            {/* Edit */}
            <button onClick={() => editTodo(idx)} style={{ marginLeft: 6 }}>
              Edit
            </button>
            {/* Delete */}
            <button onClick={() => removeTodo(idx)} style={{ marginLeft: 6, color: "red" }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

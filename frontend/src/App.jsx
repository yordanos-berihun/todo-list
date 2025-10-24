import React, { useState, useEffect } from "react";

// Possible priorities and categories in your app
const PRIORITIES = ["Low", "Medium", "High"];
const CATEGORIES = ["Personal", "School", "Work", "Other"];

// Color for each priority
const PRIORITY_COLOR = {
  Low: "#26a69a",
  Medium: "#ffd04b",
  High: "#ff5252"
};

export default function App() {
  // 1. Load todos from localStorage
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. UI state for new/edit todo fields
  const [input, setInput] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState(PRIORITIES[1]); // Default: Medium
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [editingIdx, setEditingIdx] = useState(null);

  // 3. App-wide search/filtering
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  // 4. Persist todos after every change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // 5. Add new todo
  function addTodo() {
    if (!input.trim()) return;
    setTodos([...todos, {
      text: input,
      done: false,
      dueDate,
      priority,
      category
    }]);
    setInput("");
    setDueDate("");
    setPriority(PRIORITIES[1]);
    setCategory(CATEGORIES[0]);
  }

  // 6. Start editing
  function editTodo(idx) {
    setEditingIdx(idx);
    setInput(todos[idx].text);
    setDueDate(todos[idx].dueDate || "");
    setPriority(todos[idx].priority);
    setCategory(todos[idx].category);
  }

  // 7. Save changes
  function saveEdit(idx) {
    if (!input.trim()) return;
    setTodos(todos.map((todo, i) =>
      i === idx
        ? { ...todo, text: input, dueDate, priority, category }
        : todo
    ));
    setEditingIdx(null);
    setInput("");
    setDueDate("");
    setPriority(PRIORITIES[1]);
    setCategory(CATEGORIES[0]);
  }

  // 8. Toggle Done/Undone
  function toggleDone(idx) {
    setTodos(todos.map((todo, i) =>
      i === idx ? { ...todo, done: !todo.done } : todo
    ));
  }

  // 9. Remove a todo
  function removeTodo(idx) {
    setTodos(todos.filter((_, i) => i !== idx));
    setEditingIdx(null);
    setInput("");
    setDueDate("");
    setPriority(PRIORITIES[1]);
    setCategory(CATEGORIES[0]);
  }

  // 10. Filter logic: by search, and category if set
  const filteredTodos = todos.filter(todo =>
    todo.text.toLowerCase().includes(search.toLowerCase()) &&
    (filterCategory === "" || todo.category === filterCategory)
  );

  // 11. UI
  return (
    <div style={{ maxWidth: 650, margin: "3rem auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>Advanced Todo List</h1>

      {/* Search/filter row */}
      <div style={{ display: "flex", marginBottom: 12, gap: 10 }}>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search todos..."
          style={{ flex: 1, padding: 8, fontSize: "1.1em" }}
        />
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
          <option value="">All Categories</option>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Add/Edit form */}
      <div style={{ marginBottom: 18, background: "#f7f7f7", padding: 12, borderRadius: 6 }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={editingIdx !== null ? "Edit todo..." : "Add todo..."}
          style={{ padding: 8, fontSize: "1.1em", width:"44%", marginRight:10 }}
        />
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          style={{ padding: 8, fontSize: "1.1em", width:"19%" }}
        />
        <select value={priority} onChange={e => setPriority(e.target.value)} style={{ padding:8, width:"14%" }}>
          {PRIORITIES.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding:8, width:"15%" }}>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        {editingIdx !== null ? (
          <button onClick={() => saveEdit(editingIdx)} style={{ padding: "8px 18px", marginLeft: 8 }}>Save</button>
        ) : (
          <button onClick={addTodo} style={{ padding: "8px 18px", marginLeft: 8 }}>Add</button>
        )}
      </div>

      {/* List of todos */}
      <ul style={{ padding: 0, listStyle: "none" }}>
        {filteredTodos.length === 0 && (
          <li style={{ color: "gray", textAlign: "center" }}>No todos found</li>
        )}
        {filteredTodos.map((todo, idx) => {
          // Check if overdue
          const isOverdue =
            todo.dueDate &&
            !todo.done &&
            new Date(todo.dueDate) < new Date();
          return (
            <li
              key={idx}
              style={{
                background: "#fff",
                marginBottom: 9,
                display: "flex",
                alignItems: "center",
                padding: 12,
                borderRadius: 5,
                boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
                borderLeft: `9px solid ${PRIORITY_COLOR[todo.priority]}`
              }}
            >
              <span
                style={{
                  textDecoration: todo.done ? "line-through" : "none",
                  flex: 1,
                  color: todo.done ? "gray" : (isOverdue ? "#ff1744" : "black"),
                  fontWeight: isOverdue ? "bold" : "normal"
                }}
                title={todo.category}
              >
                {todo.text} {todo.category ? `[${todo.category}]` : ""}
                {todo.dueDate &&
                  <span style={{
                    fontSize:"0.97em",
                    color: isOverdue ? "#ff1744" : "#757575",
                    marginLeft:7
                  }}>
                    (Due: {todo.dueDate}{isOverdue && !todo.done ? " 🔴 Overdue!" : ""})
                  </span>
                }
                {todo.priority &&
                  <span style={{
                    marginLeft: 12,
                    color: PRIORITY_COLOR[todo.priority],
                    fontWeight: "bold"
                  }}>
                    {todo.priority}
                  </span>
                }
              </span>
              <button onClick={() => toggleDone(idx)} style={{ marginLeft: 6 }}>
                {todo.done ? "Undo" : "Done"}
              </button>
              <button onClick={() => editTodo(idx)} style={{ marginLeft: 6 }}>
                Edit
              </button>
              <button onClick={() => removeTodo(idx)} style={{ marginLeft: 6, color: "red" }}>
                Delete
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  );
}

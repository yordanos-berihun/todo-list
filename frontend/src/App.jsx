import React, { useState, useEffect } from "react";
import "./styles/App.css";
import { SortBar } from "./components/SortBar";
import { FilterBar } from "./components/FilterBar";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import { DarkModeToggle } from "./components/DarkModeToggle";

import { Stats } from "./components/Stats";
// Possible priorities and categories in your app
const PRIORITIES = ["Low", "Medium", "High"];
const CATEGORIES = ["Personal", "School", "Work", "Other"];

// Helper: Get a number for sorting priorities (High > Medium > Low)
const priorityValue = priority =>
  priority === "High" ? 3 : priority === "Medium" ? 2 : 1;


export default function App() {
  // Sorting state: by (field), direction (asc/desc)


  // 1. Load todos from localStorage
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [sortBy, setSortBy] = useState("default"); // default, dueDate, priority, category, alpha
  const [sortDesc, setSortDesc] = useState(false);
  //  this effect

  let sortedTodos = [...todos];
  if (sortBy === "dueDate") {
    sortedTodos.sort((a, b) => {
      const da = a.dueDate ? new Date(a.dueDate) : new Date(8640000000000000);
      const db = b.dueDate ? new Date(b.dueDate) : new Date(8640000000000000);
      return sortDesc ? db - da : da - db;
    });
  } else if (sortBy === "priority") {
    sortedTodos.sort((a, b) =>
      sortDesc
        ? priorityValue(b.priority) - priorityValue(a.priority)
        : priorityValue(a.priority) - priorityValue(b.priority)
    );
  } else if (sortBy === "category") {
    sortedTodos.sort((a, b) =>
      sortDesc
        ? b.category.localeCompare(a.category)
        : a.category.localeCompare(b.category)
    );
  } else if (sortBy === "alpha") {
    sortedTodos.sort((a, b) =>
      sortDesc
        ? b.text.localeCompare(a.text)
        : a.text.localeCompare(b.text)
    );
  }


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
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Add this function
  function toggleDarkMode() {
    setDarkMode(!darkMode);
  }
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
    <div className={darkMode ? "app-container dark" : "app-container"}>
      <div className="app-header">
        <h1 className="app-title">Advanced Todo List</h1>
        <DarkModeToggle darkMode={darkMode} onToggle={toggleDarkMode} />
      </div>
      <Stats todos={todos} />
      <SortBar
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortDesc={sortDesc}
        setSortDesc={setSortDesc}
      />

      <FilterBar
        search={search}
        setSearch={setSearch}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
      />

      {/* Todo input form */}
      <TodoForm
        input={input}
        setInput={setInput}
        dueDate={dueDate}
        setDueDate={setDueDate}
        priority={priority}
        setPriority={setPriority}
        category={category}
        setCategory={setCategory}
        isEditing={editingIdx}
        onSave={() => saveEdit(editingIdx)}
        onAdd={addTodo}
      />
      {/* List of todos */}
      <TodoList
        todos={filteredTodos}
        onToggleDone={toggleDone}
        onEdit={editTodo}
        onRemove={removeTodo}
      />
    </div>
  );
}

import React, { useState, useEffect } from "react";
import "./styles/App.css";
import {SortBar} from "./components/SortBar";
import {FilterBar} from "./components/FilterBar";
import {TodoForm} from "./components/TodoForm";
import {TodoList} from "./components/TodoList";
import {DarkModeToggle} from "./components/DarkModeToggle";
import {BulkActions} from "./components/BulkActions";
import {Stats} from "./components/Stats";
import ExportImport from "./components/ExportImport";


const PRIORITIES = ["Low", "Medium", "High"];
const CATEGORIES = ["Personal", "School", "Work", "Other"];

// Helper: Get a number for sorting priorities
const priorityValue = priority =>
  priority === "High" ? 3 : priority === "Medium" ? 2 : 1;

export default function App() {
  // Dark mode state
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  // Sorting state
  const [sortBy, setSortBy] = useState("default");
  const [sortDesc, setSortDesc] = useState(false);

  // Bulk selection state
  const [selectedTodos, setSelectedTodos] = useState(new Set());
  const [selectMode, setSelectMode] = useState(false);

  // Load todos from localStorage
  const [todos, setTodos] = useState([]);


  // UI state for new/edit todo fields
  const [input, setInput] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState(PRIORITIES[1]);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [editingIdx, setEditingIdx] = useState(null);

  // App-wide search/filtering
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  // Persist todos after every change
  useEffect(() => {
    async function fetchTodos() {
      try {
        const res = await fetch('http://localhost:5000/api/todos');
        const data = await res.json();
        setTodos(data);
      } catch (error) {
        console.error("Error fetching todos:", error);
      }
    }
    fetchTodos();
  }, []);

  // Persist dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Toggle dark mode
  function toggleDarkMode() {
    setDarkMode(!darkMode);
  }

  // Add new todo
  async function addTodo() {
  if (!input.trim()) return;

  // Build the new todo object to match your backend fields
  const newTodo = {
    text: input,
    completed: false,      // Use 'completed' instead of 'done' for MongoDB backend compatibility
    dueDate,
    priority,
    category
  };

  try {
    // Send POST request to backend to save todo in database
    const res = await fetch('http://localhost:5000/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTodo)
    });
    const created = await res.json();

    // Add the database-saved todo to your state array (has _id and correct fields)
    setTodos([...todos, created]);
  } catch (error) {
    console.error('Failed to add todo:', error);
  }

  // Reset the input fields
  setInput("");
  setDueDate("");
  setPriority(PRIORITIES[1]);
  setCategory(CATEGORIES[0]);
}


  // Start editing
  function editTodo(idx) {
    setEditingIdx(idx);
    setInput(todos[idx].text);
    setDueDate(todos[idx].dueDate || "");
    setPriority(todos[idx].priority);
    setCategory(todos[idx].category);
  }

  // Save changes
  async function saveEdit(idx) {
  if (!input.trim()) return;

  // Find the todo to edit (by index)
  const todoToEdit = todos[idx];
  // Build updated data
  const updatedTodo = {
    ...todoToEdit,
    text: input,
    dueDate,
    priority,
    category,
  };

  try {
    // PUT request to backend
    const res = await fetch(`http://localhost:5000/api/todos/${todoToEdit._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedTodo),
    });
    const result = await res.json();

    // Update local state with backend result
    setTodos(todos.map((t, i) => (i === idx ? result : t)));
  } catch (err) {
    console.error('Failed to edit todo:', err);
  }

  setEditingIdx(null);
  setInput("");
  setDueDate("");
  setPriority(PRIORITIES[1]);
  setCategory(CATEGORIES[0]);
}


  // Toggle Done/Undone
  async function toggleDone(idx) {
    const todoToToggle = todos[idx];
    const updatedTodo = { ...todoToToggle, done: !todoToToggle.done };

    try {
      const res = await fetch(`http://localhost:5000/api/todos/${todoToToggle._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTodo),
      });
      const result = await res.json();

      // Update local state with backend result
      setTodos(todos.map((t, i) => (i === idx ? result : t)));
    } catch (err) {
      console.error('Failed to toggle todo:', err);
    }
  }

  // Remove a todo
async function removeTodo(idx) {
  const todoToDelete = todos[idx];

  try {
    await fetch(`http://localhost:5000/api/todos/${todoToDelete._id}`, {
      method: 'DELETE',
    });
    setTodos(todos.filter((_, i) => i !== idx));
  } catch (err) {
    console.error('Failed to delete todo:', err);
  }

  setEditingIdx(null);
  setInput("");
  setDueDate("");
  setPriority(PRIORITIES[1]);
  setCategory(CATEGORIES[0]);
}


  // Filter logic: by search, and category if set
const filteredTodos = todos.filter(todo =>
  todo.text && todo.text.toLowerCase().includes(search.toLowerCase()) &&
  (filterCategory === "" || todo.category === filterCategory)
);


  // ✅ Sorting logic - sort FILTERED todos
  let sortedTodos = [...filteredTodos];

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

  // Toggle selection of a todo
  function toggleSelect(idx) {
    const newSelected = new Set(selectedTodos);
    if (newSelected.has(idx)) {
      newSelected.delete(idx);
    } else {
      newSelected.add(idx);
    }
    setSelectedTodos(newSelected);
  }

  // Bulk delete selected todos
  function bulkDelete() {
    if (!window.confirm(`Delete ${selectedTodos.size} todos?`)) return;
    setTodos(todos.filter((_, idx) => !selectedTodos.has(idx)));
    setSelectedTodos(new Set());
    setSelectMode(false);
  }

  // Bulk mark as done
  function bulkComplete() {
    setTodos(todos.map((todo, idx) =>
      selectedTodos.has(idx) ? { ...todo, done: true } : todo
    ));
    setSelectedTodos(new Set());
  }

  // Bulk mark as undone
  function bulkUncomplete() {
    setTodos(todos.map((todo, idx) =>
      selectedTodos.has(idx) ? { ...todo, done: false } : todo
    ));
    setSelectedTodos(new Set());
  }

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

      <BulkActions
        selectMode={selectMode}
        setSelectMode={setSelectMode}
        selectedTodos={selectedTodos}
        setSelectedTodos={setSelectedTodos}
        todos={sortedTodos}
        onBulkDelete={bulkDelete}
        onBulkComplete={bulkComplete}
        onBulkUncomplete={bulkUncomplete}
      />
      <ExportImport
        todos={todos}
        setTodos={setTodos}
        resetForm={() => {
          setInput("");
          setDueDate("");
          setPriority(PRIORITIES[1]);
          setCategory(CATEGORIES[0]);
        }}
        PRIORITIES={PRIORITIES}
        CATEGORIES={CATEGORIES}
      />

      <FilterBar
        search={search}
        setSearch={setSearch}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
      />

      <TodoForm
        input={input}
        setInput={setInput}
        dueDate={dueDate}
        setDueDate={setDueDate}
        priority={priority}
        setPriority={setPriority}
        category={category}
        setCategory={setCategory}
        editingIdx={editingIdx}
        onAdd={addTodo}
        onSave={() => saveEdit(editingIdx)}
      />

      <TodoList
        todos={sortedTodos}
        onToggleDone={toggleDone}
        onEdit={editTodo}
        onRemove={removeTodo}
        selectMode={selectMode}
        selectedTodos={selectedTodos}
        onToggleSelect={toggleSelect}
      />
    </div>
  );
}

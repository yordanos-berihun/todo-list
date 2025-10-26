import React from 'react';
import '../styles/TodoForm.css';

const PRIORITIES = ["Low", "Medium", "High"];
const CATEGORIES = ["Personal", "School", "Work", "Other"];

export  function TodoForm({
  input,
  setInput,
  dueDate,
  setDueDate,
  priority,
  setPriority,
  category,
  setCategory,
  editingIdx,
  onAdd,
  onSave
}) {
  const isEditing = editingIdx !== null;

  return (
    <div className="todo-form">
      <div className="todo-form__row">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={isEditing ? "Edit todo..." : "Add todo..."}
          className="todo-form__input"
        />
        
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          className="todo-form__date"
        />
        
        <select 
          value={priority} 
          onChange={e => setPriority(e.target.value)} 
          className="todo-form__priority"
        >
          {PRIORITIES.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        
        <select 
          value={category} 
          onChange={e => setCategory(e.target.value)} 
          className="todo-form__category"
        >
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        
        {isEditing ? (
          <button onClick={onSave} className="todo-form__button">
            Save
          </button>
        ) : (
          <button onClick={onAdd} className="todo-form__button">
            Add
          </button>
        )}
      </div>
    </div>
  );
}

import "../styles/TodoForm";
import React from "react";
const PRIORITIES = ["Low", "Medium", "High"];
const CATEGORIES = ["Personal", "School", "Work", "Other"];
export function TodoForm({ input, setInput,
    dueDate, setDueDate,
    priority, setPriority,
    category, setCategory, isEditing,
    onSave, onAdd }) {
    return (

        <div className="todo-form">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Add a new todo"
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
                className="todo-form__select">
                {PRIORITIES.map(p => (
                    <option key={p} value={p}>{p}</option>
                ))}
            </select>

            <select value={category}
                onChange={e => setCategory(e.target.value)}
                className="todo-form__select">
                {CATEGORIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                ))}
            </select>
            {
                isEditing ? (<button onClick={onSave}
                    className="todo-form__button">save Todo</button>

                ) : (
                    <button onClick={onAdd}
                        className="todo-form__button">Add Todo</button>
                )}



        </div>
    );
}


import React from 'react';
import "../styles/TodoList.css";
import { TodoItem } from './TodoItem';
export function TodoList({ todos, onToggleDone, onEdit, onRemove ,selectedMode,selectedTodos,onToggleSelect}) {
    return (
        <ul className="todo-list">
            {todos.length === 0 && (<li className="todo-list__item">No todos found</li>)}
            {todos.map((todo, idx) => (

                <TodoItem
                    key={idx}
                    todo={todo}
                    onToggleDone={onToggleDone}
                    onEdit={onEdit}
                    onRemove={onRemove}
                    idx={idx}
                    selectedMode={selectedMode}
                    isSelected={selectedTodos.has(idx)}
                    onToggleSelect={onToggleSelect}
                />
            ))}
        </ul>
    );
}

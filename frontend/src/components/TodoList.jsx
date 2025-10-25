import React from 'react';
import "../styles/TodoList.css";
import { TodoItem } from './TodoItem';
export function TodoList({ todos, onToggleDone, onEdit, onRemove }) {
    return (
        <ul className="todo-list">
            {todos.length === 0 && (<li className="todo-list__item">No todos found</li>)}
            {todos.map((todo, idx) => (

                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggleDone={onToggleDone}
                    onEdit={onEdit}
                    onRemove={onRemove}
                    idx={idx}
                />
            ))}
        </ul>
    );
}

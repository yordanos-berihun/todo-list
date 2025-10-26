import React from 'react';
import '../styles/TodoItem.css';

export  function TodoItem({
  todo,
  idx,
  onToggleDone,
  onEdit,
  onRemove,
  selectMode,
  isSelected,
  onToggleSelect,
}) {
  const isOverdue =
    todo.dueDate &&
    !todo.done &&
    new Date(todo.dueDate) < new Date();

  const itemClass = `todo-item todo-item--priority-${todo.priority.toLowerCase()}`;

  const textClass = todo.done
    ? 'todo-item__text todo-item__text--done'
    : isOverdue
    ? 'todo-item__text todo-item__text--overdue'
    : 'todo-item__text todo-item__text--normal';

  return (
    <li className={itemClass}>
      {selectMode &&
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(idx)}
          className="todo-item__checkbox"
        />
      }
      <span className={textClass} title={todo.category} style={{flex: 1}}>
        {todo.text} {todo.category ? `[${todo.category}]` : ''}
        {todo.dueDate && (
          <span className={isOverdue ?
            "todo-item__due-date todo-item__due-date--overdue"
            : "todo-item__due-date todo-item__due-date--normal"
          }>
            (Due: {todo.dueDate}{isOverdue && !todo.done
              ? " 🔴 Overdue!"
              : ""}
            )
          </span>
        )}
        {todo.priority && (
          <span className={`todo-item__priority todo-item__priority--${todo.priority.toLowerCase()}`}>
            {todo.priority}
          </span>
        )}
      </span>
      {/* Actions always in the same place */}
      <div className="todo-item__actions">
        <button onClick={() => onToggleDone(idx)} className="todo-item__button">
          {todo.done ? "Undo" : "Done"}
        </button>
        <button onClick={() => onEdit(idx)} className="todo-item__button">
          Edit
        </button>
        <button onClick={() => onRemove(idx)} className="todo-item__button todo-item__button--delete">
          Delete
        </button>
      </div>
    </li>
  );
}

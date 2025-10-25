import React from 'react';
import '../styles/BulkActions.css';

export  function BulkActions({
  selectMode,
  setSelectMode,
  selectedTodos,
  setSelectedTodos,
  todos,
  onBulkDelete,
  onBulkComplete,
  onBulkUncomplete
}) {
  const selectedCount = selectedTodos.size;

  // Toggle select all
  const handleSelectAll = () => {
    if (selectedTodos.size === todos.length) {
      // Deselect all
      setSelectedTodos(new Set());
    } else {
      // Select all
      setSelectedTodos(new Set(todos.map((_, idx) => idx)));
    }
  };

  return (
    <div className="bulk-actions">
      <button
        className={selectMode ? "bulk-actions__toggle bulk-actions__toggle--active" : "bulk-actions__toggle"}
        onClick={() => {
          setSelectMode(!selectMode);
          setSelectedTodos(new Set());
        }}
      >
        {selectMode ? '✖ Cancel Selection' : '☑️ Select Multiple'}
      </button>

      {selectMode && (
        <div className="bulk-actions__panel">
          <button
            className="bulk-actions__select-all"
            onClick={handleSelectAll}
          >
            {selectedTodos.size === todos.length ? 'Deselect All' : 'Select All'}
          </button>

          <span className="bulk-actions__count">
            {selectedCount} selected
          </span>

          {selectedCount > 0 && (
            <div className="bulk-actions__buttons">
              <button
                className="bulk-actions__btn bulk-actions__btn--complete"
                onClick={onBulkComplete}
              >
                ✓ Mark Done ({selectedCount})
              </button>
              <button
                className="bulk-actions__btn bulk-actions__btn--uncomplete"
                onClick={onBulkUncomplete}
              >
                ↶ Mark Undone ({selectedCount})
              </button>
              <button
                className="bulk-actions__btn bulk-actions__btn--delete"
                onClick={onBulkDelete}
              >
                🗑️ Delete ({selectedCount})
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

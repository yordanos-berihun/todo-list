import React from "react";
import "../styles/SortBar.css";

export default function SortBar({ sortBy, setSortBy, sortDesc, setSortDesc }) {
  return (
    <div className="sort-bar">
      <label>Sort by:</label>
      <select
        value={sortBy}
        onChange={e => setSortBy(e.target.value)}
        className="sort-bar__select"
      >
        <option value="default">Default (Newest)</option>
        <option value="dueDate">Due Date</option>
        <option value="priority">Priority</option>
        <option value="category">Category</option>
        <option value="alpha">A–Z</option>
      </select>
      <button
        className="sort-bar__toggle"
        onClick={() => setSortDesc(sd => !sd)}
        title={sortDesc ? "Descending" : "Ascending"}
      >
        {sortDesc ? "⬇️ Desc" : "⬆️ Asc"}
      </button>
    </div>
  );
}

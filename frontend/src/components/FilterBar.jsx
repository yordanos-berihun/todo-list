import "../styles/FilterBar.css";
import React from "react";
const CATEGORIES = ["Personal", "School", "Work", "Other"];
export function FilterBar({ search, setSearch, filterCategory, setFilterCategory }) {
    return (
        
        <div className="filter-bar">
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search todos..."
                className="filter-bar__search"
            />
            <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="filter-bar__category-select"
            >
                <option value="">All Categories</option>
                {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                        {category}
                    </option>
                ))}
            </select>
        </div>
    );
}
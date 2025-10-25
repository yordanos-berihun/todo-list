import React from 'react';
import '../styles/Stats.css';

export function Stats({ todos }) {
  // Calculate statistics
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.done).length;
  const activeTodos = totalTodos - completedTodos;
  const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;
  
  // Count overdue todos
  const overdueTodos = todos.filter(todo => 
    todo.dueDate && 
    !todo.done && 
    new Date(todo.dueDate) < new Date()
  ).length;

  // Count by priority
  const highPriority = todos.filter(todo => todo.priority === "High" && !todo.done).length;
  const mediumPriority = todos.filter(todo => todo.priority === "Medium" && !todo.done).length;
  const lowPriority = todos.filter(todo => todo.priority === "Low" && !todo.done).length;

  // Count by category
  const categoryCount = {};
  todos.forEach(todo => {
    if (!todo.done) {
      categoryCount[todo.category] = (categoryCount[todo.category] || 0) + 1;
    }
  });

  return (
    <div className="stats">
      <h2 className="stats__title">📊 Statistics</h2>
      
      {/* Overview Stats */}
      <div className="stats__grid">
        <div className="stats__card stats__card--total">
          <div className="stats__card-value">{totalTodos}</div>
          <div className="stats__card-label">Total Tasks</div>
        </div>
        
        <div className="stats__card stats__card--active">
          <div className="stats__card-value">{activeTodos}</div>
          <div className="stats__card-label">Active</div>
        </div>
        
        <div className="stats__card stats__card--completed">
          <div className="stats__card-value">{completedTodos}</div>
          <div className="stats__card-label">Completed</div>
        </div>
        
        <div className="stats__card stats__card--overdue">
          <div className="stats__card-value">{overdueTodos}</div>
          <div className="stats__card-label">Overdue</div>
        </div>
      </div>

      {/* Completion Progress Bar */}
      <div className="stats__progress">
        <div className="stats__progress-header">
          <span>Completion Rate</span>
          <span className="stats__progress-percentage">{completionRate}%</span>
        </div>
        <div className="stats__progress-bar">
          <div 
            className="stats__progress-fill" 
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
      </div>

      {/* Priority Breakdown */}
      <div className="stats__section">
        <h3 className="stats__section-title">By Priority (Active)</h3>
        <div className="stats__priority-list">
          <div className="stats__priority-item">
            <span className="stats__priority-badge stats__priority-badge--high">High</span>
            <span className="stats__priority-count">{highPriority}</span>
          </div>
          <div className="stats__priority-item">
            <span className="stats__priority-badge stats__priority-badge--medium">Medium</span>
            <span className="stats__priority-count">{mediumPriority}</span>
          </div>
          <div className="stats__priority-item">
            <span className="stats__priority-badge stats__priority-badge--low">Low</span>
            <span className="stats__priority-count">{lowPriority}</span>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="stats__section">
        <h3 className="stats__section-title">By Category (Active)</h3>
        <div className="stats__category-list">
          {Object.entries(categoryCount).length === 0 ? (
            <p className="stats__empty">No active tasks</p>
          ) : (
            Object.entries(categoryCount).map(([category, count]) => (
              <div key={category} className="stats__category-item">
                <span className="stats__category-name">{category}</span>
                <span className="stats__category-count">{count}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

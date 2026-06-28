function FilterBar({ filters, onFilterChange, taskCounts }) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Status:</label>
        <select
          value={filters.status}
          onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Priority:</label>
        <select
          value={filters.priority}
          onChange={(e) => onFilterChange({ ...filters, priority: e.target.value })}
        >
          <option value="">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort by:</label>
        <select
          value={filters.sortBy}
          onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value })}
        >
          <option value="createdAt">Date Created</option>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
          <option value="title">Title</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Order:</label>
        <select
          value={filters.order}
          onChange={(e) => onFilterChange({ ...filters, order: e.target.value })}
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>

      <div className="task-counts">
        <span className="count-badge">Total: {taskCounts.total}</span>
        <span className="count-badge pending">Pending: {taskCounts.pending}</span>
        <span className="count-badge in-progress">In Progress: {taskCounts.inProgress}</span>
        <span className="count-badge completed">Completed: {taskCounts.completed}</span>
      </div>
    </div>
  );
}

export default FilterBar;

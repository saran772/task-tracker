function TaskItem({ task, onEdit, onDelete, onStatusChange }) {
  const priorityClass = `priority-${task.priority}`;
  const statusClass = `status-${task.status}`;

  const formatDate = (dateStr) => {
    if (!dateStr) return "No due date";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className={`task-card ${statusClass}`}>
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`badge ${priorityClass}`}>{task.priority}</span>
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-meta">
        <span className="task-date">📅 {formatDate(task.dueDate)}</span>
      </div>

      <div className="task-footer">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className={`status-select ${statusClass}`}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <div className="task-actions">
          <button className="btn-icon" onClick={() => onEdit(task)} title="Edit">
            ✏️
          </button>
          <button className="btn-icon" onClick={() => onDelete(task._id)} title="Delete">
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;

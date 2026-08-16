function TaskItem({ title, status, priority, dueDate }) {
  return (
    <div className="task-item">

      <div className="task-info">
        <h3>{title}</h3>
        <span>{dueDate}</span>
      </div>

      <span className={`task-status ${status.toLowerCase().replace(' ', '-')}`}>
        {status}
      </span>

      <span className={`task-priority ${priority.toLowerCase()}`}>
        {priority}
      </span>

    </div>
  )
}

export default TaskItem
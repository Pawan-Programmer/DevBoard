function ProjectCard({ name, description, progress, tasks }) {
  return (
    <div className="project-card">

      <div className="project-card-header">
        <div>
          <h3>{name}</h3>
          <p>{description}</p>
        </div>

        <span className="project-progress">
          {progress}%
        </span>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="project-card-footer">
        <span>{tasks} tasks remaining</span>

        <div className="project-members">
          👤 👤 👤
        </div>
      </div>

    </div>
  )
}

export default ProjectCard
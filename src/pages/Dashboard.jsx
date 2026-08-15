import StatCard from "../components/StatCard";
import ProjectCard from '../components/ProjectCard'

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Good morning, Pawan 👋</h1>
          <p className="dashboard-subtitle">
            Here's what's happening with your projects today.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Projects" value="12" />

        <StatCard title="Tasks" value="48" />

        <StatCard title="Completion" value="78%" />
      </div>
      <div className="projects-section">
        <div className="section-header">
          <div>
            <p className="eyebrow">WORKSPACE</p>
            <h2>Active Projects</h2>
          </div>

          <button className="view-all-button">View all →</button>
        </div>

        <div className="projects-list">
          <ProjectCard
            name="DevBoard"
            description="Intelligent project management platform"
            progress={78}
            tasks={8}
          />

          <ProjectCard
            name="GreenPlate"
            description="Food management platform"
            progress={62}
            tasks={12}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

import StatCard from "../components/StatCard";
import ProjectCard from "../components/ProjectCard";
import TaskItem from "../components/TaskItem";
import AIInsight from "../components/AIInsight";

function Dashboard() {
  return (
    <div className="dashboard">

      {/* DASHBOARD HEADER */}
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">OVERVIEW</p>

          <h1>Good morning, Pawan 👋</h1>

          <p className="dashboard-subtitle">
            Here's what's happening with your projects today.
          </p>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="stats-grid">
        <StatCard title="Projects" value="12" />
        <StatCard title="Tasks" value="48" />
        <StatCard title="Completion" value="78%" />
      </div>

      {/* ACTIVE PROJECTS */}
      <div className="projects-section">
        <div className="section-header">
          <div>
            <p className="eyebrow">WORKSPACE</p>
            <h2>Active Projects</h2>
          </div>

          <button className="view-all-button">
            View all →
          </button>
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

      {/* AI INSIGHTS */}
      <AIInsight />

      {/* RECENT TASKS */}
      <div className="tasks-section">
        <div className="section-header">
          <div>
            <p className="eyebrow">WORKFLOW</p>
            <h2>Recent Tasks</h2>
          </div>

          <button className="view-all-button">
            View all →
          </button>
        </div>

        <div className="tasks-list">
          <TaskItem
            title="Build Dashboard UI"
            status="In Progress"
            priority="High"
            dueDate="Today"
          />

          <TaskItem
            title="Create Login Page"
            status="Todo"
            priority="Medium"
            dueDate="Aug 16"
          />

          <TaskItem
            title="Fix Navbar Responsive"
            status="Done"
            priority="Low"
            dueDate="Aug 14"
          />
        </div>
      </div>

    </div>
  );
}

export default Dashboard;

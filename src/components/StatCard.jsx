function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <p className="stat-title">{title}</p>

      <div className="stat-content">
        <h2 className="stat-value">{value}</h2>
      </div>
    </div>
  )
}

export default StatCard
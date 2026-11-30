function StatCard({ title, value, growth }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <h1>{value}</h1>
      <p>{growth}</p>
    </div>
  );
}

export default StatCard;
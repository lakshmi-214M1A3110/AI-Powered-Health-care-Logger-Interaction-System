const Dashboard = () => {
  const stats = [
    {
      title: "Total Interactions",
      value: "128",
    },
    {
      title: "Positive Sentiment",
      value: "72%",
    },
    {
      title: "Pending Follow-ups",
      value: "14",
    },
    {
      title: "Monthly Visits",
      value: "36",
    },
  ];

  return (
    <div className="dashboard-grid">
      {stats.map((item, index) => (
        <div key={index} className="dashboard-card">
          <h3>{item.title}</h3>
          <h2>{item.value}</h2>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
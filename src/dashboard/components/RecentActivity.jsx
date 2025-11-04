const RecentActivity = ({ activities }) => {
  return (
    <div className="fair-security-recent">
      <h2>Recent Activity</h2>
      <div className="activity-list">
        {activities.length === 0 ? (
          <p className="no-activity">
            No recent activity. Run a scan to get started.
          </p>
        ) : (
          <ul>
            {activities.map((activity, index) => (
              <li key={index} className="activity-item">
                <span className="activity-time">{activity.time}</span>
                <span className="activity-message">{activity.message}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default RecentActivity;

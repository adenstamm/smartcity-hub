export default function AdminDashboard() {
  return (
    <section>
      <h1>City Admin Dashboard</h1>
      <p className="muted">Manage community events, announcements, service requests, and flagged content.</p>
      <div className="grid">
        <div className="card"><h3>Manage Community Events</h3><p>Create, update, and delete events.</p></div>
        <div className="card"><h3>Manage Announcements</h3><p>Post city-wide updates.</p></div>
        <div className="card"><h3>Manage Flagged Content</h3><p>Review flagged posts and comments.</p></div>
        <div className="card"><h3>Monitor Citizen Engagement</h3><p>View participation statistics.</p></div>
      </div>
      <p className="muted">Coming in a later phase.</p>
    </section>
  );
}

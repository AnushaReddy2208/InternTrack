import EditApplicationForm from "../components/applications/EditApplicationForm";
import AddApplicationForm from "../components/applications/AddApplicationForm";
import { useEffect, useState } from "react";
import { BriefcaseBusiness, ClipboardList, Users, Trophy, LogOut, RefreshCw } from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();
  const handleLogout = () => {
  const confirmLogout = window.confirm(
    "Are you sure you want to logout?"
  );

  if (confirmLogout) {
    logout();
  }
};
const [searchTerm, setSearchTerm] = useState("");
const [statusFilter, setStatusFilter] = useState("All");
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const [editingApplication, setEditingApplication] = useState(null);
  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axiosInstance.get("/applications");

      const data = response.data;
      const records = Array.isArray(data)
        ? data
        : data.applications || [];

      setApplications(records);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load applications. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
const handleDelete = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this application?"
  );

  if (!confirmed) return;

  try {
    await axiosInstance.delete(`/applications/${id}`);
    await fetchApplications();
  } catch (error) {
    console.error("Delete error:", error);
    alert("Unable to delete application.");
  }
};

const handleStatusChange = async (id, newStatus) => {
  try {
    await axiosInstance.put(`/applications/${id}`, {
      status: newStatus,
    });

    await fetchApplications();
  } catch (error) {
    console.error("Update error:", error);
    alert("Unable to update application status.");
  }
};
  useEffect(() => {
    fetchApplications();
  }, []);

  const interviews = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const assessments = applications.filter(
    (app) => app.status === "Assessment"
  ).length;

  const selected = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  const stats = [
    { title: "Total Applications", value: applications.length, icon: ClipboardList },
    { title: "Interviews", value: interviews, icon: Users },
    { title: "Assessments", value: assessments, icon: BriefcaseBusiness },
    { title: "Selected", value: selected, icon: Trophy },
  ];
const filteredApplications = applications.filter((app) => {
  const search = searchTerm.toLowerCase();

  const matchesSearch =
    app.companyName.toLowerCase().includes(search) ||
    app.role.toLowerCase().includes(search);

  const matchesStatus =
    statusFilter === "All" || app.status === statusFilter;

  return matchesSearch && matchesStatus;
});
  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <BriefcaseBusiness size={28} />
          <h2>InternTrack</h2>
        </div>

        <div className="dashboard-user">
          <span>Welcome, {user?.name || "User"}</span>
         <button onClick={handleLogout} className="logout-button">
            <LogOut size={17} /> Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-heading">
          <div>
            <h1>Dashboard</h1>
            <p>Track and manage your internship applications.</p>
          </div>

          <button onClick={fetchApplications} className="refresh-button">
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        <section className="stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;
const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this application?"
  );

  if (!confirmDelete) return;

  try {
    await axiosInstance.delete(`/applications/${id}`);
    fetchApplications();
  } catch (error) {
    setError(
      error.response?.data?.message || "Failed to delete application"
    );
  }
};

const handleStatusChange = async (id, newStatus) => {
  try {
    await axiosInstance.put(`/applications/${id}`, {
      status: newStatus,
    });

    fetchApplications();
  } catch (err) {
    alert("Unable to update application status.");
  }
};
            return (
              <div className="stat-card" key={stat.title}>
                <div>
                  <p>{stat.title}</p>
                  <h2>{stat.value}</h2>
                </div>
                <Icon size={28} />
              </div>
            );
          })}
        </section>
{editingApplication ? (
  <EditApplicationForm
    application={editingApplication}
    onUpdated={async () => {
      setEditingApplication(null);
      await fetchApplications();
    }}
    onCancel={() => setEditingApplication(null)}
  />
) : (
  <AddApplicationForm onAdded={fetchApplications} />
)}
        <section className="applications-section">
          <h2>My Applications</h2>
<div className="application-filters">
  <input
    type="text"
    placeholder="Search company or job role..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="All">All Applications</option>
    <option value="Applied">Applied</option>
    <option value="Assessment">Assessment</option>
    <option value="Interview">Interview</option>
    <option value="Selected">Selected</option>
    <option value="Rejected">Rejected</option>
  </select>
</div>
          {loading && <p>Loading applications...</p>}

          {error && (
            <div className="error-message">
              {error}
              <button onClick={fetchApplications}>Try again</button>
            </div>
          )}
{loading && (
  <div className="loading-message">
    <p>Loading your internship applications...</p>
  </div>
)}
{!loading && error && (
  <div className="error-message">
    {error}
  </div>
)}
          {!loading && !error && applications.length === 0 && (
            <p className="empty-message">
              No applications found. Your internship applications will appear here.
            </p>
          )}

          {!loading && !error && applications.length > 0 && (
            <div className="table-container">
              <table className="applications-table">
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Role</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Applied Date</th>
                    <th>Update Status</th>
<th>Action</th>
                  </tr>
                </thead>

                
<tbody>
  {filteredApplications.map((app) => (
    <tr key={app._id}>
      <td>{app.companyName}</td>
      <td>{app.role}</td>
      <td>{app.location || "Not specified"}</td>

      <td>
        <span className={`status ${app.status?.toLowerCase()}`}>
          {app.status}
        </span>
      </td>

      <td>
        {app.appliedDate
          ? new Date(app.appliedDate).toLocaleDateString()
          : "Not specified"}
      </td>

      <td>
        <select
          value={app.status}
          onChange={(e) =>
            handleStatusChange(app._id, e.target.value)
          }
        >
          <option value="Applied">Applied</option>
          <option value="Assessment">Assessment</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>
      </td>

      <td>
        <button
          onClick={() => setEditingApplication(app)}
          className="edit-button"
        >
          Edit
        </button>

        <button
          onClick={() => handleDelete(app._id)}
          className="delete-button"
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>

              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;

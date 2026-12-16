
import { useState } from "react";
import axiosInstance from "../../api/axiosInstance";

function EditApplicationForm({ application, onUpdated, onCancel }) {
  const [formData, setFormData] = useState({
    companyName: application.companyName || "",
    role: application.role || "",
    location: application.location || "",
    applicationLink: application.applicationLink || "",
    status: application.status || "Applied",
    appliedDate: application.appliedDate
      ? new Date(application.appliedDate).toISOString().slice(0, 10)
      : "",
    notes: application.notes || "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  if (!formData.companyName.trim()) {
    setError("Please enter the company name.");
    return;
  }

  if (!formData.role.trim()) {
    setError("Please enter the job role.");
    return;
  }

  if (formData.applicationLink.trim()) {
    try {
      const url = new URL(formData.applicationLink);

      if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error("Invalid URL");
      }
    } catch {
      setError("Please enter a valid application URL.");
      return;
    }
  }

  try {
    setLoading(true);

    await axiosInstance.put(
      `/applications/${application._id}`,
      formData
    );

    onUpdated();
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Unable to update application."
    );
  } finally {
    setLoading(false);
  }
};


  return (
    <section className="add-application-section">
      <h2>Edit Application</h2>

      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleSubmit} className="application-form">
        <label>Company Name *</label>
        <input
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          required
        />

        <label>Job Role *</label>
        <input
          name="role"
          value={formData.role}
          onChange={handleChange}
          required
        />

        <label>Location</label>
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
        />

        <label>Application Link</label>
        <input
          type="url"
          name="applicationLink"
          value={formData.applicationLink}
          onChange={handleChange}
        />

        <label>Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Applied">Applied</option>
          <option value="Assessment">Assessment</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <label>Application Date</label>
        <input
          type="date"
          name="appliedDate"
          value={formData.appliedDate}
          onChange={handleChange}
        />

        <label>Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows="3"
        />

        <button type="submit" disabled={loading}>
          {loading ? "Updating..." : "Save Changes"}
        </button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </section>
  );
}

export default EditApplicationForm;

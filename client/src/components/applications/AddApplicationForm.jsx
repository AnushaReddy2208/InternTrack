
import { useState } from "react";
import axiosInstance from "../../api/axiosInstance";

function AddApplicationForm({ onAdded }) {
  const [formData, setFormData] = useState({
    companyName: "",
    role: "",
    location: "",
    applicationLink: "",
    status: "Applied",
    appliedDate: new Date().toLocaleDateString("en-CA"),
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setSuccess("");

  // Validate required fields
  if (!formData.companyName.trim()) {
    setError("Please enter the company name.");
    return;
  }

  if (!formData.role.trim()) {
    setError("Please enter the job role.");
    return;
  }

  // Validate application URL if provided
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

    await axiosInstance.post("/applications", formData);

    setSuccess("Application added successfully!");

    setFormData({
      companyName: "",
      role: "",
      location: "",
      applicationLink: "",
      status: "Applied",
      appliedDate: new Date().toLocaleDateString("en-CA"),
      notes: "",
    });

    onAdded();
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Unable to add application. Please try again."
    );
  } finally {
    setLoading(false);
  }
};


  return (
    <section className="add-application-section">
      <h2>Add New Application</h2>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      <form onSubmit={handleSubmit} className="application-form">
        <label>Company Name *</label>
        <input
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          placeholder="Example: TCS"
          required
        />

        <label>Job Role *</label>
        <input
          name="role"
          value={formData.role}
          onChange={handleChange}
          placeholder="Example: Software Developer Intern"
          required
        />

        <label>Location</label>
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Example: Hyderabad"
        />

        <label>Application Link</label>
        <input
          type="url"
          name="applicationLink"
          value={formData.applicationLink}
          onChange={handleChange}
          placeholder="https://company.com/careers"
        />

        <label>Application Status</label>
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
          placeholder="Add interview details or reminders..."
          rows="3"
        />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Add Application"}
        </button>
      </form>
    </section>
  );
}

export default AddApplicationForm;


import { useEffect, useState } from "react";
import {
  MessageSquareWarning,
  RefreshCw,
  Plus,
  Building2,
  CalendarDays,
  AlertTriangle
} from "lucide-react";

import {
  getComplaints,
  getFacilities,
  createComplaint,
  updateComplaintStatus
} from "../services/api";

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    facility_id: "",
    title: "",
    description: "",
    priority: "Medium"
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [complaintResponse, facilityResponse] = await Promise.all([
        getComplaints(),
        getFacilities()
      ]);

      setComplaints(complaintResponse.data.data || []);
      setFacilities(facilityResponse.data.data || []);

    } catch (err) {
      setError("Unable to load complaints. Check your backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setMessage("");

      await createComplaint({
        ...form,
        facility_id: Number(form.facility_id)
      });

      setMessage("Complaint registered successfully!");

      setForm({
        facility_id: "",
        title: "",
        description: "",
        priority: "Medium"
      });

      setShowForm(false);
      await fetchData();

    } catch (err) {
      setMessage(
        err.response?.data?.message || "Failed to register complaint."
      );
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateComplaintStatus(id, status);
      setMessage("Complaint status updated successfully!");
      await fetchData();
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Unable to update complaint status."
      );
    }
  };

  const getPriorityClass = (priority) => {
    return priority?.toLowerCase() || "medium";
  };

  const getStatusClass = (status) => {
    return status?.toLowerCase().replace(/\s+/g, "-") || "pending";
  };

  return (
    <section className="page-section">

      <div className="page-heading">
        <div>
          <h2>Complaint Management</h2>
          <p>Register, monitor and resolve facility complaints.</p>
        </div>

        <div className="inspection-actions">
          <button className="refresh-button" onClick={fetchData}>
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            className="primary-button"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus size={17} />
            New Complaint
          </button>
        </div>
      </div>

      {message && (
        <div className="success-message">{message}</div>
      )}

      {showForm && (
        <div className="form-panel">

          <h3>
            <MessageSquareWarning size={20} />
            Register New Complaint
          </h3>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <div className="form-group">
                <label>Facility</label>

                <select
                  name="facility_id"
                  value={form.facility_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Facility</option>

                  {facilities.map((facility) => (
                    <option key={facility.id} value={facility.id}>
                      {facility.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Complaint Title</label>

                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter complaint title"
                  required
                />
              </div>

              <div className="form-group">
                <label>Priority</label>

                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  required
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label>Description</label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the complaint..."
                  rows="4"
                  required
                />
              </div>

            </div>

            <div className="form-actions">

              <button
                type="button"
                className="cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button type="submit" className="primary-button">
                Submit Complaint
              </button>

            </div>

          </form>
        </div>
      )}

      <div className="facility-table-panel">

        <div className="panel-heading">
          <h2>Complaint Records</h2>
          <MessageSquareWarning size={20} />
        </div>

        {loading ? (
          <div className="loading">Loading complaints...</div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : (
          <div className="table-wrapper">

            <table className="facility-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Facility</th>
                  <th>Complaint</th>
                  <th>Priority</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>

              <tbody>
                {complaints.map((item) => (
                  <tr key={item.id}>

                    <td>#{item.id}</td>

                    <td>
                      <span className="facility-name">
                        <Building2 size={16} />
                        {item.facility_name}
                      </span>
                    </td>

                    <td>
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>
                    </td>

                    <td>
                      <span className={`priority-badge ${getPriorityClass(item.priority)}`}>
                        <AlertTriangle size={13} />
                        {item.priority}
                      </span>
                    </td>

                    <td>
                      <span className="location-text">
                        <CalendarDays size={14} />
                        {new Date(item.created_at).toLocaleDateString("en-IN")}
                      </span>
                    </td>

                    <td>
                      <span className={`status-badge ${getStatusClass(item.status)}`}>
                        {item.status}
                      </span>
                    </td>

                    <td>
                      <select
                        value={item.status}
                        onChange={(e) =>
                          handleStatusChange(item.id, e.target.value)
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

            {complaints.length === 0 && (
              <div className="empty-state">
                No complaints found.
              </div>
            )}

          </div>
        )}

      </div>

    </section>
  );
}

export default Complaints;

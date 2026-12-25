
import { useEffect, useState } from "react";
import {
  ClipboardCheck,
  RefreshCw,
  Plus,
  CalendarDays,
  User,
  Building2
} from "lucide-react";

import {
  getInspections,
  getFacilities,
  createInspection
} from "../services/api";

function Inspections() {
  const [inspections, setInspections] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    facility_id: "",
    inspector: "",
    inspection_date: new Date().toLocaleDateString("en-CA"),
    cleanliness: "",
    odor: "",
    remarks: ""
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [inspectionResponse, facilityResponse] = await Promise.all([
        getInspections(),
        getFacilities()
      ]);

      setInspections(inspectionResponse.data.data || []);
      setFacilities(facilityResponse.data.data || []);
    } catch (err) {
      setError("Unable to load inspection records.");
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

      await createInspection({
        ...form,
        facility_id: Number(form.facility_id),
        cleanliness: Number(form.cleanliness),
        odor: Number(form.odor)
      });

      setMessage("Inspection added successfully!");

      setForm({
        facility_id: "",
        inspector: "",
        inspection_date: new Date().toLocaleDateString("en-CA"),
        cleanliness: "",
        odor: "",
        remarks: ""
      });

      setShowForm(false);
      await fetchData();

    } catch (err) {
      setMessage(
        err.response?.data?.message || "Failed to create inspection."
      );
    }
  };

  return (
    <section className="page-section">

      <div className="page-heading">
        <div>
          <h2>Inspection Management</h2>
          <p>Record and monitor facility inspections.</p>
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
            New Inspection
          </button>
        </div>
      </div>

      {message && (
        <div className="success-message">{message}</div>
      )}

      {showForm && (
        <div className="form-panel">
          <h3>
            <ClipboardCheck size={20} />
            Add New Inspection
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
                <label>Inspector Name</label>
                <input
                  name="inspector"
                  value={form.inspector}
                  onChange={handleChange}
                  placeholder="Enter inspector name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Inspection Date</label>
                <input
                  type="date"
                  name="inspection_date"
                  value={form.inspection_date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Cleanliness Score (0-10)</label>
                <input
                  type="number"
                  name="cleanliness"
                  min="0"
                  max="10"
                  step="0.1"
                  value={form.cleanliness}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Odor Score (0-10)</label>
                <input
                  type="number"
                  name="odor"
                  min="0"
                  max="10"
                  step="0.1"
                  value={form.odor}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>Remarks</label>
                <textarea
                  name="remarks"
                  value={form.remarks}
                  onChange={handleChange}
                  placeholder="Enter inspection remarks"
                  rows="3"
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
                Save Inspection
              </button>
            </div>

          </form>
        </div>
      )}

      <div className="facility-table-panel">

        <div className="panel-heading">
          <h2>Inspection History</h2>
          <ClipboardCheck size={20} />
        </div>

        {loading ? (
          <div className="loading">Loading inspections...</div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : (
          <div className="table-wrapper">
            <table className="facility-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Facility</th>
                  <th>Inspector</th>
                  <th>Date</th>
                  <th>Cleanliness</th>
                  <th>Odor</th>
                  <th>Remarks</th>
                </tr>
              </thead>

              <tbody>
                {inspections.map((item) => (
                  <tr key={item.id}>
                    <td>#{item.id}</td>

                    <td>
                      <span className="facility-name">
                        <Building2 size={16} />
                        {item.facility_name}
                      </span>
                    </td>

                    <td>
                      <span className="location-text">
                        <User size={15} />
                        {item.inspector}
                      </span>
                    </td>

                    <td>
                      <span className="location-text">
                        <CalendarDays size={15} />
                        {new Date(item.inspection_date).toLocaleDateString("en-IN")}
                      </span>
                    </td>

                    <td>{item.cleanliness}/10</td>
                    <td>{item.odor}/10</td>
                    <td>{item.remarks || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {inspections.length === 0 && (
              <div className="empty-state">
                No inspection records found.
              </div>
            )}
          </div>
        )}

      </div>

    </section>
  );
}

export default Inspections;

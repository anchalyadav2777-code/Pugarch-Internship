
import { useEffect, useState } from "react";
import { Search, RefreshCw, Building2, MapPin } from "lucide-react";
import { getFacilities } from "../services/api";

function Facilities() {
  const [facilities, setFacilities] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFacilities = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getFacilities();
      setFacilities(response.data.data || []);
    } catch (err) {
      setError("Unable to load facilities. Please check the backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  const filteredFacilities = facilities.filter((facility) => {
    const matchesSearch =
      facility.name?.toLowerCase().includes(search.toLowerCase()) ||
      facility.location?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || facility.status === status;

    return matchesSearch && matchesStatus;
  });

  const getStatusClass = (value) => {
    if (value === "Good") return "status-good";
    if (value === "Average") return "status-average";
    return "status-poor";
  };

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <h2>Facilities Management</h2>
          <p>Manage and monitor all registered facilities.</p>
        </div>

        <button className="refresh-button" onClick={fetchFacilities}>
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <div className="facility-summary">
        <div>
          <Building2 size={23} />
          <span>Total Facilities</span>
          <strong>{facilities.length}</strong>
        </div>
        <div>
          <span>Good</span>
          <strong>
            {facilities.filter((f) => f.status === "Good").length}
          </strong>
        </div>
        <div>
          <span>Average</span>
          <strong>
            {facilities.filter((f) => f.status === "Average").length}
          </strong>
        </div>
        <div>
          <span>Poor</span>
          <strong>
            {facilities.filter((f) => f.status === "Poor").length}
          </strong>
        </div>
      </div>

      <div className="facility-table-panel">
        <div className="table-toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search facility or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Good">Good</option>
            <option value="Average">Average</option>
            <option value="Poor">Poor</option>
          </select>
        </div>

        {loading ? (
          <div className="loading">Loading facilities...</div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : (
          <div className="table-wrapper">
            <table className="facility-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Facility Name</th>
                  <th>Location</th>
                  <th>Cleanliness</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredFacilities.map((facility) => (
                  <tr key={facility.id}>
                    <td>#{facility.id}</td>
                    <td>
                      <div className="facility-name">
                        <Building2 size={18} />
                        <strong>{facility.name}</strong>
                      </div>
                    </td>
                    <td>
                      <span className="location-text">
                        <MapPin size={15} />
                        {facility.location}
                      </span>
                    </td>
                    <td>
                      <strong>{Number(facility.cleanliness).toFixed(2)}/10</strong>
                    </td>
                    <td>
                      <span className={`status-badge ${getStatusClass(facility.status)}`}>
                        {facility.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredFacilities.length === 0 && (
              <div className="empty-state">
                No matching facilities found.
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default Facilities;

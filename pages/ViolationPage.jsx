import React, { useState } from "react";
import { alerts } from "../data/alert";
import "./ViolationPage.css";

const ViolationPage = () => {
  const [sortType, setSortType] = useState("time");
  const [alertData, setAlertData] = useState(alerts);
  const [searchTerm, setSearchTerm] = useState("");

  // Sort alerts dynamically
  const handleSort = (type) => {
    const sorted = [...alertData];
    if (type === "time") {
      sorted.sort((a, b) => {
        const timeA = new Date(a.fields.find(f => f.label === "Triggered At")?.value);
        const timeB = new Date(b.fields.find(f => f.label === "Triggered At")?.value);
        return timeA - timeB;
      });
    } else if (type === "severity") {
      const order = { Critical: 1, High: 2, Warning: 3, Info: 4 };
      sorted.sort((a, b) => (order[a.severity] || 99) - (order[b.severity] || 99));
    }
    setSortType(type);
    setAlertData(sorted);
  };

  // Toggle sort order
  const toggleSort = () => {
    const newSort = sortType === "time" ? "severity" : "time";
    handleSort(newSort);
  };

  // Download
  const handleDownload = () => {
    const headers = [
      "Name",
      "Severity",
      "Current Value",
      "Threshold",
      "Duration",
      "Triggered At",
      "Alert Channel",
    ];
    const rows = alertData.map(alert => {
      const get = label => alert.fields.find(f => f.label === label)?.value || "";
      return [
        alert.name,
        alert.severity,
        get("Current Value"),
        get("Threshold"),
        get("Duration"),
        get("Triggered At"),
        Array.isArray(get("Alert Channel")) ? get("Alert Channel").join("; ") : get("Alert Channel"),
      ];
    });

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map(r => r.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "violation_history.csv";
    link.click();
  };

  // Filtered search
  const filteredAlerts = alertData.filter(alert => {
    const search = searchTerm.toLowerCase();
    const fieldValues = alert.fields.map(f => String(f.value || "")).join(" ").toLowerCase();
    return (
      alert.name.toLowerCase().includes(search) ||
      alert.severity.toLowerCase().includes(search) ||
      fieldValues.includes(search)
    );
  });

  return (
    <div id="violation-container">
      <h3 className="violation-title">Violation History</h3>

      {/* Header Controls */}
      <div className="violation-header">
        <p className="violation-subtitle">Complete record of violations and resolutions</p>
        <div className="violation-controls">
          <input
            type="text"
            placeholder="Search violations..."
            className="violation-search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="violation-btn violation-btn-download" onClick={handleDownload}>
            Download
          </button>
          <button className="violation-btn violation-btn-sort" onClick={toggleSort}>
            Sort by {sortType === "time" ? "Severity" : "Time"} 
          </button>
        </div>
      </div>

      {/* Table Section */}
      <table className="violation-table">
        <thead>
          <tr>
            <th>Status</th>
            <th>Severity</th>
            <th>Rule Name</th>
            <th>KPI</th>
            <th>Value</th>
            <th>Threshold</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody>
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((alert) => {
              const get = label => alert.fields.find(f => f.label === label)?.value || "";
              return (
                <tr key={alert.id}>
                  <td className="violation-status">Active</td>
                  <td className={`violation-severity ${alert.severity.toLowerCase()}`}>
                    {alert.severity}
                  </td>
                  <td>{alert.name}</td>
                  <td>{alert.name.split(" ")[0]}</td>
                  <td>{get("Current Value")}</td>
                  <td>{get("Threshold")}</td>
                  <td>{get("Duration")}</td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="7" className="violation-empty">
                No violations found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ViolationPage;

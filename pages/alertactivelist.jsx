import React, { useState, useMemo } from "react";
import { alerts } from "../data/alert";
import "./alertactivelist.css";

const AlertList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("severity");
  const [filterSeverity, setFilterSeverity] = useState(null);

  const allSeverities = useMemo(
    () => [...new Set(alerts.map((a) => a.severity))],
    []
  );

  const sortedAlerts = useMemo(() => {
    const sorted = [...alerts].sort((a, b) => {
      if (sortBy === "severity") {
        const order = allSeverities.reduce((acc, sev, i) => {
          acc[sev] = i + 1;
          return acc;
        }, {});
        return (order[a.severity] || 99) - (order[b.severity] || 99);
      } else if (sortBy === "time") {
        const getTime = (alert) =>
          new Date(alert.fields.find((f) => f.label === "Triggered At")?.value);
        return getTime(a) - getTime(b);
      }
      return 0;
    });
    return sorted;
  }, [sortBy, allSeverities]);

  const filteredAlerts = useMemo(() => {
    const search = searchTerm.toLowerCase();
    return sortedAlerts.filter((alert) => {
      const fieldValues = alert.fields
        .map((f) => String(f.value || "").toLowerCase())
        .join(" ");
      const matchesSearch =
        alert.name.toLowerCase().includes(search) ||
        alert.severity.toLowerCase().includes(search) ||
        fieldValues.includes(search);

      const matchesSeverity = filterSeverity
        ? alert.severity === filterSeverity
        : true;

      return matchesSearch && matchesSeverity;
    });
  }, [searchTerm, sortedAlerts, filterSeverity]);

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
    const rows = filteredAlerts.map((alert) => {
      const get = (label) =>
        alert.fields.find((f) => f.label === label)?.value || "";
      return [
        alert.name,
        alert.severity,
        get("Current Value"),
        get("Threshold"),
        get("Duration"),
        get("Triggered At"),
        Array.isArray(get("Alert Channel"))
          ? get("Alert Channel").join("; ")
          : get("Alert Channel"),
      ];
    });

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((r) => r.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "active_alerts.csv";
    link.click();
  };

  const severityCounts = useMemo(() => {
    const counts = {};
    allSeverities.forEach((sev) => (counts[sev] = 0));
    filteredAlerts.forEach((alert) => {
      counts[alert.severity] = (counts[alert.severity] || 0) + 1;
    });
    return counts;
  }, [filteredAlerts, allSeverities]);

  return (
    <div id="alertlist-container">
      <h2 className="alertlist-title">Active Alerts</h2>

      {/* Header Controls */}
      <div className="alertlist-header">
        <span className="alertlist-header-desc">Currently triggered alerts</span>

        <div className="alertlist-controls">
          <input
            type="text"
            className="alertlist-search"
            placeholder="Search alerts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button
            className="alertlist-download-btn"
            onClick={handleDownload}
          >
            Download CSV
          </button>

          <div className="alertlist-sort">
            <label htmlFor="sort-select">Sort By:</label>
            <select
              id="sort-select"
              className="alertlist-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="severity">BySeverity</option>
              <option value="time">ByTime</option>
            </select>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div id="alertlist-status-bar">
        {allSeverities.map((sev) => (
          <span
            key={sev}
            className={`alertlist-status-item ${sev.toLowerCase()} ${
              filterSeverity === sev ? "active" : ""
            }`}
            onClick={() =>
              setFilterSeverity(filterSeverity === sev ? null : sev)
            }
          >
            {sev} ({severityCounts[sev]})
          </span>
        ))}
      </div>

      {/* Alerts List */}
      <div id="alertlist-cards">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => (
            <div key={alert.id} className="alertlist-card">
              <div className="alertlist-card-header">
                <span className="alertlist-card-title">
                  Alert Name: {alert.name}
                </span>
                <span
                  className={`alertlist-severity-tag ${alert.severity.toLowerCase()}`}
                >
                  {alert.severity}
                </span>
              </div>
              <hr />
              {alert.fields.map((field, idx) => (
                <div key={idx} className="alertlist-field">
                  <span>
                    {field.label}:{" "}
                    {Array.isArray(field.value)
                      ? field.value.join(", ")
                      : field.value}
                  </span>
                </div>
              ))}
            </div>
          ))
        ) : (
          <div className="alertlist-empty">No alerts found</div>
        )}
      </div>
    </div>
  );
};

export default AlertList;

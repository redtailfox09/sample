import React, { useEffect, useState } from "react";
import "../App.css"; // Use global styles

const RuleCatalog = () => {
  const [rules, setRules] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch("http://localhost:5000/rules");
      if (!response.ok) throw new Error("Failed to fetch rules");
      const data = await response.json();

      setRules(data);

      // Extract unique categories dynamically from rule data
      const allCategories = [
        "All",
        ...new Set(
          data
            .map((r) => r.category || "Uncategorized")
            .filter((cat) => cat.trim() !== "")
        ),
      ];
      setCategories(allCategories);
    } catch (err) {
      setError("Could not load rules. Please check your server.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this rule?")) return;
    try {
      await fetch(`http://localhost:5000/rules/${id}`, { method: "DELETE" });
      fetchRules(); // Refresh dynamically
    } catch (err) {
      alert("Failed to delete rule");
    }
  };

  const filteredRules = rules.filter((rule) => {
    const matchesCategory =
      filterCategory === "All" ||
      rule.category === filterCategory ||
      (!rule.category && filterCategory === "Uncategorized");
    const matchesSearch = JSON.stringify(rule)
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="rule-catalog-container">
      <div id="catalog-header">
        <h2 id="catalog-title">Rule Catalog</h2>

        <div id="catalog-controls">
          <input
            id="rule-search"
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            id="rule-category-filter"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button id="refresh-button" onClick={fetchRules}>
            Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <p id="loading-text">Loading rules...</p>
      ) : error ? (
        <p id="error-text">{error}</p>
      ) : filteredRules.length === 0 ? (
        <p id="no-data-text">No rules found.</p>
      ) : (
        <div id="rule-list">
          {filteredRules.map((rule) => (
            <div key={rule.timestamp || rule.id} className="rule-card">
              <div className="rule-card-header">
                <h4 className="rule-card-title">{rule.ruleName || "Unnamed Rule"}</h4>
                <span className="rule-card-severity">
                  {rule.severity || "Unknown"}
                </span>
              </div>

              <div className="rule-card-body">
                {Object.entries(rule).map(([key, value]) => {
                  if (["ruleName", "timestamp", "id"].includes(key)) return null;
                  return (
                    <p key={key} className="rule-property">
                      <strong>{key}:</strong>{" "}
                      {Array.isArray(value)
                        ? value.join(", ")
                        : typeof value === "object"
                        ? JSON.stringify(value)
                        : value?.toString() || "-"}
                    </p>
                  );
                })}
              </div>

              <div className="rule-card-actions">
                <button
                  className="edit-rule-button"
                  onClick={() => alert("Edit feature coming soon!")}
                >
                  Edit
                </button>
                <button
                  className="delete-rule-button"
                  onClick={() =>
                    handleDelete(rule.timestamp || rule.id || rule._id)
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RuleCatalog;

import React from "react";

const SeveritySelector = ({ severities, severity, setSeverity }) => {
  return (
    <div className="severity">
      {severities.map((opt) => (
        <label key={opt}>
          <input
            type="radio"
            name="severity"
            value={opt}
            checked={severity === opt}
            onChange={(e) => setSeverity(e.target.value)}
          />
          {opt}
        </label>
      ))}
    </div>
  );
};

export default SeveritySelector;

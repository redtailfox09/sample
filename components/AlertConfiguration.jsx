import React, { useState } from "react";
// import "./alertconfig.css";

const config = {
  title: "Alert Configuration",
  sections: [
    {
      title: "Threshold Levels",
      fields: [
        { name: "critical", label: "Critical", type: "number", required: true, unit: "alerts/day" },
        { name: "major", label: "Major", type: "number", required: true },
        { name: "minor", label: "Minor", type: "number", required: true },
      ],
    },
    {
      title: "Alert Channels",
      fields: [
        { name: "email", label: "Email", type: "checkbox", group: "channels" },
        { name: "sms", label: "SMS", type: "checkbox", group: "channels" },
      ],
    },
    {
      title: "Alert Time Period",
      fields: [
        { name: "alertFrom", label: "From", type: "time", group: "alertTime" },
        { name: "alertTo", label: "To", type: "time", group: "alertTime" },
      ],
    },
    {
      title: "Maintenance Window",
      fields: [
        { name: "maintFrom", label: "From", type: "time", group: "maintenanceWindow" },
        { name: "maintTo", label: "To", type: "time", group: "maintenanceWindow" },
      ],
    },
  ],
};

const AlertConfiguration = () => {
  const [form, setForm] = useState({
    critical: "",
    major: "",
    minor: "",
    channels: { email: false, sms: false },
    alertTime: { from: "", to: "" },
    maintenanceWindow: { from: "", to: "" },
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "email" || name === "sms") {
      setForm((prev) => ({
        ...prev,
        channels: { ...prev.channels, [name]: checked },
      }));
    } else if (name === "alertFrom" || name === "alertTo") {
      setForm((prev) => ({
        ...prev,
        alertTime: { ...prev.alertTime, [name === "alertFrom" ? "from" : "to"]: value },
      }));
    } else if (name === "maintFrom" || name === "maintTo") {
      setForm((prev) => ({
        ...prev,
        maintenanceWindow: { ...prev.maintenanceWindow, [name === "maintFrom" ? "from" : "to"]: value },
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Alert Configuration Saved:", form);
    alert("Configuration saved! Check console for data.");
  };

  const renderField = (field) => {
    const id = `input-${field.name}`;
    const value =
      field.type === "checkbox"
        ? undefined
        : field.group === "alertTime"
        ? form.alertTime[field.name === "alertFrom" ? "from" : "to"]
        : field.group === "maintenanceWindow"
        ? form.maintenanceWindow[field.name === "maintFrom" ? "from" : "to"]
        : form[field.name];

    const checked = field.type === "checkbox" ? form.channels[field.name] : undefined;

    return (
      <div key={field.name} className="config-field">
        <label htmlFor={id} className="config-label">
          {field.label}:
        </label>
        <input
          id={id}
          className="config-input"
          type={field.type}
          name={field.name}
          value={value}
          checked={checked}
          onChange={handleChange}
          required={field.required}
        />
        {field.unit && <span className="config-unit">{field.unit}</span>}
      </div>
    );
  };

  return (
    <div className="alert-config-container">
      <h2 className="config-title">{config.title}</h2>
      <form onSubmit={handleSubmit} className="config-form">
        {config.sections.map((section) => (
          <div key={section.title} className="config-section">
            <h3 className="config-section-title">{section.title}</h3>
            <div className="config-section-fields">{section.fields.map(renderField)}</div>
          </div>
        ))}

        <div className="config-actions">
          <button type="submit" className="config-save-btn">
            Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
};

export default AlertConfiguration;

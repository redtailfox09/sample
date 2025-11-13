import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./RuleForm.css";
import { ruleConfig } from "../data/ruleconfig";
import SeveritySelector from "../components/SeveritySelector";
import ConditionsTable from "../components/ConditionsTable";
import { addRule, getRules, deleteRule } from "../data/rules";
// import RuleCatalog from "./RuleCatalog"
const RuleForm = () => {
  const navigate = useNavigate();

  const [ruleName, setRuleName] = useState("");
  const [category, setCategory] = useState("");
  const [technology, setTechnology] = useState("");
  const [market, setMarket] = useState("");
  const [vendor, setVendor] = useState("");
  const [nodeType, setNodeType] = useState("");
  const [engineeringAction, setEngineeringAction] = useState("");
  const [severity, setSeverity] = useState("High");
  const [conditions, setConditions] = useState([]);

  const [categories, setCategories] = useState([]);
  const [severities, setSeverities] = useState([]);
  const [kpis, setKpis] = useState([]);
  const [operators, setOperators] = useState([]);
  const [config, setConfig] = useState({});

  const [rulesList, setRulesList] = useState([]);

  useEffect(() => {
    const configData = ruleConfig;
    setConfig(configData);
    setCategories(configData.categories);
    setSeverities(configData.severities);
    setKpis(configData.kpiMetrics);
    setOperators(configData.operators);

    setRulesList(getRules());
  }, []);

  const addCondition = () => {
    setConditions((prev) => [
      ...prev,
      { id: crypto.randomUUID(), kpi: "", operator: ">", value: "" },
    ]);
  };

  const updateCondition = (id, field, value) => {
    setConditions((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const deleteCondition = (id) => {
    setConditions((prev) => prev.filter((c) => c.id !== id));
  };

  const handleSubmit = () => {
    if (!ruleName) return alert("Please enter Rule Name");
    if (!category || !technology) return alert("Select Category & Technology");
    if (conditions.length === 0) return alert("Add at least one condition");

    const newRule = {
      id: crypto.randomUUID(),
      ruleName,
      severity,
      category,
      technology,
      market,
      vendor,
      nodeType,
      engineeringAction,
      conditions,
      timestamp: new Date().toISOString(),
    };

    addRule(newRule);
    setRulesList(getRules());
    alert("Rule submitted successfully!");
    resetForm();
  };

  const resetForm = () => {
    setRuleName("");
    setCategory("");
    setTechnology("");
    setMarket("");
    setVendor("");
    setNodeType("");
    setEngineeringAction("");
    setSeverity("High");
    setConditions([]);
  };

  const handleDeleteRule = (id) => {
    if (window.confirm("Are you sure you want to delete this rule?")) {
      deleteRule(id);
      setRulesList(getRules());
    }
  };

  const handleEditRule = (rule) => {
    setRuleName(rule.ruleName);
    setCategory(rule.category);
    setTechnology(rule.technology);
    setMarket(rule.market);
    setVendor(rule.vendor);
    setNodeType(rule.nodeType);
    setEngineeringAction(rule.engineeringAction);
    setSeverity(rule.severity);
    setConditions(rule.conditions);
    // delete the old version before resubmitting
    deleteRule(rule.id);
  };

  if (!config || Object.keys(config).length === 0) {
    return <p>Loading configuration...</p>;
  }

  return (
    <div className="rule-form">
      <div className="form-header">
        <h2>Create Rule</h2>
        <button className="view-catalog-btn" onClick={() => navigate("/rule-catalog")}>
          View Rule Catalog
        </button>
      </div>

      <SeveritySelector
        severities={severities}
        severity={severity}
        setSeverity={setSeverity}
      />

      <label>Rule Name:</label>
      <input
        type="text"
        value={ruleName}
        onChange={(e) => setRuleName(e.target.value)}
        placeholder="Enter Rule Name"
      />

      {/* Category & Technology */}
      <div className="row">
        <div>
          <label>Category:</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Technology:</label>
          <select value={technology} onChange={(e) => setTechnology(e.target.value)}>
            <option value="">Select Technology</option>
            {config.technologies.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* Market & Vendor */}
      <div className="row">
        <div>
          <label>Market:</label>
          <select value={market} onChange={(e) => setMarket(e.target.value)}>
            <option value="">Select Market</option>
            {config.markets.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <label>Vendor:</label>
          <select value={vendor} onChange={(e) => setVendor(e.target.value)}>
            <option value="">Select Vendor</option>
            {config.vendors.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
      </div>

      {/* Node Type & Engineering Action */}
      <div className="row">
        <div>
          <label>Node Type:</label>
          <select value={nodeType} onChange={(e) => setNodeType(e.target.value)}>
            <option value="">Select Node Type</option>
            {config.nodeTypes.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <div>
          <label>Engineering Action:</label>
          <select value={engineeringAction} onChange={(e) => setEngineeringAction(e.target.value)}>
            <option value="">Select Action</option>
            {config.engineeringActions.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
      </div>

      {/* Conditions Table */}
      <ConditionsTable
        conditions={conditions}
        addCondition={addCondition}
        deleteCondition={deleteCondition}
        updateCondition={updateCondition}
        kpis={kpis}
        operators={operators}
      />

      <button className="submit-btn" onClick={handleSubmit}>Submit</button>

      {/* Display all rules */}
      {rulesList.length > 0 && (
        <div className="rules-list">
          <h3>Created Rules</h3>
          <ul>
            {rulesList.map((r) => (
              <li key={r.id}>
                <strong>{r.ruleName}</strong> - {r.severity} - {r.category} - {r.technology}
                <button onClick={() => handleEditRule(r)}>Edit</button>
                <button onClick={() => handleDeleteRule(r.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default RuleForm;

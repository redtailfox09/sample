import React from "react";

const ConditionRow = ({ cond, updateCondition, deleteCondition, kpis, operators }) => {
  return (
    <tr>
      <td>
        <select
          value={cond.kpi}
          onChange={(e) => updateCondition(cond.id, "kpi", e.target.value)}
        >
          <option value="">Select KPI</option>
          {kpis.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </td>
      <td>
        <select
          value={cond.operator}
          onChange={(e) => updateCondition(cond.id, "operator", e.target.value)}
        >
          {operators.map((op) => (
            <option key={op}>{op}</option>
          ))}
        </select>
      </td>
      <td>
        <input
          type="text"
          value={cond.value}
          onChange={(e) => updateCondition(cond.id, "value", e.target.value)}
          placeholder="Value"
        />
      </td>
      <td>
        <button onClick={() => deleteCondition(cond.id)}>Del</button>
      </td>
    </tr>
  );
};

export default ConditionRow;

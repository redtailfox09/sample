import React from "react";
import ConditionRow from "./ConditionRow";

const ConditionsTable = ({
  conditions,
  addCondition,
  deleteCondition,
  updateCondition,
  kpis,
  operators,
}) => {
  return (
    <div className="conditions">
      <label>Condition(s):</label>
      <button className="add-btn" onClick={addCondition}>
        + Add
      </button>
      <small>(Add multiple conditions with [+])</small>

      <table>
        <thead>
          <tr>
            <th>KPI Metric</th>
            <th>Operator</th>
            <th>Value</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {conditions.map((cond) => (
            <ConditionRow
              key={cond.id}
              cond={cond}
              updateCondition={updateCondition}
              deleteCondition={deleteCondition}
              kpis={kpis}
              operators={operators}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ConditionsTable;

import React from "react";

interface Condition {
  field?: string;
  operator?: string;
  value?: string;
}

const fieldOptions: Record<string, string[]> = {
  Status: ["Open", "In Progress", "Closed"],
  Priority: ["Low", "Medium", "High"],
  "Assigned To": ["User A", "User B", "User C"],
  Category: ["Bug", "Feature", "Task"]
};

const operatorOptions = ["equals", "not equals", "contains", "does not contain"];

interface ConditionRowProps {
  condition: Condition;
  onChange: (c: Condition) => void;
  onRemove: () => void;
}

export function ConditionRow({ condition, onChange, onRemove }: ConditionRowProps) {
  return (
    <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
      {/* Field Selector */}
      <select
        value={condition.field || ""}
        onChange={(e) => onChange({ ...condition, field: e.target.value, value: undefined })}
      >
        <option value="">Field</option>
        {Object.keys(fieldOptions).map((field) => (
          <option key={field} value={field}>
            {field}
          </option>
        ))}
      </select>

      <select
        value={condition.operator || ""}
        onChange={(e) => onChange({ ...condition, operator: e.target.value })}
      >
        <option value="">Operator</option>
        {operatorOptions.map((op) => (
          <option key={op} value={op}>
            {op}
          </option>
        ))}
      </select>

      {condition.field && (
        <select
          value={condition.value || ""}
          onChange={(e) => onChange({ ...condition, value: e.target.value })}
        >
          <option value="">Value</option>
          {fieldOptions[condition.field].map((val) => (
            <option key={val} value={val}>
              {val}
            </option>
          ))}
        </select>
      )}

      <button onClick={onRemove}>Remove</button>
    </div>
  );
}

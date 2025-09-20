import React from "react";
import { ConditionRow } from "./ConditionRow";

interface Condition {
  field?: string;
  operator?: string;
  value?: string;
}

export interface Group {
  logic: "AND" | "OR";
  conditions: (Condition | Group)[];
}

interface ConditionGroupProps {
  group: Group;
  onChange: (g: Group) => void;
  onRemove?: () => void;
}

export function ConditionGroup({ group, onChange, onRemove }: ConditionGroupProps) {
  const updateCondition = (index: number, newCondition: Condition | Group) => {
    const updated = [...group.conditions];
    updated[index] = newCondition;
    onChange({ ...group, conditions: updated });
  };

  const addCondition = () => {
    onChange({ ...group, conditions: [...group.conditions, {}] });
  };

  const addGroup = () => {
    onChange({
      ...group,
      conditions: [...group.conditions, { logic: "AND", conditions: [] }]
    });
  };

  const removeCondition = (index: number) => {
    const updated = group.conditions.filter((_, i) => i !== index);
    onChange({ ...group, conditions: updated });
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "12px", marginBottom: "12px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
        <select
          value={group.logic}
          onChange={(e) => onChange({ ...group, logic: e.target.value as "AND" | "OR" })}
        >
          <option value="AND">AND</option>
          <option value="OR">OR</option>
        </select>

        {onRemove && <button onClick={onRemove}>Remove Group</button>}
      </div>

      {group.conditions.map((cond, index) =>
        "logic" in cond ? (
          <ConditionGroup
            key={index}
            group={cond}
            onChange={(newGroup) => updateCondition(index, newGroup)}
            onRemove={() => removeCondition(index)}
          />
        ) : (
          <ConditionRow
            key={index}
            condition={cond}
            onChange={(newCond) => updateCondition(index, newCond)}
            onRemove={() => removeCondition(index)}
          />
        )
      )}

      <div style={{ marginTop: "8px" }}>
        <button onClick={addCondition} style={{ marginRight: "8px" }}>
          + Add Condition
        </button>
        <button onClick={addGroup}>+ Add Group</button>
      </div>
    </div>
  );
}

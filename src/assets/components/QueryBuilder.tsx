import React, { useState } from "react";
import { ConditionGroup } from "./ConditionGroup";
import type { Group } from "./ConditionGroup";

export function QueryBuilder() {
  const [rootGroup, setRootGroup] = useState<Group>({ logic: "AND", conditions: [] });
  const [output, setOutput] = useState<string>("");

  const handleSubmit = () => {
    setOutput(JSON.stringify(rootGroup, null, 2));
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto" }}>
      <h1>Query Builder</h1>
      <ConditionGroup group={rootGroup} onChange={setRootGroup} />
      <button onClick={handleSubmit}>Generate JSON</button>

      {output && (
        <pre style={{ background: "#f9f9f9", padding: "10px", marginTop: "10px" }}>
          {output}
        </pre>
      )}
    </div>
  );
}

import { useState } from "react";

export default function MachineForm({ onCreate }) {
  const [rules, setRules] = useState("");

  const handleSubmit = () => {
    const parsed = {};

    rules.split("\n").forEach(line => {
      const [left, right] = line.split("->");
      if (!left || !right) return;

      const [state, symbol] = left.split(",");
      const [write, move, next] = right.split(",");

      parsed[`${state.trim()},${symbol.trim()}`] = {
        write: Number(write),
        move: move.trim(),
        next: next.trim()
      };
    });

    onCreate({
      initialState: "q0",
      rules: parsed
    });
  };

  return (
    <div>
      <textarea
        placeholder="q0,0 -> 1,R,q1"
        value={rules}
        onChange={(e) => setRules(e.target.value)}
      />
      <button onClick={handleSubmit}>Crear máquina</button>
    </div>
  );
}
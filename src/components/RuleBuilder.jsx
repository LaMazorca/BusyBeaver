import { useState } from "react";

export default function RuleBuilder({ onCreate }) {
  const [rules, setRules] = useState([
    { state: "A", read: "0", write: "1", move: "R", next: "B" }
  ]);

  const addRule = () => {
    setRules([...rules, { state: "", read: "", write: "", move: "R", next: "" }]);
  };

  const updateRule = (index, field, value) => {
    const updated = [...rules];
    updated[index][field] = value;
    setRules(updated);
  };

  const handleSubmit = () => {
    const parsed = {};

    rules.forEach(r => {
      if (!r.state || !r.read) return;

      const key = `${r.state.trim()},${r.read.trim()}`;

      parsed[key] = {
        write: Number(r.write),
        move: r.move.trim(),
        next: r.next.trim()
      };
    });

    onCreate({
      initialState: "A",
      rules: parsed
    });
  };

  return (
    <div>
      <h2>Configura tu máquina</h2>
      <p>⚠️ El estado <strong>H</strong> detiene la máquina</p>

      {rules.map((rule, i) => (
        <div key={i}>
          <input
            maxLength={1}
            value={rule.state}
            placeholder="Estado (A)"
            onChange={e => updateRule(i, "state", e.target.value.toUpperCase())}
          />

          <input
            value={rule.read}
            placeholder="Lee (0 o 1)"
            onChange={e => updateRule(i, "read", e.target.value)}
          />

          <input
            value={rule.write}
            placeholder="Escribe"
            onChange={e => updateRule(i, "write", e.target.value)}
          />

          <select
            value={rule.move}
            onChange={e => updateRule(i, "move", e.target.value)}
          >
            <option value="R">Derecha →</option>
            <option value="L">← Izquierda</option>
          </select>

          <input
            maxLength={1}
            value={rule.next}
            placeholder="Siguiente (B o H)"
            onChange={e => updateRule(i, "next", e.target.value.toUpperCase())}
          />
        </div>
      ))}

      <button onClick={addRule}>+ Agregar regla</button>
      <button onClick={handleSubmit}>Crear máquina</button>
    </div>
  );
}
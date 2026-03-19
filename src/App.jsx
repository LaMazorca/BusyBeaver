import useTuringMachine from "./hooks/useTuringMachine";
import Tape from "./components/Tape";
import Controls from "./components/Controls";
import RuleBuilder from "./components/RuleBuilder";

function App() {
  const { machine, initMachine, step, run } = useTuringMachine();

  const ejemplo = () => {
    initMachine({
      initialState: "A",
      rules: {
        "A,0": { write: 1, move: "R", next: "B" },
        "A,1": { write: 1, move: "L", next: "C" },

        "B,0": { write: 1, move: "L", next: "A" },
        "B,1": { write: 1, move: "R", next: "B" },

        "C,0": { write: 1, move: "L", next: "B" },
        "C,1": { write: 1, move: "L", next: "H" }
      }
    });
  };

  return (
    <div>
      <h1>Máquina de Turing</h1>

      <button onClick={ejemplo}>
        🚀 Cargar ejemplo
      </button>

      <RuleBuilder onCreate={initMachine} />

      {machine && (
        <>
          <Tape tape={machine.tape} head={machine.head} />

          <p>🧠 Estado: <strong>{machine.state}</strong></p>
          <p>🔍 Leyendo: <strong>{machine.tape[machine.head] ?? 0}</strong></p>
          <p>⚙️ Pasos: <strong>{machine.steps}</strong></p>

          {machine.halted && (
            <h2 style={{ color: "red" }}>
              🛑 Máquina detenida
            </h2>
          )}

          <Controls step={step} run={run} />

          {/* DEBUG */}
          {/* <pre>{JSON.stringify(machine, null, 2)}</pre> */}
        </>
      )}
    </div>
  );
}

export default App;
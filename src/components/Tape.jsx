export default function Tape({ tape, head }) {
  const cells = [];

  for (let i = -10; i <= 10; i++) {
    const value = tape[i] ?? 0;

    cells.push(
      <div key={i} style={{
        width: "40px",
        height: "40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid black"
      }}>
        {value}
      </div>
    );
  }

  return (
    <div>
      <p>📍 Posición del cabezal: {head}</p>

      <div style={{
        display: "flex",
        justifyContent: "center",
        position: "relative"
      }}>
        {cells}

        <div style={{
          position: "absolute",
          top: "-10px",
          left: `calc(50% + ${head * 40}px)`
        }}>
          ⬇️
        </div>
      </div>
    </div>
  );
}
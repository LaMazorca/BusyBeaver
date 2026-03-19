export default function Controls({ step, run }) {
  return (
    <div>
      <button onClick={step}>▶️ Paso</button>
      <button onClick={run}>⚡ Ejecutar</button>
    </div>
  );
}
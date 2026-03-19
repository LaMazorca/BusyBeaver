export function createMachine(config) {
  return {
    tape: { 0: 0 },
    head: 0,
    state: config.initialState,
    rules: config.rules,
    steps: 0,
    halted: false
  };
}

export function stepMachine(machine) {
  if (!machine || machine.halted) return machine;

  if (machine.state === "H") {
    return { ...machine, halted: true };
  }

  const symbol = machine.tape[machine.head] ?? 0;
  const key = `${machine.state},${symbol}`;
  const rule = machine.rules[key];

  if (!rule) {
    return { ...machine, halted: true };
  }

  const newTape = { ...machine.tape };
  newTape[machine.head] = rule.write;

  const newHead = machine.head + (rule.move === "R" ? 1 : -1);

  return {
    ...machine,
    tape: newTape,
    head: newHead,
    state: rule.next,
    steps: machine.steps + 1
  };
}
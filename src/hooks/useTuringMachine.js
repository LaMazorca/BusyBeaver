import { useState } from "react";
import { createMachine, stepMachine } from "../utils/turingMachine";

export default function useTuringMachine() {
  const [machine, setMachine] = useState(null);

  const initMachine = (config) => {
    setMachine(createMachine(config));
  };

  const step = () => {
    setMachine(prev => stepMachine(prev));
  };

  const run = () => {
    const interval = setInterval(() => {
      setMachine(prev => {
        const next = stepMachine(prev);

        if (!next || next.halted) {
          clearInterval(interval);
        }

        return next;
      });
    }, 500);
  };

  return { machine, initMachine, step, run };
}
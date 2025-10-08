import React, { useState } from "react";
import { useTasks } from "../contexts/TaskContext";

//Na modificação a interface props não é mais necessária, pois não está sendo util neste código.

export default function TaskForm() {
  const [value, setValue] = useState("");
  const { addTask } = useTasks();
  

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;

    addTask(text);
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="todo-input">
      <input
        type="text"
        placeholder="Digite uma nova tarefa..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
  );
  
}

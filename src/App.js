import React, { useState } from "react";
import "./styles.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;

    const parts = input.trim().split(" ");
    const last = parts[parts.length - 1];
    let count = parseInt(last);
    let text = input;

    if (!isNaN(count)) {
      text = parts.slice(0, -1).join(" ");
    } else {
      count = 1;
    }

    const newTasks = Array(count).fill().map(() => ({
      text,
      updates: 0,
    }));

    setTasks([...tasks, ...newTasks]);
    setInput("");
  };

  const updateTask = (index) => {
    const newText = prompt("Update task:", tasks[index].text);
    if (newText && newText.trim()) {
      const updated = [...tasks];
      updated[index].text = newText;
      updated[index].updates += 1;
      setTasks(updated);
    }
  };

  const deleteTask = (index) => {
    const updated = [...tasks];
    updated.splice(index, 1);
    setTasks(updated);
  };

  return (
    <div className="container">
      <h1>What's the Plan for Today?</h1>
      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a todo"
        />
        <button onClick={addTask}>Add Todo</button>
      </div>
      <div className="task-list">
        {tasks.map((task, i) => (
          <div key={i} className={`task-box ${i % 2 === 0 ? "blue" : "orange"}`}>
            <span>{task.text} (Updated {task.updates} times)</span>
            <div className="actions">
              <button onClick={() => updateTask(i)}>✏️</button>
              <button onClick={() => deleteTask(i)}>❌</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

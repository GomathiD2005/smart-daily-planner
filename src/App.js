import React, { useState, useEffect } from "react";
import "./App.css";
function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (storedTasks) {
      setTasks(storedTasks);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const toggleTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    const filteredTasks = tasks.filter((_, i) => i !== index);
    setTasks(filteredTasks);
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length === 0
    ? 0
    : Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="container">
      <h1>Smart Daily Planner</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTask} style={{ marginLeft: "10px" }}>
        Add
      </button>

      <h3 style={{ marginTop: "20px" }}>
        Progress: {progress} %
      </h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((t, index) => (
          <li key={index}>
            <div className="task-left">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleTask(index)}
              />

              <span
                className="task-text"
                style={{
                  textDecoration: t.completed ? "line-through" : "none"
                }}
              >
                {t.text}
              </span>
            </div>

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>
          </li>


        ))}
      </ul>

    </div>
  );
}

export default App;
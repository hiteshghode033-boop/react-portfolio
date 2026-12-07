
import { useState } from "react";

function TaskList() {

  const [tasks, setTasks] = useState([
    { name: "Task 1", status: "done" },
    { name: "Task 2", status: "not done" },
    { name: "Task 3", status: "done" }
  ]);

  // Toggle task status
  const toggleStatus = (index) => {
    const updatedTasks = tasks.map((task, i) => {
      if (i === index) {
        return {
          ...task,
          status: task.status === "done" ? "not done" : "done"
        };
      }
      return task;
    });

    setTasks(updatedTasks);
  };

  return (
    <div className="container mt-4">
      <h2>Employee Task Management</h2>

      {tasks.map((task, index) => (
        <div className="card p-3 mb-3" key={index}>
          <h5>{task.name}</h5>

          <p>
            Status: <strong>{task.status}</strong>
          </p>

          <button
            className="btn btn-primary"
            onClick={() => toggleStatus(index)}
          >
            Toggle Status
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;

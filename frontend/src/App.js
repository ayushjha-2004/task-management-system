import { io } from "socket.io-client";
import "./App.css";

import { useEffect, useState } from "react";
import axios from "axios";
const socket = io("http://localhost:5000");

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
const [filter, setFilter] = useState("all");
useEffect(() => {
  fetchTasks(filter);
}, [filter]);

  useEffect(() => {
    fetchTasks();
  }, []);
useEffect(() => {
  socket.on("taskCreated", (task) => {
    setTasks((prev) => [...prev, task]);
  });

  socket.on("taskUpdated", (updatedTask) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
  });

  socket.on("taskDeleted", (id) => {
  const deletedId = Number(id);
  setTasks((prev) => prev.filter((task) => task.id !== deletedId));
});


  return () => {
    socket.off("taskCreated");
    socket.off("taskUpdated");
    socket.off("taskDeleted");
  };
}, []);

 const fetchTasks = (status = "all") => {
  let url = "http://localhost:5000/api/tasks";

  if (status !== "all") {
    url += `?status=${status}`;
  }

  axios
    .get(url)
    .then((res) => setTasks(res.data))
    .catch((err) => console.error(err));
};


  const addTask = () => {
    if (!title) return;

    axios
      .post("http://localhost:5000/api/tasks", {
        title,
        description,
      })
      .then((res) => {
        
        setTitle("");
        setDescription("");
      })
      .catch((err) => console.error(err));
  };
const updateStatus = (id, status) => {
  axios
    .patch(`http://localhost:5000/api/tasks/${id}`, { status })
    .catch((err) => console.error(err));
};
const deleteTask = (id) => {
  axios
    .delete(`http://localhost:5000/api/tasks/${id}`)
    .catch((err) => console.error(err));
};


  return (
  <div className="container">

      <h1>Task Manager</h1>

      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />

      <input
        placeholder="Task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br />

      <button className="add-btn" onClick={addTask}>
  Add Task
</button>

<select
  value={filter}
  onChange={(e) => setFilter(e.target.value)}
  style={{ width: "100%", marginBottom: "15px", padding: "8px" }}
>
  <option value="all">All Tasks</option>
  <option value="pending">Pending</option>
  <option value="in-progress">In Progress</option>
  <option value="completed">Completed</option>
</select>

      <ul style={{ listStyle: "none", padding: 0 }}>

        {tasks.map((task) => (
        <li key={task.id} className="task">
  <span className={`task-title status-${task.status}`}>
    {task.title} ({task.status})
  </span>

  <div>
    {task.status === "pending" && (
      <button
        className="start-btn"
        onClick={() => updateStatus(task.id, "in-progress")}
      >
        Start
      </button>
    )}

    {task.status === "in-progress" && (
      <button
        className="complete-btn"
        onClick={() => updateStatus(task.id, "completed")}
      >
        Complete
      </button>
    )}

    <button
      className="delete-btn"
      onClick={() => deleteTask(task.id)}
    >
      Delete
    </button>
  </div>
</li>


        ))}
      </ul>
    </div>
  );
}

export default App;

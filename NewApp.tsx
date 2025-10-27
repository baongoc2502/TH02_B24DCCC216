import React, { useState } from "react";

interface Task {
  id: number;
  name: string;
  done: boolean;
}

const NewApp = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  // 👉 Hàm thêm công việc mới
  const addTask = () => {
    if (newTask.trim() === "") return;

    const task: Task = {
      id: Date.now(),
      name: newTask,
      done: false,
    };

    setTasks([...tasks, task]);
    setNewTask("");
  };

  // 👉 Hàm xóa công việc
  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // 👉 Hàm đổi trạng thái hoàn thành
  const toggleDone = (id: number) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📝 Quản lý công việc</h2>

      {/* Ô nhập */}
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Nhập công việc mới..."
        style={{ padding: 5, marginRight: 10 }}
      />
      <button onClick={addTask}>Thêm</button>

      {/* Danh sách công việc */}
      <ul>
        {tasks.map((t) => (
          <li key={t.id} style={{ marginTop: 8 }}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleDone(t.id)}
            />
            <span
              style={{
                textDecoration: t.done ? "line-through" : "none",
                marginLeft: 8,
              }}
            >
              {t.name}
            </span>
            <button
              onClick={() => deleteTask(t.id)}
              style={{ marginLeft: 10 }}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NewApp;

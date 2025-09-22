import React, { useState } from "react";

export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, input]);
    setInput("");
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h2 className="text-xl font-bold">Bài 1: To-do List</h2>
      <div className="flex gap-2">
        <input
          className="border rounded px-2 py-1"
          type="text"
          placeholder="Nhập công việc"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
          onClick={addTask}
        >
          Thêm
        </button>
      </div>

      <ul className="list-disc">
        {tasks.map((task, i) => (
          <li key={i} className="flex items-center gap-2">
            {task}
            <button
              className="text-red-500 hover:underline"
              onClick={() => removeTask(i)}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

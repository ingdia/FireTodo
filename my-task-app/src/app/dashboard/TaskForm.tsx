"use client";
import React, { useState } from "react";
import { Task } from "../types/taskTypes";

function TaskForm({tasks,setTasks,}: {tasks: Task[];setTasks: React.Dispatch<React.SetStateAction<Task[]>>;})
 {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    frequency: "once",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const newTask = await res.json();

      
      setTasks([...tasks, newTask]);

      // Clear form
      setFormData({
        title: "",
        description: "",
        priority: "medium",
        frequency: "once",
      });
    } catch (error) {
      console.error("Error adding task:", error);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/10 p-6 rounded-lg mb-8 flex flex-col gap-3"
    >
      <input
        type="text"
        placeholder="Enter task title"
        className="p-2 rounded text-black"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Enter task description"
        className="p-2 rounded text-black"
        value={formData.description}
        onChange={(e) =>
          setFormData({ ...formData, description: e.target.value })
        }
      />
      <select
        className="p-2 rounded text-black"
        value={formData.priority}
        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <select
        className="p-2 rounded text-black"
        value={formData.frequency}
        onChange={(e) =>
          setFormData({ ...formData, frequency: e.target.value })
        }
      >
        <option value="once">Once</option>
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
      </select>
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white"
      >
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;

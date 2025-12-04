"use client";
import React, { useState } from "react";
import { Task } from "../types/taskTypes";
import { useAuth } from "../contexts/AuthContext";

function TaskForm({tasks,setTasks,}: {tasks: Task[];setTasks: React.Dispatch<React.SetStateAction<Task[]>>;})
 {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium" as "Low" | "Medium" | "High",
    frequency: "once",
  });

  

 async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();

  try {
    if (!user?.email) {
      alert("You must be logged in to add a task!");
      return;
    }

    const taskData = {
      ...formData,
      userEmail: user.email,
    };

    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(taskData),
    });

    if (!res.ok) throw new Error("Failed to add task");
    const newTask = await res.json();

    setTasks([...tasks, newTask]);

    setFormData({
      title: "",
      description: "",
      priority: "Medium",
      frequency: "once",
    });
  } catch (error) {
    console.error("Error adding task:", error);
  }
}
  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 sm:p-6 rounded-2xl lg:rounded-4xl mb-4 lg:mb-8 w-full lg:w-1/2 border bg-gray-200 mt-4 lg:mt-10"
    >
      <div className="flex flex-col gap-3 sm:gap-4">
        <input
          type="text"
          placeholder="Enter task title"
          className="p-3 rounded-2xl border text-black w-full focus:outline-none focus:ring-2 focus:ring-pink-500"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Enter task description"
          className="p-3 rounded-2xl border text-black w-full focus:outline-none focus:ring-2 focus:ring-pink-500"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
      </div>
      <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row gap-2 sm:gap-3">
        <select
          className="p-3 rounded-2xl bg-white text-black flex-1 focus:outline-none focus:ring-2 focus:ring-pink-500"
          value={formData.priority}
          onChange={(e) => setFormData({ ...formData, priority: e.target.value as "Low" | "Medium" | "High" })}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <select
          className="p-3 rounded-2xl bg-white text-black flex-1 focus:outline-none focus:ring-2 focus:ring-pink-500"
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
          className="bg-pink-800 hover:bg-pink-900 px-6 py-3 rounded-2xl text-white font-medium transition-colors w-full sm:w-auto"
        >
          Add Task
        </button>
      </div>
    </form>
  );
}

export default TaskForm;

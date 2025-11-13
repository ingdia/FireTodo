"use client";
import React, { useState } from "react";
import { Task } from "../types/taskTypes";
import { auth } from "../lib/firebaseConfig";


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
    const user = auth.currentUser;
    if (!user) {
      alert("You must be logged in to add a task!");
      return;
    }
    const token = await user.getIdToken();

    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`, 
      },
      body: JSON.stringify(formData),
    });

    if (!res.ok) throw new Error("Failed to add task");
    const newTask = await res.json();

    setTasks([...tasks, newTask]);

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
      className="p-6 rounded-4xl mb-8 w-1/2 border bg-gray-200 mt-10 "
    >
    <div className="flex flex-col gap-4 px-4 ">
        <input
        type="text"
        placeholder="Enter task title"
        className="p-2 rounded-2xl border text-black"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Enter task description"
        className="p-2 rounded-2xl border text-black"
        value={formData.description}
        onChange={(e) =>
          setFormData({ ...formData, description: e.target.value })
        }
      />
    </div>
   <div className="mt-5 flex flex-row space-x-2 justify-end px-4">
       <select
        className="p-2 rounded-2xl bg-white text-black"
        value={formData.priority}
        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <select
        className="p-2 rounded-2xl bg-white text-black"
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
        className="bg-pink-800 hover:bg-pink-900 px-4 py-2 rounded text-white"
      >
        Add Task
      </button>
   </div>
    </form>
  );
}

export default TaskForm;

"use client";
import React, { useState, useEffect } from "react";
import TaskList from "./TaskList";
import TaskForm from "./TaskForm";
import { Task } from "../types/taskTypes";
import EditTaskModel from "../components/EditTaskModel";
import Navbar from "../components/Navbar";

function Page() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);


  // Load tasks initially
  useEffect(() => {
    async function fetchTasks() {
      try {
        const res = await fetch("/api/tasks");
        const data: Task[] = await res.json();
        setTasks(data);
      } catch (err) {
        console.error("Error fetching tasks:", err);
      }
    }

    fetchTasks();
  }, []);

  

  async function handleDelete(taskId:string){
    try{
       await fetch(`/api/tasks/${taskId}`, 
       {
        method: "DELETE",
       })
       setTasks(tasks.filter((t)=>t.id !== taskId))
    }
    catch(error){
      console.log(error)
    }
  }

  async function handleEditSave(updatedTask:Task){
    const myTaskList = tasks.map((t)=> t.id=== updatedTask.id ? updatedTask: t)
    setTasks(myTaskList)
  }
  return (
    <div className="p-20 bg-gray-400/90 text-gray-300 font-serif min-h-screen">
      <Navbar/>
      <h1 className="text-3xl font-bold mb-6">Task Board</h1>
      <TaskForm tasks={tasks} setTasks={setTasks} />
      <TaskList tasks={tasks}  onDelete={handleDelete} onEdit={setEditingTask} />
      {
        editingTask && (
          <EditTaskModel 
          task={editingTask}
          onClose={()=>setEditingTask(null)}
          onSave={handleEditSave}
          />
        )
      }
    </div>
  );
}

export default Page;

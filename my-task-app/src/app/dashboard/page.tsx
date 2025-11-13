"use client";
import React, { useState, useEffect } from "react";
import TaskList from "./TaskList";
import TaskForm from "./TaskForm";
import { Task } from "../types/taskTypes";
import EditTaskModel from "./components/EditTaskModel";
import Navbar from "./components/Navbar";
import Hero from "./components/Hello";
import Footer from "./components/Footer";
import { auth } from "../lib/firebaseConfig";

function Page() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);


  // Load tasks initially
 useEffect(() => {
  async function fetchTasks() {
    try {
      const user = auth.currentUser;
      if (!user) {
        console.log("No user logged in — skipping fetch");
        return;
      }

      const token = await user.getIdToken();

      const res = await fetch("/api/tasks", {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to fetch tasks");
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
    <div className=" bg-gray-100 text-gray-500 font-serif min-h-screen">
      <Navbar/>
      {/* <h1 className="text-3xl font-bold mb-6">Task Board</h1> */}
    <div className=" m-14 px-10 py-2 rounded-[50px] flex flex-row justify-between  bg-pink-900/80 text-white">
      <Hero/>
      <TaskForm tasks={tasks} setTasks={setTasks} />
    </div>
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
      <Footer/>
    </div>
  );
}

export default Page;

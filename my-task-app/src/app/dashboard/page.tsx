"use client";
import React, { useState, useEffect } from "react";
import TaskList from "./TaskList";
import TaskForm from "./TaskForm";
import { Task } from "../types/taskTypes";
import EditTaskModel from "./components/EditTaskModel";
import Navbar from "./components/Navbar";
import Hero from "./components/Hello";
import Footer from "./components/Footer";
import { useAuth } from "../contexts/AuthContext";
import { useRouter } from "next/navigation";

function Page() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Load tasks when user is authenticated
  useEffect(() => {
    async function fetchTasks() {
      if (!user?.email) return;
      
      try {
        const res = await fetch(`/api/tasks?userEmail=${encodeURIComponent(user.email)}`);

        if (!res.ok) throw new Error("Failed to fetch tasks");
        const data: Task[] = await res.json();
        setTasks(data);
      } catch (err) {
        console.error("Error fetching tasks:", err);
      }
    }

    fetchTasks();
  }, [user]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  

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

  async function handleToggleComplete(taskId: string) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const updatedTask = { ...task, completed: !task.completed };
    
    // Update UI immediately for instant feedback
    setTasks(tasks.map(t => t.id === taskId ? updatedTask : t));

    // Sync with database in background
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedTask),
      });

      if (!res.ok) {
        // Revert UI change if database update fails
        setTasks(tasks.map(t => t.id === taskId ? task : t));
        throw new Error("Failed to update task");
      }
    } catch (error) {
      console.error("Error toggling task completion:", error);
    }
  }

  return (
    <div className=" bg-gray-100 text-gray-500 font-serif min-h-screen">
      <Navbar/>
      <div className="h-8"></div>
      {/* <h1 className="text-3xl font-bold mb-6">Task Board</h1> */}
    <div className="mx-4 sm:mx-8 lg:mx-14 px-4 sm:px-6 lg:px-10 py-4 lg:py-2 rounded-3xl lg:rounded-[50px] flex flex-col lg:flex-row justify-between gap-6 lg:gap-0 bg-pink-900/80 text-white">
      <Hero userEmail={user.email || ""} />
      <TaskForm tasks={tasks} setTasks={setTasks} />
    </div>
      <TaskList tasks={tasks} onDelete={handleDelete} onEdit={setEditingTask} onToggleComplete={handleToggleComplete} />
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

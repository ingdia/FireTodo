"use client"
import React from 'react'
import TaskCard from './TaskCard'
import { useState, useEffect } from 'react';
import { Task } from '../types/taskTypes';

function TaskList() {
    const [tasks, setTasks]= useState<Task[]>([]);

    useEffect(() =>{
        // fetch task from firebase
async function fetchTasks(){
        try{
                const taskFromDB = await fetch("/api/tasks")
                const response: Task[] = await taskFromDB.json();
                console.log("Fetched tasks from API:", response);

                setTasks(response);
            }
        catch (error){
            console.log("Error fetching tasks:", error);    
     }
    }
    fetchTasks();
    }
    
    ,[]);
    
  
  return (
    <div>
        <h1 className='text-3xl font-bold mb-4'>Task List</h1>
        {
            tasks.map((task) =>(
                <TaskCard key={task.id} task={task} />
            ))
        }
      
    </div>
  )
}

export default TaskList

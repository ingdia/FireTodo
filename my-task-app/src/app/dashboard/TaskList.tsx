"use client";
import React from "react";
import TaskCard from "./TaskCard";
import { Task } from "../types/taskTypes";

function TaskList({ tasks }: { tasks: Task[] }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Task List</h2>
      <div className="grid grid-cols-4 gap-4">
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        ) : (
          <p>No tasks yet — add one above!</p>
        )}
      </div>
    </div>
  );
}

export default TaskList;

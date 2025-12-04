"use client";
import React from "react";
import TaskCard from "./TaskCard";
import { Task } from "../types/taskTypes";

type TaskListProps = {
  tasks: Task[];
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onToggleComplete: (id: string) => void;
};

function TaskList({ tasks, onDelete, onEdit, onToggleComplete }: TaskListProps) {
  return (
    <div className="px-4 sm:px-8 lg:px-20 min-h-screen">
      <h2 className="text-2xl pt-6 font-bold mb-6 text-center sm:text-left">Task Board</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskCard key={task.id} task={task} onDelete={onDelete} onEdit={onEdit} onToggleComplete={onToggleComplete} />)
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">No tasks yet — add one above!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskList;

"use client";
import React from "react";
import TaskCard from "./TaskCard";
import { Task } from "../types/taskTypes";

type TaskListProps = {
  tasks: Task[];
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
};

function TaskList({ tasks, onDelete,onEdit }: TaskListProps) {
  return (
    <div className="px-20 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Task Board</h2>
      <div className="grid grid-cols-4 gap-4">
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskCard key={task.id} task={task} onDelete={onDelete} onEdit={onEdit} />)
        ) : (
          <p>No tasks yet — add one above!</p>
        )}
      </div>
    </div>
  );
}

export default TaskList;

"use client";
import React from "react";
import TaskCard from "./TaskCard";
import { Task } from "../types/taskTypes";

type TaskListProps = {
  tasks: Task[];
  onDelete: (id: string) => void;
};

function TaskList({ tasks, onDelete }: TaskListProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Task List</h2>
      <div className="grid grid-cols-4 gap-4">
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskCard key={task.id} task={task} onDelete={onDelete} />)
        ) : (
          <p>No tasks yet — add one above!</p>
        )}
      </div>
    </div>
  );
}

export default TaskList;

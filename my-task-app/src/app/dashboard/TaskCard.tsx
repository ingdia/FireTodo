import React from 'react'
import { Task } from '../types/taskTypes'

type taskPropType = {
  task: Task;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onToggleComplete: (id: string) => void;
};
function TaskCard({task, onDelete, onEdit, onToggleComplete }:taskPropType) {
  return (
    <div className={`w-full max-w-sm mx-auto rounded-2xl p-4 shadow-md flex flex-col gap-3 transition-all duration-200 ${
      task.completed ? 'bg-gray-200 text-gray-500' : 'bg-white/90 text-gray-700'
    }`}>
        <div className='flex flex-wrap gap-2 items-center'>
          <span className='bg-amber-300 px-3 py-1 rounded-full text-xs font-medium'>{task.priority}</span>
          <span className='bg-gray-300 px-3 py-1 rounded-full text-xs font-medium'>{task.frequency}</span>
          {task.completed && <span className='bg-green-300 px-3 py-1 rounded-full text-xs font-medium'>Completed</span>}
        </div>
        <div className='flex items-start space-x-3 mb-2'>
          <input 
            type="checkbox" 
            checked={task.completed || false}
            onChange={() => onToggleComplete(task.id)}
            className='mt-1 w-4 h-4 accent-pink-600'
          />
          <h1 className={`text-lg sm:text-xl font-bold flex-1 break-words ${
            task.completed ? 'line-through text-gray-500' : ''
          }`}>{task.title}</h1>
        </div>
        <div className='flex-1'>
            <p className="text-sm font-semibold text-gray-600 mb-1">Description</p>
            <p className={`text-sm break-words ${
              task.completed ? 'text-gray-400' : 'text-gray-600'
            }`}>{task.description || "No description"}</p>
        </div>

        <div className='flex flex-col sm:flex-row gap-2 sm:gap-2 sm:justify-end mt-4'>
            <button 
              className='border border-green-600 text-green-600 hover:bg-green-50 px-3 py-2 rounded-lg text-sm font-medium transition-colors' 
              onClick={()=> onEdit(task)}
            >
              Edit
            </button>
            <button 
              className='border border-red-600 text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg text-sm font-medium transition-colors' 
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
        </div>
    </div>
  )
}

export default TaskCard
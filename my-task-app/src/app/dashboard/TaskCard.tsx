import React from 'react'
import { Task } from '../types/taskTypes'

type taskPropType = {
  task: Task;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
};
function TaskCard({task, onDelete,onEdit }:taskPropType) {
  return (
    <div className='bg-white/90 w-70 text-gray-700 rounded-2xl p-4 px-4 shadow-md flex flex-col gap-2'>
        <div className='flex justify-start space-x-2'>
        <p className='bg-amber-300  px-4 rounded-full'>{task.priority}</p>
        <p className='bg-gray-300  px-4 rounded-full'>{task.frequency}</p>
          </div>
       <div className='flex items-center space-x-4 mb-2 p-2'>
        <input type= "checkbox" checked={task.completed}/>
        <h1 className='text-2xl font-bold'>{task.title}</h1>
       </div>
        <div className='px-4'>
            <p  className="text-sm font-semibold text-gray-600">Task Description </p>
            <p>{task.description || "No description"}</p>
        </div>

        <div className='flex flex-row space-x-2 justify-end mt-4 text-white'>
            <button className='border border-green-700 text-green-700  px-4 py-1 rounded' onClick={()=> onEdit(task)}>Edit</button>
            <button className='border border-red-700 text-red-700 px-4 py-1 rounded' onClick={() => onDelete(task.id)}>Delete</button>
        </div>
    </div>
  )
}

export default TaskCard
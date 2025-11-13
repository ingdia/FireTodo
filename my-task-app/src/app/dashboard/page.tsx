import React from 'react'
import TaskList from './TaskList'
import TaskForm from './TaskForm'

function page() {
  return (
    <div className=' p-20 bg-gray-400/90 text-gray-300 space-x-2 font-serif min-h-screen'>page
        <TaskList/>
        <TaskForm/>
    </div>
  )
}

export default page
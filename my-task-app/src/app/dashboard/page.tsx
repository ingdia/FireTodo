import React from 'react'
import TaskList from './TaskList'

function page() {
  return (
    <div className=' p-20 bg-gray-400/90 text-gray-300 space-x-2 font-serif min-h-screen'>page
        <TaskList/>
    </div>
  )
}

export default page
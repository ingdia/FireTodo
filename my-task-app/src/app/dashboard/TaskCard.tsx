import React from 'react'

function TaskCard() {
  return (
    <div className='bg-gray-200 w-70 text-gray-700 rounded-2xl p-4 px-4 shadow-md flex flex-col gap-2'>
        <div className='flex justify-between'>
        <p className='bg-amber-300  px-4 rounded-full'>low</p>
        <p className='bg-gray-300  px-4 rounded-full'>Daily</p>
          </div>
       <div className='flex items-center space-x-4 mb-2 p-2'>
        <input type= "checkbox"/>
        <h1 className='text-2xl font-bold'>Task Title</h1>
       </div>
        <div className='px-4'>
            <p  className="text-sm font-semibold text-gray-600">Task Description </p>
            <p>this my task working on some </p>
        </div>

        <div className='flex flex-row justify-between mt-4 text-white'>
            <button className='bg-green-800 px-4 py-1 rounded'>Edit</button>
            <button className='bg-red-800 px-4 py-1 rounded'>Delete</button>
        </div>
    </div>
  )
}

export default TaskCard
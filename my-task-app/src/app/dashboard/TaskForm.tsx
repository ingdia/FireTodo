import React from 'react'
import {useState} from "react"
function TaskForm() {
  const [task, setTask] = useState();
  function handleSubmit (){
    e.default()
  }
  return (
    <div>
        <form>
            <input type="text" placeholder='please enter the task title'/>
            <input type="text" placeholder= "please enter the task decsription"/>
            <select>
              <option>low</option>
              <option>high</option>
              <option>Medium</option>
            </select>
            <select>
              <option>once</option>
              <option>daily</option>
              <option>weekly</option>
              <option>Monthly</option>
            </select>
            <button>Add task</button>
        </form>
    </div>
  )
}

export default TaskForm

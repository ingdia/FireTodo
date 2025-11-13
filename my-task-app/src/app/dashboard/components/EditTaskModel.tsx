import React from 'react'
import {Task} from "../../types/taskTypes"
import { useState } from 'react'

type taskPropType ={
    task:Task;
    onClose: () =>void
    onSave: (UploadTask: Task) => void
}


function EditTaskModel({task, onClose, onSave}: taskPropType) {
  const [Data, setData] = useState<Task>(task);

  async function handleSubmit(e:React.FormEvent){
    e.preventDefault();
    try{
      const res = await fetch(`/api/tasks/${task.id}`,{
          method:"PUT",
          headers: {"Content-Type": "application/json"},
          body:JSON.stringify(Data),
      });
      const  myTaskList: Task = await res.json();
      onSave(myTaskList);
      onClose();
    }
    catch(error){
      console.error("failed to updated the task", error)
    }
  }
    return (
<div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-300 text-black p-6 rounded flex flex-col gap-2 w-80"
      >
        <input
          value={Data.title}
          onChange={(e) =>
            setData({ ...Data, title: e.target.value })
          }
          className="border p-2 rounded"
          placeholder="Title"
        />
        <textarea
          value={Data.description}
          onChange={(e) =>
            setData({ ...Data, description: e.target.value })
          }
          className="border p-2 rounded"
          placeholder="Description"
        />
        <div className="flex gap-2">
          <button type="submit" className="bg-pink-900 text-white px-4 py-1 rounded">
            Save
          </button>
          <button type="button" onClick={onClose} className="px-4 py-1 border rounded">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditTaskModel

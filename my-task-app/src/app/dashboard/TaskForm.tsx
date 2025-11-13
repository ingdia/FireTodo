'use client';
import React, { useState } from 'react';

function TaskForm() {
  const [task, setTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    frequency: 'once',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  
  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setTask((prev) => ({
      ...prev,
      [name]: value, // update only the changed field
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task),
      });

      if (!res.ok) throw new Error('Failed to create task');

      const data = await res.json();
      console.log(' Task created:', data);
      setMessage(' Task added successfully!');

      // reset form
      setTask({
        title: '',
        description: '',
        priority: 'medium',
        frequency: 'once',
      });
    } catch (err) {
      console.error(err);
      setMessage('Failed to create task.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-6 p-4 border rounded-xl shadow">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="title"
          placeholder="Task title"
          value={task.title}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="description"
          placeholder="Task description"
          value={task.description}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <select
          name="priority"
          value={task.priority}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <select
          name="frequency"
          value={task.frequency}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="once">Once</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 text-white p-2 rounded"
        >
          {loading ? 'Adding...' : 'Add Task'}
        </button>
      </form>

      {message && <p className="mt-3 text-center">{message}</p>}
    </div>
  );
}

export default TaskForm;

import React, { useState } from 'react';
import { useAddTodoMutation } from '../Redux/Feature/todoSlice';

function Modal({ isOpen, onClose }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [addTodo] = useAddTodoMutation();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description) return;
    await addTodo({ title, description,priority,dueDate });
    setTitle('');
    setDescription('');
    setPriority('');
    setDueDate("");
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-200 bg-opacity-40 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-80 relative">
        <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 font-bold" onClick={onClose}>&times;</button>
        <h2 className="text-xl font-bold mb-4">Add New Task</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="border rounded px-3 py-2"
            required
          />
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="border rounded px-3 py-2"
            required
          />
          <input
            type="text"
            placeholder="Priority"
            value={priority}
            onChange={e => setPriority(e.target.value)}
            className="border rounded px-3 py-2"
            required
          />
          <input
            type="date"
            placeholder="Due Data"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            className="border rounded px-3 py-2"
            required
          />
          <button type="submit" className="bg-blue-600 text-white rounded px-4 py-2 mt-2 hover:bg-blue-700">Add Task</button>
        </form>
      </div>
    </div>
  );
}

export default Modal;

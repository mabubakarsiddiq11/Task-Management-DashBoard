import React, { useState } from 'react';
import { useGetTodosQuery } from "../Redux/Feature/todoSlice";
import Modal from './Modal';




function RightSideBar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

    const { data: todos } = useGetTodosQuery();
  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Analytics Dashboard</h2>
      <div className="bg-white rounded-2xl shadow p-6 w-full max-w-xs">
        <div className="mb-4">
          <p className="text-2xl font-bold text-blue-600">{todos?.length}</p>
          <p className="block text-xs font-medium text-gray-500 mt-1">TOTAL TASKS</p>
        </div>
        <div className="bg-indigo-50 rounded-xl flex items-center justify-center h-24 text-gray-400 text-sm font-medium">
          Weekly Progress Chart
        </div>
      </div>
     
         <div className="">
        <div className="absolute bottom-5 right-5">
        <button
          className="flex items-center justify-center p-2 w-13 h-13 rounded-full font-bold bg-blue-600 text-white text-2xl shadow hover:bg-blue-700 focus:outline-none"
          onClick={() => setIsModalOpen(true)}
          aria-label="Add Task"
        >
          +
        </button>
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

    </div>
  );
}

export default RightSideBar;

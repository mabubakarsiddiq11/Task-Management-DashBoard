import React, { useState } from 'react';
import { useSelector } from 'react-redux';

function RightSideBar({ isLeftOpen, onRightOpen, onOpenModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const todos = useSelector((state) => state.todo.todos);

  // Calculate productivity rate based on completed tasks
  const calculateRate = todos ? (todos.filter(todo => todo.completed).length / todos.length) * 100 : 0;
  const completionRate = Number.isFinite(calculateRate) ? Math.round(calculateRate) : 0;
  
  // Calculate additional statistics
  const totalTasks = todos ? todos.length : 0;
  const completedTasks = todos ? todos.filter(todo => todo.completed).length : 0;
  const pendingTasks = totalTasks - completedTasks;

  const handleDrawerToggle = () => {
    const newState = !mobileOpen;
    setMobileOpen(newState);
    if (onRightOpen) {
      onRightOpen(newState);
    }
  };

  const sidebarContent = (
    <div className="p-6 ">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Analytics Dashboard</h2>

      <div className='flex flex-col mt-7 md:mt-0 gap-5'>
        <div className='border-1 border-gray-400 mt-8 bg-white h-auto w-full rounded-lg px-5 py-2 flex flex-col gap-2'>
          <p className='text-purple-500 text-2xl font-bold'>{totalTasks}</p>
          <p className='text-gray-500 uppercase text-[14px]'>TOTAL TASKS</p>
          <div className='bg-[#f0eef9] rounded-lg w-full py-10 flex items-center justify-center'>
            <p className='text-xs '>Weekly Progress Chart</p>
          </div>
        </div>
      </div>

      <div className='flex flex-col mt-10 md:mt-0 gap-5'>
        <div className='border-1 border-gray-400 mt-8 bg-white h-auto w-full rounded-lg px-5 py-5 flex flex-col gap-2'>
          <div className='rounded-lg w-full py-2 px-10 flex flex-col gap-3 items-center justify-center'>
            <div className="flex justify-center items-center">
              <div className="relative">
                <div
                  className="w-24 h-24 rounded-full"
                  style={{
                    background: `conic-gradient(#3b82f6 ${completionRate * 3.6}deg, #e5e7eb ${completionRate * 3.6}deg)`
                  }}
                />
                <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                  <p className="text-blue-500 text-lg font-black">{completionRate}%</p>
                </div>
              </div>
            </div>
            <p className='text-base uppercase text-gray-400'>Completion Rate</p>
            <div className='flex gap-4 text-sm'>
              <p className='text-green-600 font-medium'>{completedTasks} Completed</p>
              <p className='text-orange-600 font-medium'>{pendingTasks} Pending</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className='flex flex-col mt-7 md:mt-0 gap-5'>
        <div className='border-1 border-gray-400 mt-8 bg-white h-auto w-full rounded-lg px-5 py-2 flex flex-col gap-2'>
          <p className='text-purple-500 text-2xl font-bold'>0</p>
          <p className='text-gray-500 uppercase text-[14px]'>Productivity Score</p>
          <div className='bg-[#f0eef9] rounded-lg w-full py-10 flex items-center justify-center'>
            <p className='text-xs '>Daily Activity Heatmap</p>
          </div>
        </div>
      </div>
      
      <div className="">
        <div className="absolute bottom-5 right-5">
          <button
            className="flex items-center justify-center p-2 w-13 h-13 rounded-full font-bold bg-blue-600 text-white text-2xl shadow hover:bg-blue-700 focus:outline-none"
            onClick={onOpenModal}
            aria-label="Add Task"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={handleDrawerToggle}
        className={`md:hidden fixed top-20 right-4 z-50 bg-gradient-to-r from-blue-500 to-indigo-600 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 ${
          isLeftOpen ? 'hidden' : ''
        }`}
      >
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a 2 2 0 012 2v14a 2 2 0 01-2 2h-2a 2 2 0 01-2-2z" />
        </svg>
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={handleDrawerToggle}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {sidebarContent}
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:block w-80 bg-white border-l border-gray-200 min-h-screen">
        {sidebarContent}
      </div>
    </>
  );
}

export default RightSideBar;

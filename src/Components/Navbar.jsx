import React from 'react';



function Navbar() {
  return (
    <header className="w-full bg-[#f6f8fc] border-b border-gray-200">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center flex-shrink-0">
            <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
              <p className="text-2xl font-bold">Todo Task</p>
            </h1>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-8 border-1 rounded-4xl border-gray-300">
            <div className="relative w-full">
              <p className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4">🔍</p>
              <input
                type="text"
                placeholder="Search tasks, projects, or tags..."
                className="pl-10 pr-4 py-2 w-full bg-gray-50 border-gray-200  rounded-4xl"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
           
            <img
              src="/placeholder.svg?height=32&width=32"
              alt="Yousuf"
              className="h-8 w-8 rounded-full bg-blue-500"
            />
            <p className="text-lg font-bold text-gray-700 hidden sm:inline">Yousuf</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
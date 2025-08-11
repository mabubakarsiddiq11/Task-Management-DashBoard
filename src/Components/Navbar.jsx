import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { searchTodo } from "../Redux/Feature/TodoData";

function Navbar() {

  const [inputVal, setInputVal] = useState("");

  const dispatch = useDispatch();
  const handleSearch = (e) => {
      const Search = e.target.value;
      setInputVal(Search);
      dispatch(searchTodo(Search))
  }

  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-[#f6f8fc] border-b border-gray-200">
      <div className="px-3 sm:px-4 lg:px-6 xl:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <div className="flex items-center flex-shrink-0">
            <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
              <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">TaskMasterPro</p>
            </h1>
          </div>

          <div className="hidden lg:flex flex-1 max-w-md mx-4 xl:mx-8">
            <div className="relative w-full">
              <p className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4">
                🔍
              </p>
              <input
                value={inputVal}
                onChange={handleSearch}
                type="text"
                placeholder="Search tasks, projects, or tags..."
                className="pl-10 pr-4 py-2 w-full bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <img
              src="/placeholder.svg?height=32&width=32"
              alt="Yousuf"
              className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-blue-500"
            />
            <p className="text-sm sm:text-base font-bold text-gray-700 hidden sm:inline">
              Yousuf
            </p>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3">
            <div className="relative mb-4">
              <p className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4">
                🔍
              </p>
              <input
                type="text"
                placeholder="Search tasks, projects, or tags..."
                className="pl-10 pr-4 py-2 w-full bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;

import React from "react";
import { useGetTodosQuery } from "../Redux/Feature/todoSlice";



function LeftSideBar() {
    const { data: todos } = useGetTodosQuery();
  return (
    <div>
      <div className="navigation-items">
        <nav className="w-full py-4">
        <div className="px-2">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Navigation
              </h3>
              <div className="mt-6 w-full flex flex-col gap-3">
                <div className="w-full flex items-center justify-between bg-gradient-to-r from-indigo-400 to-purple-500 rounded-2xl px-5 py-3 shadow cursor-pointer">
                  <div className="flex items-center gap-3">
                    <p className="text-white text-lg">🗂️</p>
                    <p className="text-white font-medium text-lg">All Tasks</p>
                  </div>
                  <p className="bg-red-500 text-white text-xs font-semibold px-3 py-0.5 rounded-full">{todos?.length}</p>
                </div>
                <div className="w-full flex items-center justify-between hover:bg-gray-100 rounded-2xl px-5 py-3 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <p className="text-yellow-500 text-lg">⭐</p>
                    <p className="text-gray-700 font-medium text-lg">Important</p>
                  </div>
                  <p className="bg-red-500 text-white text-xs font-semibold px-3 py-0.5 rounded-full">0</p>
                </div>
                <div className="w-full flex items-center justify-between hover:bg-gray-100 rounded-2xl px-5 py-3 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <p className="text-green-500 text-lg">📅</p>
                    <p className="text-gray-700 font-medium text-lg">Today</p>
                  </div>
                  <p className="bg-red-500 text-white text-xs font-semibold px-3 py-0.5 rounded-full">0</p>
                </div>
                <div className="w-full flex items-center gap-3 hover:bg-gray-100 rounded-2xl px-5 py-3 cursor-pointer">
                  <p className="text-orange-500 text-lg">📊</p>
                  <p className="text-gray-700 font-medium text-lg">Analytics</p>
                </div>
              </div>
            </div>
        </nav>
      </div>
    </div>
  );
}

export default LeftSideBar;

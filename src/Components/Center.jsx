import React, { useState } from "react";
import { RiContactsLine } from "react-icons/ri";

function Center({ todos, isLoading }) {
  const filters = [
    "All",
    "High Priority",
    "Due Today",
    "Overdue",
    "Completed",
    "React",
    "Design",
  ];

  return (

    <div className="bg-[#f6f8fc] min-h-screen p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">All Tasks</h1>
       
        <div className="flex gap-2 bg-white rounded-lg shadow px-2 py-1">
          <button className="flex items-center gap-1 px-3 py-1 rounded-md bg-blue-100 text-blue-600 font-medium ">
            List
          </button>
          <button className="flex items-center gap-1 px-3 py-1 rounded-md text-gray-500 hover:bg-gray-100">
            Board
          </button>
          <button className="flex items-center gap-1 px-3 py-1 rounded-md text-gray-500 hover:bg-gray-100">
            Timeline
          </button>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-3 mb-8">
        {filters.map((filter, id) => (
          <button
            key={filter}
            className={`px-3 py-1 rounded-full border ${
              id === 0
                ? "bg-blue-400 text-white border-blue-200"
                : "bg-blue-100 text-gray-600 border-gray-200"
            } font-medium shadow-sm hover:bg-blue-50 transition`}
          >
            {filter}
          </button>
        ))}
      </div>
     {
        isLoading ? (
            <h1 className="text-center text-2xl font-bold">Loading...</h1>
        ) : (
            <div className="flex flex-col gap-6">
            {todos && todos?.map((todo) => (
              <div
                key={todo.id}
                className="bg-white rounded-2xl shadow p-6 flex gap-4 items-start"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  readOnly
                  className="mt-1 w-5 h-5 accent-blue-500"
                />


                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="font-bold text-lg text-gray-800">
                      {todo.title}
                    </h2>
                  </div>

                  <p className="text-gray-500 mb-3 text-sm">{todo.description}</p>
                  <div className="flex flex-wrap gap-2 items-center mb-2">


                    {todo.priority && (
                      <p className={`text-xs font-semibold px-2 py-0.5 rounded bg-red-100 ${todo.priority === "high" ? "bg-red-200" : "bg-amber-200"}`}>
                        {todo.priority}
                      </p>
                    )}

                    {todo.completed ? (
                      <p className="text-xs font-semibold px-2 py-0.5 rounded bg-green-100 text-green-700 border border-green-200">
                        Completed
                      </p>
                    ) : (
                      todo.dueDate && (
                        <p className="text-xs font-medium text-gray-500">
                          Due: {todo.dueDate}
                        </p>
                      )
                    )}

                    <p className="flex items-center text-xs text-gray-400 gap-1">
                      
                      {todo.estimatedHours
                        ? `${todo.estimatedHours} estimated`
                        : `${todo.actualHours || "Default"} spent`}
                    </p>

                    <p className="flex items-center text-xs text-gray-400 gap-1">
                    <RiContactsLine/>
                      Assigned to {todo?.assignee}
                    </p>
                  </div>
                  <div className="flex gap-2 mt-2">
                    {todo.tags?.map((tag) => (
                      <p
                        key={tag}
                        className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
     }
    </div>
  );
}

export default Center;

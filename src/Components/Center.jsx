import React, { useEffect, useState } from "react";
import { RiContactsLine } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { setTodo, toggleTodoCompletion } from "../Redux/Feature/TodoData";

function Center({ data, isLoading, activeTab }) {
  const [activeFilters, setActiveFilters] = useState([]);
  const todosData = useSelector((state) => state.todo.filter);

  const dispatch = useDispatch();

  useEffect(() => {
    if (data) {
      dispatch(setTodo(data));
      console.log(data);
    }
  }, [data, dispatch]);

  const filters = [
    
    "All",
    "High Priority",
    "Due Today",
    "Overdue",
    "Completed",
    "React",
    "Design",
    "In Progress",
  ];

  // Filter todos based on active filters and active tab
  const filterFunctions = {
    "High Priority": todo => todo.priority === "high",
    "Due Today": todo => {
      const today = new Date().toISOString().split("T")[0];
      return todo.dueDate === today;
    },
    "Overdue": todo => {
      if (!todo.dueDate || todo.completed) return false;
      const dueDate = new Date(todo.dueDate);
      const todayDate = new Date();
      return dueDate < todayDate;
    },
    "Completed": todo => todo.completed,
    "In Progress": todo => !todo.completed,
    "React": todo => todo.tags && todo.tags.includes("React"),
    "Design": todo => todo.tags && todo.tags.includes("Design"),
  };

  // Tab-based filtering
  const getTabFilteredTodos = () => {
    if (!todosData) return [];
    
    switch (activeTab) {
      case 'important':
        return todosData.filter(todo => todo.priority === "high");
      case 'today':
        const today = new Date().toISOString().split('T')[0];
        return todosData.filter(todo => todo.dueDate === today);
      case 'all-tasks':
      default:
        return todosData;
    }
  };
  
  const getFilteredTodos = () => {
    const tabFilteredTodos = getTabFilteredTodos();
    if (activeFilters.length === 0) return tabFilteredTodos;
  
    return tabFilteredTodos.filter(todo =>
      activeFilters.every(filter =>
        filterFunctions[filter] ? filterFunctions[filter](todo) : true
      )
    );
  };

  const filteredTodos = getFilteredTodos();

  return (
    <div className="bg-[#f6f8fc] w-full min-h-screen p-4 md:p-8">
      <div className="flex items-center justify-center md:justify-between mb-6">
        <h1 className="text-xl sm:text-2xl md:text-3xl md:text-center font-bold text-gray-800">
          {activeTab === 'important' ? 'Important Tasks' :
           activeTab === 'today' ? 'Today\'s Tasks' :
           activeFilters.length === 0 || activeFilters.includes("All")
            ? "All Tasks"
            : activeFilters.join(" + ")}
        </h1>

        {/* <div className="flex gap-1 md:gap-2 bg-white rounded-lg shadow px-1 md:px-2 py-1">
          <button className="flex items-center gap-1 px-2 md:px-3 py-1 rounded-md bg-blue-100 text-blue-600 font-medium text-xs md:text-sm">
            List
          </button>
          <button className="flex items-center gap-1 px-2 md:px-3 py-1 rounded-md text-gray-500 hover:bg-gray-100 text-xs md:text-sm">
            Board
          </button>
          <button className="flex items-center gap-1 px-2 md:px-3 py-1 rounded-md text-gray-500 hover:bg-gray-100 text-xs md:text-sm">
            Timeline
          </button>
        </div> */}
      </div>

      <div className="flex flex-wrap gap-2 md:gap-3 my-6 md:mb-8">
        {todosData &&
          filters.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilters([filter]);
              }}
              className={`px-2 md:px-3 py-1 my-1 rounded-full border text-xs md:text-sm ${
                activeFilters.includes(filter)
                  ? "bg-blue-400 text-white border-blue-200"
                  : "bg-blue-100 text-gray-600 border-gray-200"
              } font-medium shadow-sm hover:bg-blue-50 transition`}
            >
              {filter}
            </button>
          ))}
      </div>
      {isLoading ? (
        <h1 className="text-center text-xl md:text-2xl font-bold">
          Loading...
        </h1>
      ) : (
        <div className="flex flex-col gap-4 md:gap-6">
          {filteredTodos && filteredTodos.length > 0 ? (
            filteredTodos.map((todo) => (
              <div
                key={todo.id}
                className="bg-white rounded-2xl shadow p-4 md:p-6 flex gap-3 md:gap-4 items-start"
              >
                <input
                  type="checkbox"
                  checked={todo.completed || false}
                  onChange={() => dispatch(toggleTodoCompletion({ id: todo.id }))}
                  className="mt-1 w-4 h-4 md:w-5 md:h-5 accent-blue-500 cursor-pointer"
                />

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="font-bold text-base md:text-lg text-gray-800">
                      {todo.title}
                    </h2>
                  </div>


                  <p className="text-gray-500 mb-2 md:mb-3 text-xs md:text-sm">
                    {todo.description}
                  </p>
                  <div className="flex flex-wrap gap-1 md:gap-2 items-center mb-2">
                    {todo.priority && (
                      <p
                        className={`text-xs font-semibold px-1 md:px-2 py-0.5 rounded bg-red-100 ${
                          todo.priority === "high"
                            ? "bg-red-200"
                            : "bg-amber-200"
                        }`}
                      >
                        {todo.priority}
                      </p>
                    )}

                    {todo.completed ? (
                      <p className="text-xs font-semibold px-1 md:px-2 py-0.5 rounded bg-green-100 text-green-700 border border-green-200">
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
                      <RiContactsLine className="w-3 h-3 md:w-4 md:h-4" />
                      Assigned to {todo?.assignee}
                    </p>
                  </div>
                  <div className="flex gap-1 md:gap-2 mt-2">
                    {todo.tags?.map((tag) => (
                      <p
                        key={tag}
                        className="text-xs bg-gray-100 text-gray-500 px-1 md:px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 text-lg">
                {activeTab === 'important' ? 'No important tasks found' :
                 activeTab === 'today' ? 'No tasks due today' :
                 activeFilters.length === 0 || activeFilters.includes("All")
                  ? "No tasks found"
                  : activeFilters.map((f) => f.toLowerCase()).join(" and ")}
                {activeFilters.length === 1 ? " task found" : " tasks found"}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Center;

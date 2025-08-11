import React, { useState } from "react";
import { useGetTodosQuery } from "../Redux/Feature/todoApi";

function LeftSideBar({ onTabChange, isRightOpen, onLeftOpen }) {
  const { data: todos } = useGetTodosQuery();
  const [activeTab, setActiveTab] = useState('all-tasks');
  const [mobileOpen, setMobileOpen] = useState(false);

  // Calculate badge counts
  const importantCount = todos?.filter(todo => todo.priority === "high")?.length || 0;
  const todayCount = todos?.filter(todo => {
    if (!todo.dueDate) return false;
    const today = new Date().toISOString().split('T')[0];
    return todo.dueDate === today;
  })?.length || 0;

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setMobileOpen(false); // Close mobile drawer when tab is selected
    if (onTabChange) {
      onTabChange(tabId);
    }
  };

  const handleDrawerToggle = () => {
    const newState = !mobileOpen;
    setMobileOpen(newState);
    if (onLeftOpen) {
      onLeftOpen(newState);
    }
  };

  const navigationItems = [
    {
      id: 'all-tasks',
      title: 'All Tasks',
      icon: '🗂️',
      badge: todos?.length || 0,
      isActive: activeTab === 'all-tasks'
    },
    {
      id: 'important',
      title: 'Important',
      icon: '⭐',
      badge: importantCount,
      isActive: activeTab === 'important'
    },
    {
      id: 'today',
      title: 'Today',
      icon: '📅',
      badge: todayCount,
      isActive: activeTab === 'today'
    },
    {
      id: 'analytics',
      title: 'Analytics',
      icon: '📊',
      badge: null,
      isActive: activeTab === 'analytics'
    }
  ];

  const navigationContent = (
    <div className="navigation-items">
      <nav className="w-full py-4">
        <div className="px-2">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Navigation
          </h3>
          <div className="mt-6 w-full flex flex-col gap-3">
            {navigationItems.map((item) => (
              <div
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`w-full flex items-center justify-between rounded-2xl px-5 py-3 cursor-pointer transition-all duration-200 ${
                  item.isActive
                    ? 'bg-gradient-to-r from-indigo-400 to-purple-500 shadow-lg'
                    : 'hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <p className={`text-lg ${
                    item.isActive ? 'text-white' : 
                    item.id === 'important' ? 'text-yellow-500' :
                    item.id === 'today' ? 'text-green-500' :
                    item.id === 'analytics' ? 'text-orange-500' : 'text-white'
                  }`}>
                    {item.icon}
                  </p>
                  <p className={`font-medium text-lg ${
                    item.isActive ? 'text-white' : 'text-gray-700'
                  }`}>
                    {item.title}
                  </p>
                </div>
                {item.badge !== null && (
                  <p className="bg-red-500 text-white text-xs font-semibold px-3 py-0.5 rounded-full">
                    {item.badge}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={handleDrawerToggle}
        className={`md:hidden fixed top-20 left-4 z-50 bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 ${
          isRightOpen ? 'hidden' : ''
        }`}
      >
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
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
        className={`md:hidden fixed top-0 left-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {navigationContent}
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:block w-80 bg-white border-r border-gray-200 min-h-screen">
        {navigationContent}
      </div>
    </>
  );
}

export default LeftSideBar;

import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Sparkles, Video, Package, RotateCw, Menu, Star } from "lucide-react"; // added Star icon for Benefits

export default function Sidebar({ setActiveSection, activeSection }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
      isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
    }`;

  return (
    <aside className={`${isCollapsed ? "w-20" : "w-64"} min-h-screen bg-gray-50 shadow-lg p-4 flex flex-col transition-width duration-300`}>
      <div className="flex justify-between items-center mb-6">
        {!isCollapsed && <h1 className="text-2xl font-bold text-blue-700">Admin</h1>}
        <button className="p-1 hover:bg-gray-200 rounded" onClick={() => setIsCollapsed(!isCollapsed)}>
          <Menu size={24} />
        </button>
      </div>

      <nav className="flex-1 flex flex-col gap-2 overflow-y-auto">
        <button onClick={() => setActiveSection("dashboard")} className={linkClass({ isActive: activeSection === "dashboard" })}>
          <LayoutDashboard size={20} />
          {!isCollapsed && "Dashboard"}
        </button>
        <button onClick={() => setActiveSection("hero")} className={linkClass({ isActive: activeSection === "hero" })}>
          <Sparkles size={20} />
          {!isCollapsed && "Hero Section"}
        </button>
        <button onClick={() => setActiveSection("benefits")} className={linkClass({ isActive: activeSection === "benefits" })}>
          <Star size={20} />
          {!isCollapsed && "Benefits"}
        </button>
        <button onClick={() => setActiveSection("productvideo")} className={linkClass({ isActive: activeSection === "productvideo" })}>
          <Video size={20} />
          {!isCollapsed && "Product Video"}
        </button>
        <button onClick={() => setActiveSection("product2")} className={linkClass({ isActive: activeSection === "product2" })}>
          <Package size={20} />
          {!isCollapsed && "Products"}
        </button>
        <button onClick={() => setActiveSection("bounce")} className={linkClass({ isActive: activeSection === "bounce" })}>
          <RotateCw size={20} />
          {!isCollapsed && "Bounce Section"}
        </button>
      </nav>

      <div className="mt-6">
        <button className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors duration-200">
          {!isCollapsed ? "Logout" : "🔒"}
        </button>
      </div>
    </aside>
  );
}

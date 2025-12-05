import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserCircle, LogOut, Settings, Moon, Sun } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <header
      className={`h-16 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-white text-gray-800"
      } shadow-sm flex items-center justify-between px-6 transition-colors`}
    >
      {/* Brand / Logo */}
      <h1 className="text-xl font-semibold tracking-wide flex items-center gap-2">
        <motion.span
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 3 }}
          className="text-blue-500"
        >
          🧋
        </motion.span>
        Admin Dashboard
      </h1>

      {/* Right Side */}
      <div className="flex items-center gap-4 relative">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Profile Icon */}
        <button
          onClick={toggleMenu}
          className="relative flex items-center gap-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <UserCircle size={28} className="text-gray-600 dark:text-gray-300" />
        </button>

        {/* Animated Dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={`absolute right-0 top-12 w-44 ${
                darkMode ? "bg-gray-800 text-gray-200" : "bg-white text-gray-800"
              } shadow-lg rounded-xl border border-gray-100 dark:border-gray-700`}
            >
              <ul className="p-2">
                <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer flex items-center gap-2">
                  <UserCircle size={18} /> Profile
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer flex items-center gap-2">
                  <Settings size={18} /> Settings
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer flex items-center gap-2 text-red-500">
                  <LogOut size={18} /> Logout
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

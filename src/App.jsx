import React, { useState } from "react";
import Sidebar from "./admin/components/Sidebar";
import Navbar from "./admin/components/Navbar";
import AdminDashboard from "./admin/AdminDashboard";

export default function App() {
  const [activeSection, setActiveSection] = useState("dashboard"); // Default view

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar setActiveSection={setActiveSection} activeSection={activeSection} />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar />

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto bg-gray-100">
          {/* Pass setActiveSection to AdminDashboard */}
          <AdminDashboard
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />
        </main>
      </div>
    </div>
  );
}

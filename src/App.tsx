import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RoleManagementPage from './modules/roleManagement/pages/RoleManagementPage';
import UserManagementPage from './modules/userManagement/pages/userManagementPage';
import Sidebar from './shared/components/Sidebar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <Router>
      <div className="flex h-screen overflow-hidden bg-gray-100">
        <ToastContainer />
        <Sidebar isOpen={isSidebarOpen} />

        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="fixed top-1/2 left-0 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-r-lg shadow-lg z-30 hover:bg-gray-700 transition duration-300"
          title={isSidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
        >
          {isSidebarOpen ? '◀️' : '▶️'}
        </button>

        <main
          className={`flex-1 overflow-y-auto p-8 transition-all duration-300 ${
            isSidebarOpen ? 'ml-64' : 'ml-0'
          }`}
        >
          <Routes>
            <Route path="/roles" element={<RoleManagementPage />} />
            <Route path="/users" element={<UserManagementPage />} />
            <Route path="/" element={<RoleManagementPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
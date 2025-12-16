import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RoleManagementPage from './roleManagement/pages/RoleManagementPage';
import UserManagementPage from './userManagement/pages/userManagementPage';
import TaskManagementPage from './taskManagement/pages/TaskManagementPage';
import Sidebar from './shared/components/Sidebar';
import { Toaster } from 'react-hot-toast';
import 'react-hot-toast';
import './index.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate app initialization
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading application...</div>;
  }

  return (
    <Router>
      <div className="flex h-screen overflow-hidden bg-gray-100">
        <Toaster
          position="top-center"
          reverseOrder={false}
          gutter={8}
          toastOptions={{
            duration: 3000,
            style: {
              background: 'white',
              color: '#3b3333ff',
              padding: '16px',
              borderRadius: '8px',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />

        <Sidebar isOpen={isSidebarOpen} />

        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="fixed top-1/2 left-0 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-r-lg shadow-lg z-30 hover:bg-gray-700 transition duration-300"
          title={isSidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
        >
          {isSidebarOpen ? '◀️' : '▶️'}
        </button>

        <main className={`flex-1 overflow-y-auto transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-0'}`}>
          <Routes>
            <Route path="/roles" element={<RoleManagementPage />} />
            <Route path="/users" element={<UserManagementPage />} />
            <Route path="/tasks" element={<TaskManagementPage />} />
            <Route path="/" element={<Navigate to="/tasks" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
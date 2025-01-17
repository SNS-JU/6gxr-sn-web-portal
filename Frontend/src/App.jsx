import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import NSTList from './pages/NSTList.jsx';
import NSTForm from './pages/NSTForm.jsx'; 
import Login from './pages/Login.jsx';  
import Register from './pages/Register.jsx';  

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Authentication state

  // Assuming you have a service or method to check authentication
  useEffect(() => {
    // Check if the user is authenticated (can be based on a token or session)
    const isLoggedIn = localStorage.getItem('isAuthenticated'); // Example, replace with your own logic
    if (isLoggedIn) {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          {/* Redirect to /login initially */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Login and Register Routes */}
          <Route path="/login" element={<CenteredLayout><Login onLoginSuccess={() => setIsAuthenticated(true)} /></CenteredLayout>} />
          <Route path="/register" element={<CenteredLayout><Register /></CenteredLayout>} />

          {/* Main app routes - Only accessible if authenticated */}
          <Route path="*" element={isAuthenticated ? <MainApp /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

function CenteredLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {children}
    </div>
  );
}

function MainApp() {
  return (
    <div className="flex">
      <Sidebar /> {/* Sidebar always displayed */}
      <div className="flex-grow p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/nst" element={<NSTList />} />
          <Route path="/nst/create" element={<NSTForm />} />
          <Route path="/nst/edit/:id" element={<NSTForm />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

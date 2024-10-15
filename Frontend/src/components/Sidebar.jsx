import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
  const location = useLocation(); // Para destacar la ruta activa

  return (
    <div className="w-64 h-screen bg-gray-900 text-white flex flex-col">
      {/* Logotipo de 6G-XR */}
      <div className="flex items-center justify-center h-20 bg-gray-800">
        <h1 className="text-2xl font-bold">6G-XR</h1> {/* Aquí puedes reemplazar esto por una imagen si tienes un logo */}
      </div>

      {/* Menú de navegación */}
      <nav className="flex-grow p-4 space-y-2">
        {/* Dashboard */}
        <Link to="/" className={`block p-2 rounded-md ${location.pathname === '/' ? 'bg-gray-700' : ''}`}>
          Dashboard
        </Link>

        {/* NST Section */}
        <div>
          <Link to="/nst" className={`block p-2 rounded-md ${location.pathname === '/nst' ? 'bg-gray-700' : ''}`}>
            NST
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default Sidebar;

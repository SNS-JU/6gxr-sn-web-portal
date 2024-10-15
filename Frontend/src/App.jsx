import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import NSTList from './pages/NSTList.jsx';
import NSTForm from './pages/NSTForm.jsx'; // Importamos el componente del formulario

function App() {
  return (
    <Router>
      <div className="flex">
        {/* Sidebar que se muestra en todas las rutas */}
        <Sidebar />
        
        {/* Contenido principal */}
        <div className="flex-grow p-6">
          <Routes>
            {/* Rutas definidas para las páginas */}
            <Route path="/" element={<Dashboard />} />
            <Route path="/nst" element={<NSTList />} />
            <Route path="/nst/create" element={<NSTForm />} /> {/* Para crear un nuevo NST */}
            <Route path="/nst/edit/:id" element={<NSTForm />} /> {/* Para editar un NST existente */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

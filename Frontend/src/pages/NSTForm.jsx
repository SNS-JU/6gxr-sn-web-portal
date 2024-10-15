import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// Mock de los datos para ejemplo
const mockNSTData = [
  { id: 1, name: 'exp11', trialId: 'Trial-1', application: 'app1', targetFacility: 'Facility-1', startDate: '2024-10-01', endDate: '2024-10-10' },
  { id: 2, name: 'exp12', trialId: 'Trial-2', application: 'app2', targetFacility: 'Facility-2', startDate: '2024-10-05', endDate: '2024-10-15' },
];

function NSTForm() {
  const { id } = useParams(); // Obtener el ID de la URL si está en modo edición
  const navigate = useNavigate();
  
  // Estado inicial del NST
  const [nst, setNst] = useState({
    name: '',
    trialId: '',
    application: '',
    targetFacility: '',
    startDate: '',
    endDate: '',
  });

  // Si estamos en modo edición, llenamos el formulario con los datos existentes
  useEffect(() => {
    if (id) {
      const existingNST = mockNSTData.find(nst => nst.id === parseInt(id));
      if (existingNST) {
        setNst(existingNST);
      }
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí se enviarán los datos del formulario para crear o actualizar el NST
    if (id) {
      console.log('Editando NST:', nst);
    } else {
      console.log('Creando nuevo NST:', nst);
    }
    // Redirigir al listado de NST después de guardar los cambios
    navigate('/nst');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{id ? `Edit NST ${id}` : 'Create New NST'}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-control">
          <label className="label">Name</label>
          <input
            type="text"
            value={nst.name}
            onChange={(e) => setNst({ ...nst, name: e.target.value })}
            className="input input-bordered"
            required
          />
        </div>
        <div className="form-control">
          <label className="label">Trial ID</label>
          <input
            type="text"
            value={nst.trialId}
            onChange={(e) => setNst({ ...nst, trialId: e.target.value })}
            className="input input-bordered"
            required
          />
        </div>
        <div className="form-control">
          <label className="label">Application</label>
          <input
            type="text"
            value={nst.application}
            onChange={(e) => setNst({ ...nst, application: e.target.value })}
            className="input input-bordered"
            required
          />
        </div>
        <div className="form-control">
          <label className="label">Target Facility</label>
          <input
            type="text"
            value={nst.targetFacility}
            onChange={(e) => setNst({ ...nst, targetFacility: e.target.value })}
            className="input input-bordered"
            required
          />
        </div>
        <div className="form-control">
          <label className="label">Start Date</label>
          <input
            type="date"
            value={nst.startDate}
            onChange={(e) => setNst({ ...nst, startDate: e.target.value })}
            className="input input-bordered"
            required
          />
        </div>
        <div className="form-control">
          <label className="label">End Date</label>
          <input
            type="date"
            value={nst.endDate}
            onChange={(e) => setNst({ ...nst, endDate: e.target.value })}
            className="input input-bordered"
            required
          />
        </div>
        <div className="flex space-x-4">
          <button type="submit" className="btn btn-primary">{id ? 'Save Changes' : 'Create NST'}</button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/nst')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default NSTForm;

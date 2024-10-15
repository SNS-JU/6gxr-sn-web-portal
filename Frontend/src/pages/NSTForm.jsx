import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const NSTForm = () => {
  const { id } = useParams(); // Para obtener el ID del NST si existe
  const [formData, setFormData] = useState({
    name: '',
    trialId: '',
    targetFacility: '',
    status: '',
    startDate: '',
    endDate: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      // Si hay un ID, cargar los datos del NST
      const fetchNST = async () => {
        const response = await fetch(`http://localhost:5000/api/nst/${id}`);
        const data = await response.json();
        setFormData(data);
      };

      fetchNST();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const method = id ? 'PUT' : 'POST';
      const url = id ? `http://localhost:5000/api/nst/${id}` : 'http://localhost:5000/api/nst';
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        navigate('/nst'); // Redirigir a la lista de NST
      } else {
        console.error('Error saving NST:', response.statusText);
      }
    } catch (error) {
      console.error('Error saving NST:', error);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-4">{id ? 'Edit NST' : 'Create NST'}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="NST Name"
          value={formData.name}
          onChange={handleChange}
          className="border border-gray-300 rounded p-2 w-full"
          required
        />
        <input
          type="text"
          name="trialId"
          placeholder="Trial ID"
          value={formData.trialId}
          onChange={handleChange}
          className="border border-gray-300 rounded p-2 w-full"
          required
        />
        <input
          type="text"
          name="targetFacility"
          placeholder="Target Facility"
          value={formData.targetFacility}
          onChange={handleChange}
          className="border border-gray-300 rounded p-2 w-full"
          required
        />
        <input
          type="text"
          name="status"
          placeholder="Status"
          value={formData.status}
          onChange={handleChange}
          className="border border-gray-300 rounded p-2 w-full"
          required
        />
        <input
          type="datetime-local"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          className="border border-gray-300 rounded p-2 w-full"
          required
        />
        <input
          type="datetime-local"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
          className="border border-gray-300 rounded p-2 w-full"
          required
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          {id ? 'Update NST' : 'Create NST'}
        </button>
      </form>
    </div>
  );
};

export default NSTForm;

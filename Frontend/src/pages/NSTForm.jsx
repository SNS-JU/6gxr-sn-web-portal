import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function NSTForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [nst, setNst] = useState({
    name: '',
    trialId: '',
    application: '',
    node: '',
    targetFacility: '',
    gpsi: '',
    slice: '',
    startDate: '',
    endDate: '',
    status: '',
  });

  // Opciones para los desplegables
  const applicationOptions = ['App 1', 'App 2', 'App 3'];
  const facilityOptions = ['BCN-1', 'BCN-2', 'MDR-1', 'MDR-2'];
  const gpsiOptions = ['GPSI 1', 'GPSI 2', 'GPSI 3'];
  const sliceOptions = ['Slice 1', 'Slice 2', 'Slice 3'];

  useEffect(() => {
    if (id) {
      // Si se está editando un NST existente
      const fetchNST = async () => {
        const response = await fetch(`http://localhost:5000/api/nst/${id}`);
        const data = await response.json();
        setNst(data);
      };

      fetchNST();
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = id ? 'PUT' : 'POST';
    const url = id ? `http://localhost:5000/api/nst/${id}` : `http://localhost:5000/api/nst`;

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(nst),
    });

    if (response.ok) {
      navigate('/nst');
    } else {
      console.error('Error saving NST:', response.statusText);
    }
  };

  const handleChange = (e) => {
    setNst({ ...nst, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-lg border border-gray-200 shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">{id ? 'Edit NST' : 'Create NST'}</h2>
      <p className="text-gray-500 text-center mb-6">Fill in the details to create a new NST.</p>
      <form onSubmit={handleSubmit}>

        {/* Agrupa NST Name y Trial ID en un contenedor con flex */}
        <div className="flex space-x-4 mb-4">
          {/* Campo Name */}
          <div className="w-1/2">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
              NST Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={nst.name}
              onChange={handleChange}
              className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
              placeholder="Enter NST name"
            />
          </div>

          {/* Campo Trial ID */}
          <div className="w-1/2">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="trialId">
              Trial ID
            </label>
            <input
              id="trialId"
              name="trialId"
              type="text"
              value={nst.trialId}
              onChange={handleChange}
              className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 bg-gray-100 cursor-not-allowed"
              placeholder="Enter Trial ID"
              disabled
            />
          </div>
        </div>


        {/* Campo Application */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="application">
            Application
          </label>
          <select
            id="application"
            name="application"
            value={nst.application}
            onChange={handleChange}
            className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
          >
            <option value="">Select Application</option>
            {applicationOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Campo Facility */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="targetFacility">
            Target Facility
          </label>
          <select
            id="targetFacility"
            name="targetFacility"
            value={nst.targetFacility}
            onChange={handleChange}
            className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
          >
            <option value="">Select Facility</option>
            {facilityOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Campo Node */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="node">
            Node
          </label>
          <input
            id="node"
            name="node"
            type="text"
            value={nst.node}
            onChange={handleChange}
            className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 bg-gray-100 cursor-not-allowed"
            placeholder="Enter Node"
            disabled
          />
        </div>

        {/* Agrupa Start Date y End Date en un contenedor con flex */}
        <div className="flex space-x-4 mb-4">
          {/* Campo Start Date */}
          <div className="w-1/2">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="startDate">
              Start Date
            </label>
            <input
              id="startDate"
              name="startDate"
              type="date"
              value={nst.startDate}
              onChange={handleChange}
              className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 bg-gray-100 cursor-not-allowed"
              disabled
            />
          </div>

          {/* Campo End Date */}
          <div className="w-1/2">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="endDate">
              End Date
            </label>
            <input
              id="endDate"
              name="endDate"
              type="date"
              value={nst.endDate}
              onChange={handleChange}
              className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 bg-gray-100 cursor-not-allowed"
              disabled
            />
          </div>
        </div>


        {/* Campo GPSI */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="gpsi">
            GPSI
          </label>
          <select
            id="gpsi"
            name="gpsi"
            value={nst.gpsi}
            onChange={handleChange}
            className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
          >
            <option value="">Select GPSI</option>
            {gpsiOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Campo Slice */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="slice">
            Slice
          </label>
          <select
            id="slice"
            name="slice"
            value={nst.slice}
            onChange={handleChange}
            className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
          >
            <option value="">Select Slice</option>
            {sliceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Botón de enviar */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="w-full bg-black hover:bg-gray-800 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            {id ? 'Update NST' : 'Create NST'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default NSTForm;

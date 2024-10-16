import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function NSTForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [nst, setNst] = useState({
    name: '',
    trialId: '',
    application: '',
    node: 'South',
    targetFacility: '',
    gpsi: '',
    slice: '',
    startDate: '',
    endDate: '',
    status: 'In draft',
  });

  const [trialOptions, setTrialOptions] = useState([]);
  const [formValid, setFormValid] = useState(false);

  // Opciones para los desplegables
  const applicationOptions = ['App 1', 'App 2', 'App 3'];
  const facilityOptions = ['BCN-1', 'BCN-2', 'MDR-1', 'MDR-2'];
  const gpsiOptions = ['GPSI 1', 'GPSI 2', 'GPSI 3'];
  const sliceOptions = ['Slice 1', 'Slice 2', 'Slice 3'];

  // Función para formatear la fecha en el formato DD/MM/YYYY HH:MM AM/PM
  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? String(hours).padStart(2, '0') : '12';

    return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
  };

  // Llamada para obtener un Trial ID y sus tiempos
  const fetchTrialData = async () => {
    const response = await fetch('http://localhost:5000/api/trial');
    if (response.ok) {
        const trialData = await response.json();
        setNst((prevNst) => ({
            ...prevNst,
            trialId: trialData.trialId,
            startDate: formatDate(new Date(trialData.startTime)),
            endDate: formatDate(new Date(trialData.endTime)),
        }));
    } else {
        console.error('Error fetching trial data:', response.statusText);
    }
  };

  // Validar que todos los campos obligatorios están llenos
  const validateForm = () => {
    const { name, application, targetFacility, gpsi, slice } = nst;
    if (name && application && targetFacility && gpsi && slice) {
      setFormValid(true);
    } else {
      setFormValid(false);
    }
  };

  useEffect(() => {
    fetchTrialData();

    if (id) {
      const fetchNST = async () => {
        const response = await fetch(`http://localhost:5000/api/nst/${id}`);
        const data = await response.json();
        setNst(data);
      };
      fetchNST();
    }
  }, [id]);

  useEffect(() => {
    validateForm(); // Validar cada vez que cambien los campos del formulario
  }, [nst]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formValid) {
      alert('Please fill in all required fields.');
      return;
    }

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
              required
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
              readOnly
              className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
              disabled
            />
          </div>
        </div>

        <div className="flex space-x-4 mb-4">
          {/* Campo Start Date */}
          <div className="w-1/2">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="startDate">
              Start Date
            </label>
            <input
              id="startDate"
              name="startDate"
              type="text"
              value={nst.startDate}
              readOnly
              className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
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
              type="text"
              value={nst.endDate}
              readOnly
              className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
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
            required
          >
            <option value="">Select Application</option>
            {applicationOptions.map((app) => (
              <option key={app} value={app}>
                {app}
              </option>
            ))}
          </select>
        </div>

        {/* Campo Target Facility */}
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
            required
          >
            <option value="">Select Target Facility</option>
            {facilityOptions.map((facility) => (
              <option key={facility} value={facility}>
                {facility}
              </option>
            ))}
          </select>
        </div>

        <div className="flex space-x-4 mb-4">
          <div className="w-1/2">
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
                required
              >
                <option value="">Select GPSI</option>
                {gpsiOptions.map((gpsi) => (
                  <option key={gpsi} value={gpsi}>
                    {gpsi}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="w-1/2">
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
                required
              >
                <option value="">Select Slice</option>
                {sliceOptions.map((slice) => (
                  <option key={slice} value={slice}>
                    {slice}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Botón de envío */}
        <div className="text-center">
          <button
            type="submit"
            disabled={!formValid}
            className={`w-full py-2 px-4 rounded text-white ${
              formValid ? 'bg-black' : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {id ? 'Update NST' : 'Create NST'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default NSTForm;

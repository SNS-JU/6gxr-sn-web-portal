import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PlusCircleIcon, MinusCircleIcon } from '@heroicons/react/24/solid';

function NSTForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [nst, setNst] = useState({
    name: '',
    trialId: '',
    application: '',
    node: 'South',
    targetFacility: '',
    gpsis: [{ gpsi: '', slice: '' }], // Estado para múltiples GPSI y Slices
    startDate: '',
    endDate: '',
    status: 'In draft',
  });

  const [trialOptions, setTrialOptions] = useState([]);
  const [formValid, setFormValid] = useState(false);

  // Opciones para los desplegables
  const applicationOptions = ['App 1', 'App 2', 'App 3'];
  const facilityOptions = ['BCN', 'MDR'];
  const gpsiOptions = ['GPSI 1', 'GPSI 2', 'GPSI 3'];
  const sliceOptions = ['BCN-1', 'BCN-2', 'MDR-1', 'MDR-2'];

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
    const { name, application, targetFacility, gpsis } = nst;
    if (name && application && targetFacility && gpsis.every(({ gpsi, slice }) => gpsi && slice)) {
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

  const handleChange = (e, index) => {
    const { name, value } = e.target;
    const newGpsis = [...nst.gpsis];
    newGpsis[index][name] = value;
    setNst({ ...nst, gpsis: newGpsis });
  };

  const addGpsisSlice = () => {
    if (nst.gpsis.length < 8) {
      setNst((prevState) => ({
        ...prevState,
        gpsis: [...prevState.gpsis, { gpsi: '', slice: '' }],
      }));
    }
  };

  const removeGpsisSlice = (index) => {
    if (nst.gpsis.length > 1) {
      const newGpsis = nst.gpsis.filter((_, idx) => idx !== index);
      setNst({ ...nst, gpsis: newGpsis });
    }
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
              onChange={(e) => setNst({ ...nst, name: e.target.value })}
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
            onChange={(e) => setNst({ ...nst, application: e.target.value })}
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
            onChange={(e) => setNst({ ...nst, targetFacility: e.target.value })}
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

        {/* Título con Divider */}
        <div className="flex w-full flex-col">
          <div className="divider"><b>Select GPSI & Slice</b></div>
        </div>

        {/* GPSI y Slice */}
        <div>
          {nst.gpsis.map((item, index) => (
            <div key={index} className="flex items-center mb-4 space-x-4 h-10"> {/* Agregar una altura fija */}
              {/* Número de GPSI & Slice */}
              <span className="text-gray-700 text-lg font-semibold">{index + 1}.</span>

              {/* Campo GPSI */}
              <div className="w-1/2">
                <select
                  id={`gpsi-${index}`}
                  name="gpsi"
                  value={item.gpsi}
                  onChange={(e) => handleChange(e, index)}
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

              <span className="text-gray-700 text-lg font-semibold"> - </span>

              {/* Campo Slice */}
              <div className="w-1/2">
                <select
                  id={`slice-${index}`}
                  name="slice"
                  value={item.slice}
                  onChange={(e) => handleChange(e, index)}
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

              {/* Botón de eliminar centrado verticalmente */}
              {nst.gpsis.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeGpsisSlice(index)}
                  className="flex items-center text-red-500 hover:text-red-700 h-full"
                >
                  <MinusCircleIcon className="h-5 w-5" />
                </button>
              )}
            </div>
          ))}

          {/* Botón para agregar más GPSI y Slice, centrado */}
          {nst.gpsis.length < 8 && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={addGpsisSlice}
                className="flex items-center text-black font-semibold"
              >
                <PlusCircleIcon className="h-5 w-5 mr-1" />
                Add GPSI & Slice
              </button>
            </div>
          )}
        </div>


        <div className="flex w-full flex-col">
          <div className="divider"></div>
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

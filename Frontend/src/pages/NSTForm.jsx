import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getGpsis } from '../services/snaService';
import { PlusCircleIcon, MinusCircleIcon } from '@heroicons/react/24/solid';

function NSTForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [nst, setNst] = useState({
    name: '',
    trialId: '',
    node: 'South',
    applications: [{ application: '', slice: '' }],
    gpsis: [{ gpsi: '', slice: '' }],
    startDate: '',
    endDate: '',
    status: 'In draft',
  });

  const [trialOptions, setTrialOptions] = useState([]);
  const [formValid, setFormValid] = useState(false);

  const [gpsiOptions, setGpsiOptions] = useState([]);


  const applicationOptions = ['App 1', 'App 2', 'App 3'];
  const sliceApplicationOptions = ['BCN-LOW', 'BCN-HIGH', 'MDR-LOW', 'MDR-HIGH'];
  const resourceConsumptionOptions = ['RESERVED_RES_SHALL', 'RESERVED_RES_PREFER', 'RESERVED_RES_AVOID', 'RESERVED_RES_FORBID'];
  const flavourIdOptions = ['FlavourID-1', 'FlavourID-2', 'FlavourID-3', 'FlavourID-4'];
  const sliceGpsiOptions = ['BCN-LOW', 'BCN-HIGH', 'MDR-LOW', 'MDR-HIGH'];

 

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

  const validateForm = () => {
    const { name, applications, gpsis } = nst;
    if (name && applications.every(({ application, slice }) => application && slice) && gpsis.every(({ gpsi, slice }) => gpsi && slice)) {
      setFormValid(true);
    } else {
      setFormValid(false);
    }
  };

  useEffect(() => {
    const sessionId = 'yourSessionId';  // Obtén o pasa el sessionId

    // Llamada a la API para obtener las GPSI
    getGpsis(sessionId)
      .then((gpsis) => {
        setGpsiOptions(gpsis);  // Actualiza el estado con los GPSI obtenidos
      })
      .catch((error) => {
        console.error('Error fetching GPSI:', error);
      });

  }, []);  // Este efecto solo se ejecuta una vez al montar el componente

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
    validateForm();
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

  const handleChange = (e, index, field) => {
    const { name, value } = e.target;
    const newItems = [...nst[field]];
    newItems[index][name] = value;
    setNst({ ...nst, [field]: newItems });
  };

  const addSlice = (field) => {
    if (nst[field].length < 8) {
      setNst((prevState) => ({
        ...prevState,
        [field]: [...prevState[field], { application: '', slice: '' }],
      }));
    }
  };

  const removeSlice = (index, field) => {
    if (nst[field].length > 1) {
      const newItems = nst[field].filter((_, idx) => idx !== index);
      setNst({ ...nst, [field]: newItems });
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto bg-white rounded-lg border border-gray-200 shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">{id ? 'Edit NST' : 'Create NST'}</h2>
      <p className="text-gray-500 text-center mb-6">Fill in the details to create a new NST.</p>
      <form onSubmit={handleSubmit}>
        <div className="flex space-x-4 mb-4">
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

        <div className="divider mt-12"><b>Select Application & Slice</b></div>

        {nst.applications.map((item, index) => (
          <div key={index} className="flex items-center mb-4 space-x-4 h-10">
            <span className="text-gray-700 text-lg font-semibold">{index + 1}.</span>
            <div className="w-1/4">
              <select
                name="application"
                value={item.application}
                onChange={(e) => handleChange(e, index, 'applications')}
                className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
                required
              >
                <option value="">Select Application</option>
                {applicationOptions.map((app) => (
                  <option key={app} value={app}>{app}</option>
                ))}
              </select>
            </div>
            <span className="text-gray-700 text-lg font-semibold"> - </span>
            <div className="w-1/4">
              <select
                name="slice"
                value={item.slice}
                onChange={(e) => handleChange(e, index, 'applications')}
                className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
                required
              >
                <option value="">Select Slice</option>
                {sliceApplicationOptions.map((slice) => (
                  <option key={slice} value={slice}>{slice}</option>
                ))}
              </select>
            </div>
            <span className="text-gray-700 text-lg font-semibold"> - </span>
            <div className="w-1/4">
              <select
                name="slice"
                value={item.slice}
                onChange={(e) => handleChange(e, index, 'applications')}
                className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
                required
              >
                <option value="">Resource consumption</option>
                {resourceConsumptionOptions.map((resource) => (
                  <option key={resource} value={resource}>{resource}</option>
                ))}
              </select>
            </div>
            <span className="text-gray-700 text-lg font-semibold"> - </span>
            <div className="w-1/4">
              <select
                name="slice"
                value={item.slice}
                onChange={(e) => handleChange(e, index, 'applications')}
                className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
                required
              >
                <option value="">Flavour ID</option>
                {flavourIdOptions.map((flavour) => (
                  <option key={flavour} value={flavour}>{flavour}</option>
                ))}
              </select>
            </div>
            {nst.applications.length > 1 && (
              <button type="button" onClick={() => removeSlice(index, 'applications')} className="text-red-500 hover:text-red-700">
                <MinusCircleIcon className="w-5 h-5"/>
              </button>
            )}
          </div>
        ))}

        {/* Botón para agregar más Application & Slice, centrado */}
        {nst.applications.length < 8 && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => addSlice('applications')}
              className="flex items-center text-black font-semibold"
            >
              <PlusCircleIcon className="h-5 w-5 mr-1" />
              add more
            </button>
          </div>
        )}

        <div className="divider mt-12"><b>Select GPSI & Slice</b></div>

        {nst.gpsis.map((item, index) => (
          <div key={index} className="flex items-center mb-4 space-x-4 h-10">
            <span className="text-gray-700 text-lg font-semibold">{index + 1}.</span>
            <div className="w-1/2">
              <select
                name="gpsi"
                value={item.gpsi}
                onChange={(e) => handleChange(e, index, 'gpsis')}
                className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
                required
              >
                <option value="">Select GPSI</option>
                {gpsiOptions.map((gpsi) => (
                  <option key={gpsi} value={gpsi}>{gpsi}</option>
                ))}
              </select>
            </div>
            <span className="text-gray-700 text-lg font-semibold"> - </span>
            <div className="w-1/2">
              <select
                name="slice"
                value={item.slice}
                onChange={(e) => handleChange(e, index, 'gpsis')}
                className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
                required
              >
                <option value="">Select Slice</option>
                {sliceGpsiOptions.map((slice) => (
                  <option key={slice} value={slice}>{slice}</option>
                ))}
              </select>
            </div>
            {nst.gpsis.length > 1 && (
              <button type="button" onClick={() => removeSlice(index, 'gpsis')} className="text-red-500 hover:text-red-700">
                <MinusCircleIcon className="w-5 h-5"/>
              </button>
            )}
          </div>
        ))}

        {/* Botón para agregar más GPSI & Slice, centrado */}
        {nst.gpsis.length < 8 && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => addSlice('gpsis')}
              className="flex items-center text-black font-semibold"
            >
              <PlusCircleIcon className="h-5 w-5 mr-1" />
              add more
            </button>
          </div>
        )}

          {/* Botón de enviar */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="w-full bg-tertiary hover:bg-secondary text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4"
            >
              {id ? 'Update NST' : 'Create NST'}
            </button>
          </div>
      </form>
    </div>
  );
}

export default NSTForm;

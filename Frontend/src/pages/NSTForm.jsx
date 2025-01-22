import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getGpsis, getApplications, getSlices } from '../services/snaService';
import { getTrialIds } from '../services/uwpService';
import { PlusCircleIcon, MinusCircleIcon } from '@heroicons/react/24/solid';

function NSTForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [nst, setNst] = useState({
    trialId: '',
    experimentName: '',
    startTime: '',
    stopTime: '',
    targetNode: 'South',
    targetFacility: 'UNUSED',
    northNodeAdapterNetworkServiceTemplate: {},
    southNodeAdapterNetworkServiceTemplate: {
      applications: [{ appId: '', appVersion: '', tcSlice: '', flavourId: '', resourceConsumption: '' }],
      subscriptions: [{ tcSlice: '', gpsi: '' }],
      status: 'OK',
    },
  });

  const [trialOptions, setTrialOptions] = useState([]);
  const [formValid, setFormValid] = useState(false);

  const [gpsiOptions, setGpsiOptions] = useState([]);
  const [applicationOptions, setApplicationOptions] = useState([]);
  const [flavourIdOptions, setflavourIdOptions] = useState([]);
  const [sliceApplicationOptions, setSliceApplicationOptions] = useState([]);
  const [sliceGpsiOptions, setSliceGpsiOptions] = useState([]);

  const resourceConsumptionOptions = ['RESERVED_RES_SHALL', 'RESERVED_RES_PREFER', 'RESERVED_RES_AVOID', 'RESERVED_RES_FORBID'];

  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? String(hours).padStart(2, '0') : '12';

    console.log(`Formated time: ${day}/${month}/${year} ${hours}:${minutes} ${ampm}`)
    return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
  };

/*   const fetchTrialData = async () => {
    const response = await fetch('http://localhost:5000/api/trial');
    if (response.ok) {
        const trialData = await response.json();
        setNst((prevNst) => ({
            ...prevNst,
            trialId: trialData.trialId,
            startTime: formatDate(new Date(trialData.startTime)),
            stopTime: formatDate(new Date(trialData.stopTime)),
        }));
    } else {
        console.error('Error fetching trial data:', response.statusText);
    }
  }; */

  const validateForm = () => {
    const { experimentName, southNodeAdapterNetworkServiceTemplate } = nst;
    if (experimentName && southNodeAdapterNetworkServiceTemplate.applications.every(({ appId, tcSlice }) => appId && tcSlice) && southNodeAdapterNetworkServiceTemplate.subscriptions.every(({ gpsi, tcSlice }) => gpsi && tcSlice)) {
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
    
    // Llamada a la API para obtener las aplicaciones
    getApplications(sessionId)
      .then((applications) => {
        const options = applications.map((app) => ({
          appId: app.appId,
          appName: app.appMetaData.appName,
          version: app.appMetaData.version,
          supportedFlavours: app.appDeploymentTcSlices[0]?.supportedFlavours || [],
        }));
        setApplicationOptions(options);
      })
      .catch((error) => {
        console.error('Error fetching applications:', error);
      });

    // Llamada a la API para obtener los slices
    getSlices(sessionId)
    .then((slices) => {
      setSliceApplicationOptions(slices); // Actualiza las opciones de slices de aplicaciones
      setSliceGpsiOptions(slices); // Actualiza las opciones de slices para GPSI
    })
    .catch((error) => {
      console.error('Error fetching slices:', error);
    });  

    getTrialIds(sessionId)
  .then((trials) => {
    if (trials && trials.length > 0) {
      const trial = trials[0]; // Obtiene el primer objeto del array
      console.log('Trial data fetched from API:', trial);

      setNst((prevNst) => {
        const updatedNst = {
          ...prevNst,
          trialId: trial.trialId || '', 
          startTime: trial.startTime ? formatDate(new Date(trial.startTime)) : '', 
          stopTime: trial.stopTime ? formatDate(new Date(trial.stopTime)) : '', 
        };
        console.log('Updated NST state:', updatedNst); // Log para verificar el estado actualizado
        return updatedNst;
      });
    } else {
      console.error('No trial data found in response.');
    }
  })
  .catch((error) => {
    console.error('Error fetching Trial ID:', error);
  });


  }, []);  // Este efecto solo se ejecuta una vez al montar el componente

/*   useEffect(() => {
    fetchTrialData();

    if (id) {
      const fetchNST = async () => {
        const response = await fetch(`http://localhost:5000/api/nst/${id}`);
        const data = await response.json();
        setNst(data);
      };
      fetchNST();
    }
  }, [id]); */

  useEffect(() => {
    console.log('NST updated:', nst);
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

  const handleChange = (e, index, field, nestedField) => {
    const { name, value } = e.target;
  
    const newItems = [...nst[field][nestedField]];
    newItems[index][name] = value;
  
    // Dynamically update flavourIdOptions based on selected application
    if (name === 'appId') {
      const selectedApp = applicationOptions.find((app) => app.appId === value);
      if (selectedApp) {
        newItems[index]['flavourIdOptions'] = selectedApp.supportedFlavours;
      }
    }
  
    setNst({ ...nst, [field]: { ...nst[field], [nestedField]: newItems } });
  };

  const addSlice = (field, nestedField) => {
    if (nst[field][nestedField].length < 8) {
      setNst((prevState) => ({
        ...prevState,
        [field]: {
          ...prevState[field],
          [nestedField]: [...prevState[field][nestedField], { appId: '', tcSlice: '', resourceConsumption: '', flavourId: '' }],
        },
      }));
    }
  };

  const removeSlice = (index, field, nestedField) => {
    if (nst[field][nestedField].length > 1) {
      const newItems = nst[field][nestedField].filter((_, idx) => idx !== index);
      setNst({ ...nst, [field]: { ...nst[field], [nestedField]: newItems } });
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto bg-white rounded-lg border border-gray-200 shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">{id ? 'Edit NST' : 'Create NST'}</h2>
      <p className="text-gray-500 text-center mb-6">Fill in the details to create a new NST.</p>
      <form onSubmit={handleSubmit}>
        <div className="flex space-x-4 mb-4">
          <div className="w-1/2">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="experimentName">
              Experiment Name
            </label>
            <input
              id="experimentName"
              name="experimentName"
              type="text"
              value={nst.experimentName}
              onChange={(e) => setNst({ ...nst, experimentName: e.target.value })}
              className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
              placeholder="Enter Experiment Name"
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
              value={nst.trialId || ''}
              readOnly
              className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
              disabled
            />
          </div>
        </div>

        <div className="flex space-x-4 mb-4">
          <div className="w-1/2">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="startTime">
              Start Time
            </label>
            <input
              id="startTime"
              name="startTime"
              type="text"
              value={nst.startTime || ''}
              readOnly
              className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
              disabled
            />
          </div>

          <div className="w-1/2">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="stopTime">
              Stop Time
            </label>
            <input
              id="stopTime"
              name="stopTime"
              type="text"
              value={nst.stopTime || ''}
              readOnly
              className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
              disabled
            />
          </div>
        </div>

        <div className="divider mt-12"><b>Select Application & Slice</b></div>

        <ul className="list-decimal pl-6">
          {nst.southNodeAdapterNetworkServiceTemplate.applications.map((item, index) => (
            <li key={index} className="mb-4">
              <div className="flex items-center space-x-4">
                <div className="flex space-x-4 w-full">
                  {/* Application Selector */}
                  <div className="flex-1">
                    <select
                      id={`appId-${index}`}
                      name="appId"
                      value={item.appId}
                      onChange={(e) => handleChange(e, index, 'southNodeAdapterNetworkServiceTemplate', 'applications')}
                      className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
                    >
                      <option value="" disabled>Select application</option>
                      {applicationOptions.map((option, idx) => (
                        <option key={idx} value={option.appId}>
                          {option.appName} - {option.version}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Slice Selector */}
                  <div className="flex-1">
                    <select
                      id={`tcSlice-${index}`}
                      name="tcSlice"
                      value={item.tcSlice}
                      onChange={(e) => handleChange(e, index, 'southNodeAdapterNetworkServiceTemplate', 'applications')}
                      className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
                    >
                      <option value="" disabled>Select slice</option>
                      {sliceApplicationOptions.map((option, idx) => (
                        <option key={idx} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Resource Consumption Selector */}
                  <div className="flex-1">
                    <select
                      id={`resourceConsumption-${index}`}
                      name="resourceConsumption"
                      value={item.resourceConsumption}
                      onChange={(e) => handleChange(e, index, 'southNodeAdapterNetworkServiceTemplate', 'applications')}
                      className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
                    >
                      <option value="" disabled>Select resource consumption</option>
                      {resourceConsumptionOptions.map((option, idx) => (
                        <option key={idx} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Flavour Selector */}
                  <div className="flex-1">
                    <select
                      id={`flavourId-${index}`}
                      name="flavourId"
                      value={item.flavourId}
                      onChange={(e) => handleChange(e, index, 'southNodeAdapterNetworkServiceTemplate', 'applications')}
                      className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
                    >
                      <option value="" disabled>Select flavour</option>
                      {(item.flavourIdOptions || []).map((option, idx) => (
                        <option key={idx} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Remove Button */}
                <div className="mt-2">
                  <button
                    type="button"
                    onClick={() => removeSlice(index, 'southNodeAdapterNetworkServiceTemplate', 'applications')}
                    className={index === 0 ? 'invisible' : 'text-red-500'}
                  >
                    <MinusCircleIcon className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>







        <div className="flex justify-center mt-4">
          <button
            type="button"
            onClick={() => addSlice('southNodeAdapterNetworkServiceTemplate', 'applications')}
            className="flex items-center font-bold"
          >
            <PlusCircleIcon className="w-6 h-6 mr-2 " />
            Add more 
          </button>
        </div>

        <div className="divider mt-12"><b>Select GPSI & Slice</b></div>

        <ul className="list-decimal pl-6">
        {nst.southNodeAdapterNetworkServiceTemplate.subscriptions.map((item, index) => (
          <li key={index} className="mb-4">
            <div className="flex items-center space-x-4">
              {/* Select GPSI */}
              <div className="w-1/2">
                <select
                  id={`gpsi-${index}`}
                  name="gpsi"
                  value={item.gpsi}
                  onChange={(e) => handleChange(e, index, 'southNodeAdapterNetworkServiceTemplate', 'subscriptions')}
                  className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
                >
                  <option value="" disabled>Select GPSI</option>
                  {gpsiOptions.map((option, idx) => (
                    <option key={idx} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Slice */}
              <div className="w-1/2">
                <select
                  id={`tcSlice-${index}`}
                  name="tcSlice"
                  value={item.tcSlice}
                  onChange={(e) => handleChange(e, index, 'southNodeAdapterNetworkServiceTemplate', 'subscriptions')}
                  className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:ring focus:ring-indigo-200"
                >
                  <option value="" disabled>Select slice</option>
                  {sliceGpsiOptions.map((option, idx) => (
                    <option key={idx} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Invisible or Visible Remove Button */}
              <div className="flex justify-end">
                {index > 0 ? (
                  <button
                    type="button"
                    onClick={() => removeSlice(index, 'southNodeAdapterNetworkServiceTemplate', 'subscriptions')}
                    className="text-red-500"
                  >
                    <MinusCircleIcon className="w-6 h-6" />
                  </button>
                ) : (
                  // Invisible button for alignment purposes
                  <button type="button" className="w-6 h-6 opacity-0 pointer-events-none">
                    <MinusCircleIcon />
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

        <div className="flex justify-center mt-4">
          <button
            type="button"
            onClick={() => addSlice('southNodeAdapterNetworkServiceTemplate', 'subscriptions')}
            className="flex items-center "
          >
            <PlusCircleIcon className="w-6 h-6 mr-2" />
            Add more
          </button>
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="submit"
            className={`px-4 py-2 rounded bg-blue-500 text-white ${!formValid ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={!formValid}
          >
            {id ? 'Update NST' : 'Create NST'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default NSTForm;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PencilIcon, PlayIcon, PauseIcon, StopIcon, XCircleIcon, TrashIcon, PaperAirplaneIcon, InformationCircleIcon } from '@heroicons/react/24/solid';
import NSTSender from './NSTSender'; // Asegúrate de importar el componente NSTSender

function NSTList() {
  const [nsts, setNsts] = useState([]);
  const [selectedNST, setSelectedNST] = useState(null); // Estado para guardar el NST seleccionado
  const [showTable, setShowTable] = useState(true); // Estado para controlar la visibilidad de la tabla

  useEffect(() => {
    const fetchNSTData = async () => {
      const response = await fetch('http://localhost:5000/api/nst');
      const data = await response.json();
      setNsts(data);
    };

    fetchNSTData();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this NST?');
    if (confirmDelete) {
      try {
        const response = await fetch(`http://localhost:5000/api/nst/${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          // Filtrar el NST eliminado de la lista
          setNsts(nsts.filter((nst) => nst.id !== id));
        } else {
          console.error('Error deleting NST:', response.statusText);
        }
      } catch (error) {
        console.error('Error deleting NST:', error);
      }
    }
  };

  const handlePlay = (id) => {
    console.log('Playing NST:', id);
  };

  const handlePause = (id) => {
    console.log('Pausing NST:', id);
  };

  const handleStop = (id) => {
    console.log('Stopping NST:', id);
  };

  const handleInfo = (id) => {
    console.log('Info NST:', id);
  };

  const handleCancel = async (id) => {
    console.log('Cancelling NST:', id);
    const confirmDelete = window.confirm('Are you sure you want to delete this NST?');
    if (confirmDelete) {
      try {
        const response = await fetch(`http://localhost:5000/api/nst/${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          // Filtrar el NST eliminado de la lista
          setNsts(nsts.filter((nst) => nst.id !== id));
        } else {
          console.error('Error deleting NST:', response.statusText);
        }
      } catch (error) {
        console.error('Error deleting NST:', error);
      }
    }
  };

  const handleSend = (id) => {
    const selected = nsts.find((nst) => nst.id === id);
    setSelectedNST(selected); // Guardar el NST seleccionado
    setShowTable(false); // Ocultar la tabla
  };

  // Función para mostrar los iconos según el estado
  const renderIconsByStatus = (nst) => {
    switch (nst.status) {
      case 'Running':
        return (
          <>
            <button className="text-yellow-500" title="Pause NST" onClick={() => handlePause(nst.id)}>
              <PauseIcon className="h-5 w-5" />
            </button>
            <button className="text-red-500" title="Stop NST" onClick={() => handleStop(nst.id)}>
              <StopIcon className="h-5 w-5" />
            </button>
            <button className="text-blue-500" title="Info NST" onClick={() => handleInfo(nst.id)}>
              <InformationCircleIcon className="h-5 w-5" />
            </button>
            <button className="text-gray-500" title="Delete NST" onClick={() => handleCancel(nst.id)}>
              <XCircleIcon className="h-5 w-5" />
            </button>
          </>
        );
      case 'Pending':
        return (
          <>
          </>
        );
      case 'Stopped':
        return (
          <>
            <Link title="Edit NST" to={`/nst/edit/${nst.id}`} className="text-blue-500">
              <PencilIcon  className="h-5 w-5" />
            </Link>
            <button className="text-green-500" title="Play NST" onClick={() => handlePlay(nst.id)}>
              <PlayIcon className="h-5 w-5" />
            </button>
            <button className="text-blue-500" title="Info NST" onClick={() => handleInfo(nst.id)}>
              <InformationCircleIcon className="h-5 w-5" />
            </button>
            <button className="text-gray-500" title="Delete NST" onClick={() => handleCancel(nst.id)}>
              <XCircleIcon className="h-5 w-5" />
            </button>
          </>
        );
      case 'In draft':
        return (
          <>
            <Link title="Edit NST" to={`/nst/edit/${nst.id}`} className="text-blue-500">
              <PencilIcon className="h-5 w-5" />
            </Link>
            <button className="text-red-500" title="Trash draft NST" onClick={() => handleDelete(nst.id)}>
              <TrashIcon className="h-5 w-5" />
            </button>
            <button className="text-blue-500" title="Info NST" onClick={() => handleInfo(nst.id)}>
              <InformationCircleIcon className="h-5 w-5" />
            </button>
            <button className="text-blue-500" title="Send NST Draft to API" onClick={() => handleSend(nst.id)}>
              <PaperAirplaneIcon className="h-5 w-5" />
            </button>
          </>
        );
      default:
        return null;
    }
  };

  // Filtrar los NSTs según su estado
  const activeNSTs = nsts.filter(nst => ['Running', 'Pending', 'Stopped'].includes(nst.status));
  const draftNSTs = nsts.filter(nst => nst.status === 'In draft');

  return (
    <div className="w-full">
      {showTable ? ( // Condición para mostrar la tabla o el NSTSender
        <>
          <h2 className="text-2xl font-bold mb-4">NST List</h2>
          {/* Tabla para NSTs activos */}
          <table className="min-w-full table-auto bg-white mb-6">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-4 py-2">#</th>
                <th className="px-4 py-2">NST Name</th>
                <th className="px-4 py-2">Trial ID</th>
                <th className="px-4 py-2">Application</th>
                <th className="px-4 py-2">Node</th>
                <th className="px-4 py-2">Facility</th>
                <th className="px-4 py-2">GPSI</th>
                <th className="px-4 py-2">Slice</th>
                <th className="px-4 py-2">Start Time</th>
                <th className="px-4 py-2">End Time</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {activeNSTs.map((nst, index) => (
                <tr key={nst.id} className="border-b text-center">
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{nst.name}</td>
                  <td className="px-4 py-2">{nst.trialId}</td>
                  <td className="px-4 py-2">{nst.application}</td>
                  <td className="px-4 py-2">{nst.node}</td>
                  <td className="px-4 py-2">{nst.targetFacility}</td>
                  <td className="px-4 py-2">{nst.gpsi}</td>
                  <td className="px-4 py-2">{nst.slice}</td>
                  <td className="px-4 py-2">{nst.startDate}</td>
                  <td className="px-4 py-2">{nst.endDate}</td>
                  <td className="px-4 py-2">{nst.status}</td>
                  <td className="px-4 py-2 flex justify-end items-center space-x-4">
                    {renderIconsByStatus(nst)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Tabla para NSTs en borrador */}
          <h2 className="text-2xl font-bold mb-4">Draft NSTs</h2>
          <table className="min-w-full table-auto bg-white">
            <thead className="bg-gray-200 ">
              <tr>
                <th className="px-4 py-2">#</th>
                <th className="px-4 py-2">NST Name</th>
                <th className="px-4 py-2">Trial ID</th>
                <th className="px-4 py-2">Application</th>
                <th className="px-4 py-2">Node</th>
                <th className="px-4 py-2">Facility</th>
                <th className="px-4 py-2">GPSI</th>
                <th className="px-4 py-2">Slice</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {draftNSTs.map((nst, index) => (
                <tr key={nst.id} className="border-b text-center">
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{nst.name}</td>
                  <td className="px-4 py-2">{nst.trialId}</td>
                  <td className="px-4 py-2">{nst.application}</td>
                  <td className="px-4 py-2">{nst.node}</td>
                  <td className="px-4 py-2">{nst.targetFacility}</td>
                  <td className="px-4 py-2">{nst.gpsi}</td>
                  <td className="px-4 py-2">{nst.slice}</td>
                  <td className="px-4 py-2 flex justify-center items-center space-x-4">
                    {renderIconsByStatus(nst)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 w-1/2">
            <Link to="/nst/create" className="w-full bg-black hover:bg-gray-800 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
              Create new NST
            </Link>
          </div>
          
        </>
      ) : (
        <NSTSender nst={selectedNST} />
      )}
    </div>
  );
}

export default NSTList;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PencilIcon, PlayIcon, PauseIcon, StopIcon, XCircleIcon, TrashIcon, PaperAirplaneIcon, InformationCircleIcon } from '@heroicons/react/24/solid';
import NSTSender from './NSTSender'; // Asegúrate de importar el componente NSTSender

function NSTList() {
  const [nsts, setNsts] = useState([]);
  const [selectedNST, setSelectedNST] = useState(null);
  const [showTable, setShowTable] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState([]);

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

  const handleInfo = (gpsis) => {
    setModalContent(gpsis); // Set the gpsis content for the modal
    setIsModalOpen(true);   // Open the modal
  };

  const handleSend = (id) => {
    const selected = nsts.find((nst) => nst.id === id);
    setSelectedNST(selected);
    setShowTable(false);
  };

  const renderIconsByStatus = (nst) => {
    switch (nst.status) {
      case 'OK':
        return (
          <>
{/*             <button className="text-yellow-500" title="Pause NST" onClick={() => handlePause(nst.id)}>
              <PauseIcon className="h-5 w-5" />
            </button>
            <button className="text-red-500" title="Stop NST" onClick={() => handleStop(nst.id)}>
              <StopIcon className="h-5 w-5" />
            </button> */}
            <button className="text-tertiary" title="Delete NST" onClick={() => handleDelete(nst.id)}>
              <XCircleIcon className="h-6 w-6" />
            </button>
          </>
        );
      case 'Error':
        return (
          <>
            {/*<Link title="Edit NST" to={`/nst/edit/${nst.id}`} className="text-blue-500">
              <PencilIcon className="h-5 w-5" />
            </Link>*/}
{/*             <button className="text-green-500" title="Play NST" onClick={() => handlePlay(nst.id)}>
              <PlayIcon className="h-5 w-5" />
            </button> */}
            <button className="text-tertiary" title="Delete NST" onClick={() => handleDelete(nst.id)}>
              <XCircleIcon className="h-6 w-6" />
            </button>
          </>
        );
      case 'In draft':
        return (
          <>
            <Link title="Edit NST" to={`/nst/edit/${nst.id}`} className="text-tertiary">
              <PencilIcon className="h-5 w-5" />
            </Link>
            <button className="text-tertiary" title="Trash draft NST" onClick={() => handleDelete(nst.id)}>
              <TrashIcon className="h-5 w-5" />
            </button>
            <button className="text-tertiary" title="Send NST Draft to API" onClick={() => handleSend(nst.id)}>
              <PaperAirplaneIcon className="h-5 w-5" />
            </button>
          </>
        );
      default:
        return null;
    }
  };

  const activeNSTs = nsts.filter(nst => ['OK', 'Error'].includes(nst.status));
  const draftNSTs = nsts.filter(nst => nst.status === 'In draft');

  return (
    <div className="w-full">
      {showTable ? (
        <>
          <h2 className="text-2xl font-bold mb-4">Deployed NSTs</h2>
          <table className="min-w-full table-auto bg-white mb-6">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-4 py-2">#</th>
                <th className="px-4 py-2">NST Name</th>
                <th className="px-4 py-2">Trial ID</th>
                <th className="px-4 py-2">Node</th>
                <th className="px-4 py-2">Application & Slice</th>
                <th className="px-4 py-2">GPSI & Slice</th>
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
                  <td className="px-4 py-2">{nst.node}</td>
                  <td className="px-4 py-2">
                    <button 
                      className="text-tertiary" 
                      onClick={() => handleInfo(nst.applications)}>
                      <InformationCircleIcon className="h-6 w-6" />
                    </button>
                  </td>
                  <td className="px-4 py-2">
                    <button 
                      className="text-tertiary" 
                      onClick={() => handleInfo(nst.gpsis)}>
                      <InformationCircleIcon className="h-6 w-6" />
                    </button>
                  </td>
                  <td className="px-4 py-2">{nst.startDate}</td>
                  <td className="px-4 py-2">{nst.endDate}</td>
                  <td className="px-4 py-2">{nst.status}</td>
                  <td className="px-4 py-2 flex justify-center items-center space-x-4">
                    {renderIconsByStatus(nst)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 className="text-2xl font-bold mb-4">Draft NSTs</h2>
          <table className="min-w-full table-auto bg-white">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-4 py-2">#</th>
                <th className="px-4 py-2">NST Name</th>
                <th className="px-4 py-2">Trial ID</th>
                <th className="px-4 py-2">Node</th>
                <th className="px-4 py-2">Application & Slice</th>
                <th className="px-4 py-2">GPSI & Slice</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {draftNSTs.map((nst, index) => (
                <tr key={nst.id} className="border-b text-center">
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{nst.name}</td>
                  <td className="px-4 py-2">{nst.trialId}</td>
                  <td className="px-4 py-2">{nst.node}</td>
                  <td className="px-4 py-2">{nst.application}
                  <button 
                      className="text-tertiary" 
                      onClick={() => handleInfo(nst.gpsis)}>
                      <InformationCircleIcon className="h-6 w-6" />
                    </button>
                  </td>

                  <td className="px-4 py-2">
                    <button 
                      className="text-tertiary" 
                      onClick={() => handleInfo(nst.gpsis)}>
                      <InformationCircleIcon className="h-6 w-6" />
                    </button>
                  </td>
                  <td className="px-4 py-2">{nst.status}</td>
                  <td className="px-4 py-2 flex justify-end items-center space-x-4">
                    {renderIconsByStatus(nst)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 w-full">
            <Link to="/nst/create" className="btn w-full text-lg bg-tertiary hover:bg-secondary text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
              Create new NST
            </Link>
          </div>

          {/* Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-70">
              <div className="bg-white p-8 rounded-lg shadow-lg w-1/3 relative">
                <button
                  className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 transition"
                  onClick={() => setIsModalOpen(false)}
                >
                  &#x2715; {/* X icon for closing */}
                </button>
                <h2 className="text-2xl font-extrabold mb-4 text-gray-800 border-b-2 border-gray-300 pb-2">
                  GPSI & Slices
                </h2>
                <ul className="space-y-2">
                  {modalContent.map((gpsiObj, index) => (
                    <li key={index} className="bg-tertiary text-white p-4 rounded-md shadow-sm hover:bg-gray-200 transition">
                      <span className="font-semibold">{gpsiObj.gpsi}</span> & <span className="font-semibold">{gpsiObj.slice}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </>
      ) : (
        <NSTSender nst={selectedNST} setShowTable={setShowTable} />
      )}
    </div>
  );
}

export default NSTList;

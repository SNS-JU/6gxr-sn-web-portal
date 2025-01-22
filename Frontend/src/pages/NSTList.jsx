import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PencilIcon, TrashIcon, PaperAirplaneIcon, XCircleIcon, InformationCircleIcon } from '@heroicons/react/24/solid';
import NSTSender from './NSTSender';
import { getExperiments } from '../services/snaService';

function NSTList() {
  const [deployedNSTs, setDeployedNSTs] = useState([]);
  const [draftNSTs, setDraftNSTs] = useState([]);
  const [selectedNST, setSelectedNST] = useState(null);
  const [showTable, setShowTable] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState([]);

  useEffect(() => {
    const fetchNSTData = async () => {
      try {
        const experiments = await getExperiments();
  
        const processedExperiments = experiments.map((experiment) => {
          const template = experiment.southNodeAdapterNetworkServiceTemplate || {};
          return {
            id: experiment.id || '',
            trialId: experiment.trialId || '',
            name: experiment.experimentName || 'Unnamed NST',
            node: experiment.targetNode || '',
            applications: template.applications || [],
            gpsis: template.subscriptions || [],
            startDate: experiment.startTime || '',
            endDate: experiment.stopTime || '',
            status: template.status || 'Unknown',
          };
        });
  
        // Filtrar y asignar a las secciones correspondientes
        setDeployedNSTs(processedExperiments.filter((nst) => ['OK', 'KO'].includes(nst.status)));
        setDraftNSTs(processedExperiments.filter((nst) => nst.status === 'Draft'));
      } catch (error) {
        console.error('Error fetching NST data:', error);
      }
    };
  
    fetchNSTData();
  }, []);
  
  

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this NST?');
    if (confirmDelete) {
      try {
        await fetch(`http://localhost:5000/api/nst/${id}`, {
          method: 'DELETE',
        });
        
        setDeployedNSTs(deployedNSTs.filter((nst) => nst.id !== id));
        setDraftNSTs(draftNSTs.filter((nst) => nst.id !== id));
      } catch (error) {
        console.error('Error deleting NST:', error);
      }
    }
  };

  const handleSend = (id) => {
    const selected = draftNSTs.find((nst) => nst.id === id);
    setSelectedNST(selected);
    setShowTable(false);
  };

  const handleInfo = (details, type) => {
    if (Array.isArray(details) && details.length > 0) {
      const formattedDetails =
        type === 'application'
          ? details.map((item) => ({
              appId: item.appName + '-' +item.appVersion || item.appId || 'N/A',
              tcSlice: item.tcSlice || 'N/A',
              resourceConsumption: item.resourceConsumption || 'N/A',
              flavourId: item.flavourId || 'N/A',
            }))
          : details.map((item) => ({
              gpsi: item.gpsi || 'N/A',
              tcSlice: item.tcSlice || 'N/A',
            }));
  
      setModalContent(formattedDetails);
    } else {
      setModalContent([{ message: 'No details available.' }]);
    }
    setIsModalOpen(true);
  };
  

  const renderActions = (nst, isDraft) => (
    <div className="flex justify-center items-center space-x-4">
      {isDraft ? (
        <>
          <Link title="Edit NST" to={`/nst/edit/${nst.id}`} className="text-tertiary">
            <PencilIcon className="h-5 w-5" />
          </Link>
          <button className="text-tertiary" title="Trash NST" onClick={() => handleDelete(nst.id)}>
            <TrashIcon className="h-5 w-5" />
          </button>
          <button className="text-tertiary" title="Send NST Draft to API" onClick={() => handleSend(nst.id)}>
            <PaperAirplaneIcon className="h-5 w-5" />
          </button>
        </>
      ) : (
        <button className="text-tertiary" title="Delete NST" onClick={() => handleDelete(nst.id)}>
          <XCircleIcon className="h-6 w-6" />
        </button>
      )}
    </div>
  );

  return (
    <div className="w-full">
      {showTable ? (
        <>
          {/* Deployed NSTs */}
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
              {deployedNSTs.map((nst, index) => (
                <tr key={nst.id} className="border-b text-center">
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{nst.name}</td>
                  <td className="px-4 py-2">{nst.trialId}</td>
                  <td className="px-4 py-2">{nst.node}</td>
                  <td className="px-4 py-2">
                    <button
                      className="text-tertiary"
                      onClick={() => handleInfo(nst.applications)}
                    >
                      <InformationCircleIcon className="h-6 w-6" />
                    </button>
                  </td>
                  <td className="px-4 py-2">
                    <button
                      className="text-tertiary"
                      onClick={() => handleInfo(nst.gpsis)}
                    >
                      <InformationCircleIcon className="h-6 w-6" />
                    </button>
                  </td>
                  <td className="px-4 py-2">{nst.startDate}</td>
                  <td className="px-4 py-2">{nst.endDate}</td>
                  <td className="px-4 py-2">{nst.status}</td>
                  <td className="px-4 py-2">{renderActions(nst, false)}</td>
                </tr>
              ))}
            </tbody>

          </table>

          {/* Draft NSTs */}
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
                  <td className="px-4 py-2">
                    <button
                      className="text-tertiary"
                      onClick={() => handleInfo(nst.applications, 'application')}
                    >
                      <InformationCircleIcon className="h-6 w-6" />
                    </button>
                  </td>
                  <td className="px-4 py-2">
                    <button
                      className="text-tertiary"
                      onClick={() => handleInfo(nst.gpsis, 'gpsi')}
                    >
                      <InformationCircleIcon className="h-6 w-6" />
                    </button>
                  </td>
                  <td className="px-4 py-2">{nst.status}</td>
                  <td className="px-4 py-2">{renderActions(nst, true)}</td>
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
              &#x2715;
            </button>
            <h2 className="text-2xl font-extrabold mb-4 text-gray-800 border-b-2 border-gray-300 pb-2">
              {modalContent[0]?.appId ? 'Application Details' : 'GPSI & Slice Details'}
            </h2>
            {modalContent.length > 0 ? (
              <ul className="space-y-2">
                {modalContent.map((item, index) => (
                  <li key={index} className="bg-tertiary text-white p-4 rounded-md shadow-sm hover:bg-gray-200 transition">
                    {item.appId && (
                      <>
                        <div>
                          <strong>Application Name:</strong> {item.appId}
                        </div>
                        <div>
                          <strong>Slice:</strong> {item.tcSlice}
                        </div>
                        <div>
                          <strong>Resource:</strong> {item.resourceConsumption}
                        </div>
                        <div>
                          <strong>Flavour ID:</strong> {item.flavourId}
                        </div>
                      </>
                    )}
                    {item.gpsi && (
                      <>
                        <div>
                          <strong>GPSI:</strong> {item.gpsi}
                        </div>
                        <div>
                          <strong>Slice:</strong> {item.tcSlice}
                        </div>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-700">No details available.</p>
            )}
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

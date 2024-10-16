import React from 'react';

function NSTSender({ nst, setShowTable }) {
  const handleBack = () => {
    setShowTable(true); // Volver a mostrar la tabla
  };

  // Función para renderizar el contenido en formato JSON
  const renderJSON = (data) => {
    return (
      <pre className="bg-gray-100 p-4 rounded border border-gray-300">
        {JSON.stringify(data, null, 2)}
      </pre>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      <div className="border rounded p-4 flex flex-col">
        <h2 className="text-2xl font-bold mb-4 text-center">NST Details</h2>
        {nst ? (
          <div>
            <div className="mb-2">
              <strong>NST Name:</strong> {nst.name}
            </div>
            <div className="mb-2">
              <strong>Trial ID:</strong> {nst.trialId}
            </div>
            <div className="mb-2">
              <strong>Application:</strong> {nst.application}
            </div>
            <div className="mb-2">
              <strong>Node:</strong> {nst.node}
            </div>
            <div className="mb-2">
              <strong>Facility:</strong> {nst.targetFacility}
            </div>
            <div className="mb-2">
              <strong>GPSI:</strong> {nst.gpsi}
            </div>
            <div className="mb-2">
              <strong>Slice:</strong> {nst.slice}
            </div>
            <div className="mb-2">
              <strong>Start Time:</strong> {nst.startDate}
            </div>
            <div className="mb-2">
              <strong>End Time:</strong> {nst.endDate}
            </div>
            <div className="mb-2">
              <strong>Status:</strong> {nst.status}
            </div>
          </div>
        ) : (
          <p>No NST selected.</p>
        )}
      </div>

      <div className="border rounded p-4 flex flex-col">
        <h2 className="text-2xl font-bold mb-4 text-center">NST JSON</h2>
        {nst ? renderJSON(nst) : <p>No NST selected.</p>}
      </div>

      <div className="col-span-2 flex justify-center space-x-4 mt-4">
        <button 
          onClick={handleBack} 
          className="bg-black text-white font-bold py-2 px-4 rounded"
        >
          Send NST to API
        </button>
        <button 
          onClick={handleBack} 
          className="bg-black text-white font-bold py-2 px-4 rounded"
        >
          Back to List
        </button>
      </div>

    </div>
  );
}

export default NSTSender;

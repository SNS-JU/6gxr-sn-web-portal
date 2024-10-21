import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function NSTSender({ nst, setShowTable }) {
  const [isLoading, setIsLoading] = useState(false);
  const [shouldNavigate, setShouldNavigate] = useState(false);
  const navigate = useNavigate();

  const handleBack = () => {
    setShowTable(true); // Volver a mostrar la tabla
  };

  const renderJSON = (data) => {
    return (
      <pre className="bg-gray-100 p-4 rounded border border-gray-300">
        {JSON.stringify(data, null, 2)}
      </pre>
    );
  };

  const sendNSTToAPI = async () => {
    if (!nst) return; // No hacer nada si no hay NST

    setIsLoading(true); // Iniciar el estado de carga
    try {
      const response = await fetch(`http://localhost:5000/api/nst/${nst.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...nst, status: 'Running' }), // Actualizar el estado a 'Running'
      });

      if (!response.ok) {
        throw new Error('Error updating NST status');
      }

      const updatedNST = await response.json();
      console.log('NST updated:', updatedNST); // Mostrar el NST actualizado (opcional)
      
      // Mostrar mensaje de éxito
      toast.success('NST updated successfully!', {
        position: "top-center",
        autoClose: 3000, // Cerrar automáticamente después de 3 segundos
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });

      // Habilitar navegación después de 5 segundos
      setTimeout(() => {
        window.location.reload()
      }, 5000);

    } catch (error) {
      console.error('Error:', error);
      // Mostrar mensaje de error
      toast.error('Failed to update NST!', {
        position: "top-center",
        autoClose: 3000, // Cerrar automáticamente después de 3 segundos
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } finally {
      setIsLoading(false); // Finalizar el estado de carga
    }
  };

  useEffect(() => {
    if (shouldNavigate) {
      navigate('http://192.168.10.109:5173/nst');
    }
  }, [shouldNavigate]);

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
              <strong>GPSI & Slice:</strong>
              {nst.gpsis.map((gpsiItem, index) => (
                <div key={index} className="ml-4">
                   <p> * {gpsiItem.gpsi} - Slice: {gpsiItem.slice}  </p> 
                </div>
              ))}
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
          onClick={sendNSTToAPI} 
          className="bg-black text-white font-bold py-2 px-4 rounded"
          disabled={isLoading} // Deshabilitar botón si está cargando
        >
          {isLoading ? 'Sending...' : 'Send NST to API'}
        </button>
        <button 
          onClick={handleBack} 
          className="bg-black text-white font-bold py-2 px-4 rounded"
        >
          Back to List
        </button>
      </div>
      <ToastContainer />
    </div>
  );
}

export default NSTSender;

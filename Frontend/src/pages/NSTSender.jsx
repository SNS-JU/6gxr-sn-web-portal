import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { createExperiment } from '../services/snaService';
import { getNSTs, saveNSTs } from '../utils/storageHelper';

function NSTSender({ nst, setShowTable, updateDraftNSTs }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleBack = () => {
    setShowTable(true); // Volver a mostrar la tabla
  };

  const renderJSON = (data) => {
    return (
      <pre className="bg-gray-100 p-2 text-sm rounded border border-gray-300">
        {JSON.stringify(data, null, 2)}
      </pre>
    );
  };

  const sendNSTToAPI = async () => {
    if (!nst) return; // No hacer nada si no hay NST seleccionado

    setIsLoading(true); // Iniciar estado de carga
    try {
      // Clonar el NST y actualizar su estado a "OK"
      const nstToSend = {
        ...nst,
        southNodeAdapterNetworkServiceTemplate: {
          ...nst.southNodeAdapterNetworkServiceTemplate,
          status: 'OK',
        },
      };

      // Enviar el NST a la API
      const response = await createExperiment('yourSessionId', nstToSend); // Reemplaza 'yourSessionId' si es necesario

      if (!response) {
        throw new Error('Failed to send NST');
      }

      // Mostrar mensaje de éxito
      toast.success('NST sent successfully!', {
        position: 'top-center',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });

      // Eliminar el NST del localStorage
      const { draftNSTs } = getNSTs(); // Obtener todos los Draft NSTs
      const updatedDraftNSTs = draftNSTs.filter((item) => item.id !== nst.id); // Filtrar el NST enviado
      saveNSTs({ draftNSTs: updatedDraftNSTs }); // Guardar los NSTs actualizados en localStorage

      // Actualizar el estado en el componente padre
      updateDraftNSTs(updatedDraftNSTs);

      // Volver a la lista de NSTs después de 3 segundos
      setTimeout(() => {
        setShowTable(true);
      }, 3000);
    } catch (error) {
      console.error('Error sending NST:', error);
      toast.error('Failed to send NST. Check the console for more details.', {
        position: 'top-center',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } finally {
      setIsLoading(false); // Finalizar estado de carga
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4">
      <div className="border rounded p-4 flex flex-col">
        <h2 className="text-2xl font-bold mb-4 text-center">NST JSON</h2>
        {nst ? renderJSON(nst) : <p>No NST selected.</p>}
      </div>

      <div className="flex justify-center space-x-4 mt-4">
        <button
          onClick={sendNSTToAPI}
          className="bg-tertiary text-white font-bold py-2 px-4 rounded"
          disabled={isLoading} // Deshabilitar botón si está cargando
        >
          {isLoading ? 'Sending...' : 'Send NST to API'}
        </button>
        <button
          onClick={handleBack}
          className="bg-tertiary text-white font-bold py-2 px-4 rounded"
        >
          Back to List
        </button>
      </div>
      <ToastContainer />
    </div>
  );
}

export default NSTSender;

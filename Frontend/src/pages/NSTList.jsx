import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function NSTList() {
  const [nsts, setNsts] = useState([]);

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

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-4">NST List</h2>
      <table className="min-w-full table-auto bg-white">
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
          {nsts.map((nst, index) => (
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
              <td className="px-4 py-2 space-x-2">
                <Link to={`/nst/edit/${nst.id}`} className="text-blue-500">Edit</Link>
                <button
                  className="text-red-500"
                  onClick={() => handleDelete(nst.id)}
                >
                  Delete
                </button>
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
    </div>
  );
}

export default NSTList;

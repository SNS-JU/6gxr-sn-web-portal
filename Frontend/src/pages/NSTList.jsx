import React from 'react';
import { Link } from 'react-router-dom';

function NSTList() {
  // Ejemplo de datos
  const nsts = [
    { id: 1, name: 'exp11', trial: 7, facility: 'BCN', status: 'Running', start: 'Sep 16 10:00', end: 'Sep 16 13:32' },
    { id: 2, name: 'exp12', trial: 7, facility: 'BCN', status: 'Pending', start: 'Sep 16 10:00', end: 'Sep 16 13:32' },
    { id: 3, name: 'exp13', trial: 7, facility: 'South', status: 'Stopped', start: 'Sep 16 10:00', end: 'Sep 16 13:32' },
    { id: 4, name: 'exp15', trial: 7, facility: 'South', status: 'In Draft', start: 'Sep 16 10:00', end: 'Sep 16 13:32' },
  ];

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-4">NST List</h2>
      <table className="min-w-full table-auto bg-white">
        <thead className="bg-gray-200">
          <tr>
            <th className="px-4 py-2">#</th>
            <th className="px-4 py-2">NST Name</th>
            <th className="px-4 py-2">Trial ID</th>
            <th className="px-4 py-2">Facility</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Start Time</th>
            <th className="px-4 py-2">End Time</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {nsts.map((nst, index) => (
            <tr key={nst.id} className="border-b text-center">
              <td className="px-4 py-2">{index + 1}</td>
              <td className="px-4 py-2">{nst.name}</td>
              <td className="px-4 py-2">{nst.trial}</td>
              <td className="px-4 py-2">{nst.facility}</td>
              <td className="px-4 py-2">{nst.status}</td>
              <td className="px-4 py-2">{nst.start}</td>
              <td className="px-4 py-2">{nst.end}</td>
              <td className="px-4 py-2 space-x-2">
                {/* Aquí irán las acciones play/pause/stop, editar y eliminar */}
                <button className="text-green-500">Play</button>
                <button className="text-yellow-500">Pause</button>
                <button className="text-red-500">Stop</button>
                <Link to={`/nst/edit/${nst.id}`} className="text-blue-500">Edit</Link>
                <button className="text-red-500">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4">
        <Link to="/nst/create" className="bg-blue-500 text-white px-4 py-2 rounded-md">
          Create new NST
        </Link>
      </div>
    </div>
  );
}

export default NSTList;

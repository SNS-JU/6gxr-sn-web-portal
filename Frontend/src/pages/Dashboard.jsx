import React from 'react';

function Dashboard() {
  return (
    <div className="w-full h-full">
      <h2 className="text-3xl font-bold mb-6">Welcome to South Webportal</h2>
      <p className="text-xl mb-4">Real-time measurements to be here (Grafana dashboard)</p>
      {/* Aquí puedes integrar el iframe de Grafana u otro componente para mostrar las métricas */}
      <div className="border border-gray-300 p-4">
        {/* Ejemplo de un gráfico o contenido del dashboard */}
        <p>Gráficos de ejemplo en esta área</p>
      </div>
    </div>
  );
}

export default Dashboard;

import React from 'react';
import { LinkIcon } from '@heroicons/react/24/outline';

function Dashboard() {
  return (
    <div className="w-full h-full">
      <h2 className="text-3xl font-bold mb-6">Welcome to South Webportal</h2>
      <p className="text-xl mb-4 flex items-center gap-2 border border-gray-300 p-4">
       
        <a
          href="http://193.166.32.46:4040/grafana/login"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline flex items-center"
          title="Open real-time Grafana dashboard"
        >  Real-time measurements (Grafana dashboard)
          <LinkIcon className="w-5 h-5" />
        </a>
      </p>

      <div className="text-xl mb-4 flex flex-col gap-2 border border-gray-300 p-4">
        <h1 style={{ color: 'red' }}>Setting up experiments on South Node:</h1>

        <p>1 - Contact the admins either directly or via your manager.</p>
        <p>2 - Send the dockerfile together with the specs your app will need.</p>
        <p>3 - Admin will respond with instructions regarding app name, slice, flavour, infraId and slice subscription to run the experiment</p>
      </div>

      <div className="text-xl mb-4 flex flex-col gap-2 border border-gray-300 p-4">
        <h1 style={{ color: 'red' }}>Running experiments on South Node:</h1>

        <p>1 - Create experiment in Unified Web Portal, set end and start date accordingly, select South Node</p>
        <p>2 - Through Unified Web Portal experiment, enter South Web Portal and create experiment, the info will fill up automatically.</p>
        <p>3 - Set applications and slice subscriptions, remove all elements including those with unselected data if either slices or subscriptions don't apply.</p>
        <p>4 - If another experiment is currently running error shows up, contact your admin/manager.</p>
      </div>

      <div className="text-xl mb-4 flex flex-col gap-2 border border-gray-300 p-4">
        <h1 style={{ color: 'red' }}>Reporting experiment issues:</h1>

        <p>When encountering an error, an error notification should appear on the bottom right of the page.</p>
        <p>1 - Click View Details, a popup will show with the error text.</p>
        <p>2 - Copy all the error text and send it to your manager/admin.</p>
        <p>If there is no error notification:</p>
        <p>Send the information of the application you're running and the behaviour that raises the issue.</p>
      </div>
    </div>
  );
}

export default Dashboard;

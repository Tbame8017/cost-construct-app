import { useState } from "react";

export default function CostConstructApp() {
  const [selectedJob, setSelectedJob] = useState("Job 1");
  const [formData, setFormData] = useState({
    totalCost: "",
    projectedLabor: "",
    riskScore: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">CostConstruct Dashboard</h1>
        <p className="text-gray-500">Input and view your job cost data</p>
      </header>

      <div className="mb-6">
        <label htmlFor="jobSelect" className="block text-sm font-medium text-gray-700">
          Select Job:
        </label>
        <select
          id="jobSelect"
          className="mt-1 block w-64 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={selectedJob}
          onChange={(e) => setSelectedJob(e.target.value)}
        >
          <option>Job 1</option>
          <option disabled>Job 2 (coming soon)</option>
          <option disabled>Job 3 (coming soon)</option>
          <option disabled>Job 4 (coming soon)</option>
        </select>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">{selectedJob} Input</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Total Cost ($)</label>
            <input
              type="number"
              name="totalCost"
              value={formData.totalCost}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Projected Labor (hrs)</label>
            <input
              type="number"
              name="projectedLabor"
              value={formData.projectedLabor}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Risk Score</label>
            <select
              name="riskScore"
              value={formData.riskScore}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">Select</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-md font-semibold text-gray-700 mb-2">Entered Data</h3>
          <ul className="text-gray-800 list-disc list-inside">
            <li>Total Cost: ${formData.totalCost || "Not entered"}</li>
            <li>Projected Labor: {formData.projectedLabor || "Not entered"} hrs</li>
            <li>Risk Score: {formData.riskScore || "Not selected"}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

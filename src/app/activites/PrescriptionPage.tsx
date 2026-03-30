import React, { useState } from "react";

export default function PrescriptionAdmin() {
  const [form, setForm] = useState({
    psychiatristId: "",
    patientId: "",
    activityId: "",
    frequency: "",
    durationMin: "",
    startDate: "",
    endDate: "",
    notes: "",
  });

  const handleChange = (e:any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e:any) => {
    e.preventDefault();
    console.log("Prescription Created:", form);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-6">
        <h1 className="text-3xl font-semibold text-gray-800">Prescription Admin</h1>
        <p className="text-gray-500 text-sm">Create and manage prescriptions</p>
      </div>

      {/* Form Card */}
      <div className="max-w-5xl mx-auto bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-lg font-medium text-gray-700 mb-4">Create Prescription</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="psychiatristId"
            placeholder="Psychiatrist ID"
            value={form.psychiatristId}
            onChange={handleChange}
            className="border border-gray-300 focus:border-black outline-none p-2.5 rounded-md text-sm"
          />

          <input
            type="text"
            name="patientId"
            placeholder="Patient ID"
            value={form.patientId}
            onChange={handleChange}
            className="border border-gray-300 focus:border-black outline-none p-2.5 rounded-md text-sm"
          />

          <input
            type="text"
            name="activityId"
            placeholder="Activity ID"
            value={form.activityId}
            onChange={handleChange}
            className="border border-gray-300 focus:border-black outline-none p-2.5 rounded-md text-sm"
          />

          <select
            name="frequency"
            value={form.frequency}
            onChange={handleChange}
            className="border border-gray-300 focus:border-black outline-none p-2.5 rounded-md text-sm bg-white"
          >
            <option value="">Select Frequency</option>
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
            <option value="Monthly">Monthly</option>
          </select>

          <input
            type="number"
            name="durationMin"
            placeholder="Duration (minutes)"
            value={form.durationMin}
            onChange={handleChange}
            className="border border-gray-300 focus:border-black outline-none p-2.5 rounded-md text-sm"
          />

          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            className="border border-gray-300 focus:border-black outline-none p-2.5 rounded-md text-sm"
          />

          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            className="border border-gray-300 focus:border-black outline-none p-2.5 rounded-md text-sm"
          />

          <textarea
            name="notes"
            placeholder="Notes"
            value={form.notes}
            onChange={handleChange}
            className="border border-gray-300 focus:border-black outline-none p-2.5 rounded-md text-sm md:col-span-2"
            rows={3}
          />

          <button
            type="submit"
            className="md:col-span-2 bg-black text-white py-2.5 rounded-md text-sm hover:opacity-90 transition"
          >
            Create Prescription
          </button>
        </form>
      </div>

      {/* Table Section */}
      <div className="max-w-5xl mx-auto mt-8 bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium text-gray-700">Prescriptions</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="py-2">Patient</th>
                <th>Activity</th>
                <th>Frequency</th>
                <th>Duration</th>
                <th>Start</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b hover:bg-gray-50 transition">
                <td className="py-2 text-gray-700">P001</td>
                <td className="text-gray-700">Walking</td>
                <td className="text-gray-700">Daily</td>
                <td className="text-gray-700">30 min</td>
                <td className="text-gray-700">2026-03-25</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
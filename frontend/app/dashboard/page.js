"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [campaigns, setCampaigns] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [editingCampaign, setEditingCampaign] = useState(null);

  const API = "http://127.0.0.1:8000/api/campaigns/campaigns/";

  // LOAD
  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setCampaigns(data);
  };

  // CREATE
  const createCampaign = async (e) => {
    e.preventDefault();

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        description,
        budget,
        start_date: startDate,
        end_date: endDate,
        brand: 1,
      }),
    });

    resetForm();
    loadCampaigns();
  };

  // DELETE
  const deleteCampaign = async (id) => {
    const confirmDelete = confirm("Are you sure you want to delete this campaign?");
    if (!confirmDelete) return;

    await fetch(`${API}${id}/`, {
      method: "DELETE",
    });

    loadCampaigns();
  };

  // EDIT LOAD
  const startEdit = (c) => {
    setEditingCampaign(c.id);
    setTitle(c.title);
    setDescription(c.description);
    setBudget(c.budget);
    setStartDate(c.start_date || "");
    setEndDate(c.end_date || "");
  };

  // UPDATE
  const updateCampaign = async (e) => {
    e.preventDefault();

    await fetch(`${API}${editingCampaign}/`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        description,
        budget,
        start_date: startDate,
        end_date: endDate,
        brand: 1,
      }),
    });

    setEditingCampaign(null);
    resetForm();
    loadCampaigns();
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setBudget("");
    setStartDate("");
    setEndDate("");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold">Brand Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Manage your campaigns like a pro
        </p>
      </div>

      {/* FORM */}
      <div className="bg-white p-8 rounded-xl shadow border">

        <h2 className="text-xl font-semibold mb-6">
          {editingCampaign ? "Edit Campaign" : "Create Campaign"}
        </h2>

        <form
          onSubmit={editingCampaign ? updateCampaign : createCampaign}
          className="flex flex-col gap-4"
        >

          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border bg-gray-50 p-3 rounded-lg"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border bg-gray-50 p-3 rounded-lg"
          />

          <input
            placeholder="Budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="border bg-gray-50 p-3 rounded-lg"
          />

          {/* DATES */}
          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="text-sm text-gray-500">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="border bg-gray-50 p-3 rounded-lg w-full text-gray-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="border bg-gray-50 p-3 rounded-lg w-full text-gray-500"
              />
            </div>

          </div>

          <div className="flex gap-3">
            <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800">
              {editingCampaign ? "Update" : "Create"}
            </button>

            {editingCampaign && (
              <button
                type="button"
                onClick={() => {
                  setEditingCampaign(null);
                  resetForm();
                }}
                className="border px-6 py-3 rounded-lg"
              >
                Cancel
              </button>
            )}
          </div>

        </form>
      </div>

      {/* LIST */}
      <div>
        <h2 className="text-xl font-semibold mb-4">
          Your Campaigns
        </h2>

        {campaigns.length === 0 ? (
          <p className="text-gray-500">No campaigns yet</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">

            {campaigns.map((c) => (
              <div
                key={c.id}
                className="border rounded-xl p-5 shadow-sm bg-white hover:shadow-md transition"
              >
                <h3 className="font-semibold text-lg">{c.title}</h3>

                <p className="text-gray-600 mt-2">{c.description}</p>

                <p className="mt-3 font-medium">Budget: ${c.budget}</p>

                <p className="text-sm text-gray-500 mt-2">
                  Start: {c.start_date || "N/A"}
                </p>
                <p className="text-sm text-gray-500">
                  End: {c.end_date || "N/A"}
                </p>

                {/* ACTION BUTTONS */}
                <div className="flex gap-3 mt-4">

                  <button
                    onClick={() => startEdit(c)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteCampaign(c.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}
      </div>

    </div>
  );
}
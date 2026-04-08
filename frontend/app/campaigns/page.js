"use client";

import { useEffect, useState } from "react";

export default function Campaigns() {

  const [campaigns, setCampaigns] = useState([]);
  const [notice, setNotice] = useState(null);

  const CAMPAIGN_API = "http://127.0.0.1:8000/api/campaigns/campaigns/";
  const APPLY_API = "http://127.0.0.1:8000/api/campaigns/applications/";

  const influencerId = 1;

  // Load campaigns
  useEffect(() => {
    fetch(CAMPAIGN_API)
      .then((res) => res.json())
      .then((data) => setCampaigns(data));
  }, []);

  // ✅ FIXED APPLY FUNCTION
  const apply = async (campaignId) => {
    setNotice(null);

    try {
      const res = await fetch(APPLY_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          campaign: campaignId,
          influencer: influencerId,
          message: "Interested!",
        }),
      });

      if (res.ok) {
        setNotice({
          type: "success",
          message: "Applied successfully 🚀",
        });
      } else {
        setNotice({
          type: "error",
          message: "You already applied to this campaign ⚠️",
        });
      }

    } catch (err) {
      setNotice({
        type: "error",
        message: "Server error. Try again.",
      });
    }
  };

  return (
    <div className="space-y-8">

      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Campaign Marketplace
        </h1>
        <p className="text-sm text-slate-600">
          Browse campaigns and apply in one click.
        </p>
      </header>

      {/* NOTICE */}
      {notice?.message && (
        <div
          className={[
            "rounded-2xl border px-4 py-3 text-sm shadow-sm",
            notice.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800",
          ].join(" ")}
        >
          {notice.message}
        </div>
      )}

      {/* CAMPAIGNS */}
      {campaigns.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-black/10 bg-white/50 p-10 text-center">
          <p className="text-sm text-slate-600">No campaigns available.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {campaigns.map((c) => (

            <div
              key={c.id}
              className="rounded-3xl border border-black/5 bg-white/70 p-6 shadow-sm hover:shadow-md transition"
            >

              <div className="flex items-start justify-between">
                <h3 className="font-semibold text-slate-900">
                  {c.title}
                </h3>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                  New
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-600">
                {c.description}
              </p>

              <div className="mt-5 flex justify-between text-sm">
                <p className="font-medium">${c.budget}</p>
                <p className="text-gray-500">Budget</p>
              </div>

              <button
                onClick={() => apply(c.id)}
                className="mt-5 w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition"
              >
                Apply Now
              </button>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}
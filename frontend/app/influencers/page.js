"use client";

import { useEffect, useState } from "react";

export default function Influencers() {

  const [influencers, setInfluencers] = useState([]);

  const API = "http://127.0.0.1:8000/api/influencers/";

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setInfluencers(data))
      .catch(err => console.error("Error:", err));
  }, []);

  const initialsFor = (id) => {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const a = alphabet[(id * 7) % alphabet.length];
    const b = alphabet[(id * 13) % alphabet.length];
    return `${a}${b}`;
  };

  const followerCountFor = (id) => {
    const base = 1200 + (id * 937) % 98000;
    if (base >= 10000) return `${Math.round(base / 1000)}k`;
    return `${base}`;
  };

  return (

    <div className="space-y-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Discover Influencers
        </h1>
        <p className="text-sm text-slate-600">
          Browse creator profiles and quickly invite them to your campaigns.
        </p>
      </header>

      {influencers.length === 0 ? (

        <div className="rounded-3xl border border-dashed border-black/10 bg-white/50 p-10 text-center">
          <p className="text-sm text-slate-600">No influencers found.</p>
          <p className="mt-1 text-xs text-slate-500">
            Once influencer profiles exist in the backend, they’ll appear here.
          </p>
        </div>

      ) : (

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {influencers.map((i) => (

            <div
              key={i.id}
              className="group rounded-3xl border border-black/5 bg-white/70 p-6 shadow-sm hover:shadow-md transition"
            >

              {/* profile image */}

              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-200 to-indigo-200 text-sm font-semibold text-slate-800 shadow-sm">
                    {initialsFor(i.id)}
                  </div>
                  <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white bg-emerald-400" />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Influencer #{i.id}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-black/10 bg-white/70 px-2 py-1 text-[11px] font-medium text-slate-700">
                      {i.niche || "General"}
                    </span>
                    <span className="text-xs text-slate-500">
                      {followerCountFor(i.id)} followers
                    </span>
                  </div>
                </div>

              </div>

              {/* bio */}

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {i.bio || "No bio yet"}
              </p>

              {/* stats */}

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-black/5 bg-white/70 px-4 py-3">
                  <p className="text-xs text-slate-500">Followers</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {followerCountFor(i.id)}
                  </p>
                </div>
                <div className="rounded-2xl border border-black/5 bg-white/70 px-4 py-3">
                  <p className="text-xs text-slate-500">Engagement</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {((i.id * 13) % 7) + 3}.{((i.id * 19) % 9)}%
                  </p>
                </div>
              </div>

              {/* buttons */}

              <div className="mt-5 flex gap-3">

                <button className="inline-flex flex-1 items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-slate-800 transition">
                  View Profile
                </button>

                <button className="inline-flex flex-1 items-center justify-center rounded-xl border border-black/10 bg-white/70 px-4 py-2.5 text-sm font-medium text-slate-900 shadow-sm hover:bg-white transition">
                  Invite
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );
}
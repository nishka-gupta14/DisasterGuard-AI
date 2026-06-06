/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Compass, Search, Map, Phone, MapPin, Hospital, Activity, ArrowUpRight } from "lucide-react";
import { Resource } from "../types";

export default function ResourceFinder() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<string>("all");
  const [selectedLocation, setSelectedLocation] = useState({
    name: "SF Civic Center Base",
    lat: 37.7782,
    lng: -122.4182,
  });

  const locationsMock = [
    { name: "SF Civic Center", lat: 37.7782, lng: -122.4182 },
    { name: "SF Mission District", lat: 37.7479, lng: -122.4222 },
    { name: "SF Presidio Heights", lat: 37.7876, lng: -122.4552 },
  ];

  const fetchResources = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/resources?lat=${selectedLocation.lat}&lng=${selectedLocation.lng}`);
      const data = await res.json();
      if (data.success) {
        setResources(data.resources);
      }
    } catch (err) {
      console.error("Resource fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, [selectedLocation]);

  const filtered = resources.filter((r) => {
    if (filterType === "all") return true;
    return r.type === filterType;
  });

  const getStatusColor = (status: Resource["status"]) => {
    switch (status) {
      case "operational":
        return "text-emerald-400 bg-emerald-950/40 border-emerald-900";
      case "crowded":
        return "text-amber-400 bg-amber-955/45 border-amber-900";
      case "full":
        return "text-red-400 bg-red-950/40 border-red-900";
    }
  };

  const getIcon = (type: Resource["type"]) => {
    switch (type) {
      case "hospital":
        return <Hospital className="w-4 h-4 text-red-400" />;
      case "shelter":
        return <MapPin className="w-4 h-4 text-emerald-400" />;
      case "pharmacy":
        return <Activity className="w-4 h-4 text-teal-400" />;
      case "emergency_contact":
        return <Phone className="w-4 h-4 text-amber-500" />;
    }
  };

  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-6 h-full flex flex-col justify-between shadow-lg shadow-black/20 animate-fade-in">
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-red-500 animate-pulse" />
            <div>
              <h2 className="text-sm font-bold text-white tracking-wide uppercase">Emergency Safeguard Finder</h2>
              <p className="text-[9px] text-slate-400 font-mono uppercase tracking-wider">REAL-TIME HAVERSINE ASSET MAPPER</p>
            </div>
          </div>

          {/* User Mock coordinates selector */}
          <div className="flex items-center gap-1.5 bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 max-w-[200px]">
            <Map className="w-3.5 h-3.5 text-slate-400" />
            <select
              id="geo-sim-select"
              value={JSON.stringify(selectedLocation)}
              onChange={(e) => setSelectedLocation(JSON.parse(e.target.value))}
              className="text-[10px] bg-transparent text-slate-200 border-none outline-none cursor-pointer focus:ring-0 w-full font-mono font-bold"
            >
              {locationsMock.map((l) => (
                <option key={l.name} value={JSON.stringify(l)} className="bg-[#050810] text-slate-200 text-xs">
                  {l.name} ({l.lat.toFixed(2)}, {l.lng.toFixed(2)})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Toggles filters */}
        <div className="flex gap-1.5 overflow-x-auto pb-3 mb-3 border-b border-white/5">
          {[
            { id: "all", label: "All Items" },
            { id: "shelter", label: "Shelters" },
            { id: "hospital", label: "Hospitals" },
            { id: "pharmacy", label: "Pharmacies" },
            { id: "emergency_contact", label: "Helplines" },
          ].map((tab) => (
            <button
              id={`filter-res-${tab.id}`}
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`text-[9px] uppercase font-mono tracking-wider font-bold px-3 py-1.5 border rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                filterType === tab.id
                  ? "bg-red-650 border-red-500 text-white shadow-[0_0_12px_rgba(220,38,38,0.3)]"
                  : "bg-black/30 border-white/5 text-slate-400 hover:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Spatial Grid visualizer board */}
        <div className="bg-black/50 border border-white/10 rounded-xl p-4 relative mb-4 h-[130px] flex items-center justify-center overflow-hidden shadow-inner shadow-black">
          {/* Cyber grid layout */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:1rem_1rem] opacity-[0.03]"></div>
          
          <div className="absolute top-2 left-3 text-[7px] font-mono text-slate-400 tracking-wider font-bold">
            RADAR MAPPING SYSTEM GRID // ACTIVE DISTANCES SORTED BY NEAREST
          </div>

          <div className="relative w-full h-full max-w-[280px]">
            {/* User Yellow centered point */}
            <div className="absolute top-1/2 left-1/2 -ml-2 -mt-2 w-4 h-4 bg-yellow-500/20 border border-yellow-400 rounded-full flex items-center justify-center animate-ping"></div>
            <div className="absolute top-1/2 left-1/2 -ml-1 -mt-1 w-2.5 h-2.5 bg-yellow-400 rounded-full border border-slate-950 z-20"></div>
            <span className="absolute top-[52%] left-[53%] text-[7px] font-mono text-yellow-400 font-bold tracking-widest z-20">BEACON</span>

            {/* Render coordinates pins relative as offset SVGs */}
            {filtered.slice(0, 4).map((item, idx) => {
              // Map coordinate offsets to relative visual layout
              const dx = 50 + (item.longitude - selectedLocation.lng) * 900;
              const dy = 50 - (item.latitude - selectedLocation.lat) * 900;

              return (
                <div
                  key={item.id}
                  style={{ left: `${Math.max(5, Math.min(92, dx))}%`, top: `${Math.max(5, Math.min(84, dy))}%` }}
                  className="absolute group"
                >
                  <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border shadow-xl z-10 transition-transform cursor-pointer hover:scale-125 ${
                    item.type === "hospital" ? "bg-red-950 border-red-500 text-red-400 shadow-[0_0_8px_rgba(239,68,68,0.3)]" :
                    item.type === "shelter" ? "bg-emerald-950 border-emerald-500 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.3)]" :
                    "bg-teal-950 border-teal-500 text-teal-400 shadow-[0_0_8px_rgba(20,184,166,0.3)]"
                  }`}>
                    <span className="text-[6px] font-bold">{idx + 1}</span>
                  </div>
                  {/* Tooltip on hover */}
                  <div className="absolute left-4 top-0 bg-slate-950 border border-slate-800 text-[8px] font-mono text-slate-300 px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-30">
                    {item.name} ({item.distance}km)
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Resources list items */}
        {loading ? (
          <div className="flex justify-center items-center py-10">
            <span className="w-5 h-5 border-2 border-white/10 border-t-red-500 rounded-full animate-spin"></span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-10 text-center text-xs text-slate-400">
            No secure assets cataloged in selected parameters.
          </div>
        ) : (
          <div className="space-y-2.5 max-h-[175px] overflow-y-auto pr-1">
            {filtered.map((item, idx) => (
              <div
                key={item.id}
                className="p-3 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between transition-all hover:border-white/10"
              >
                <div className="flex items-start gap-2.5 truncate">
                  <div className="w-7 h-7 bg-[#050810] border border-white/10 rounded-lg flex items-center justify-center shrink-0">
                    {getIcon(item.type)}
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-bold text-white truncate">{item.name}</p>
                    <p className="text-[10px] text-slate-400 truncate flex items-center gap-1">
                      <span>{item.address}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 pl-1.5">
                  <div className="text-right">
                    <p className="text-[10px] font-extrabold text-white font-mono flex items-center gap-0.5">
                      {item.distance} <span className="text-[8px] text-slate-400">km</span>
                      <ArrowUpRight className="w-3 h-3 text-red-500" />
                    </p>
                    <p className="text-[8px] text-slate-500 font-mono">DIST</p>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase tracking-wider font-bold border ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-500 font-bold">
        <span>Active GPS signals verified</span>
        <span className="text-slate-400 font-bold">24HR SHELTER NETWORKS</span>
      </div>
    </div>
  );
}

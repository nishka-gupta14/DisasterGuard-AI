/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ShieldAlert, Moon, Sun, User, LogOut, Info, BookOpen, Compass, Activity, FileText } from "lucide-react";

import AuthScreen from "./components/AuthScreen";
import AIAssistant from "./components/AIAssistant";
import ImageAnalyzer from "./components/ImageAnalyzer";
import FamilyTracker from "./components/FamilyTracker";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import ResourceFinder from "./components/ResourceFinder";
import SOSBeacon from "./components/SOSBeacon";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  familyId: string | null;
}

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [showSchematics, setShowSchematics] = useState(false);
  const [systemTime, setSystemTime] = useState("");

  useEffect(() => {
    // Sync clock for realistic disaster operations telemetry
    const timer = setInterval(() => {
      setSystemTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    setUser(null);
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  if (!user) {
    return <AuthScreen onLoginSuccess={(u) => setUser(u)} />;
  }

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 flex relative overflow-hidden ${
      theme === "dark" 
        ? "bg-[#050810] text-slate-100" 
        : "bg-slate-50 text-slate-800"
    }`}>
      
      {/* Background Ambient Glows */}
      <div className={`absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none transition-opacity duration-500 ${
        theme === "dark" ? "bg-red-900/25" : "bg-red-200/20"
      }`}></div>
      <div className={`absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none transition-opacity duration-500 ${
        theme === "dark" ? "bg-blue-900/25" : "bg-blue-200/20"
      }`}></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.06] pointer-events-none"></div>

      {/* Left Sidebar Nav - Immersive Theme Highlight Component */}
      <nav className={`hidden md:flex w-20 flex-col items-center py-8 gap-8 z-10 shrink-0 border-r ${
        theme === "dark" 
          ? "bg-[#0A0F1D]/80 backdrop-blur-xl border-white/5" 
          : "bg-white/80 backdrop-blur-xl border-slate-200"
      }`}>
        <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/20 animate-pulse">
          <ShieldAlert className="w-6 h-6 text-white" />
        </div>
        
        <div className="flex flex-col gap-8 opacity-45 mt-4">
          <div className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all hover:opacity-100 ${
            theme === "dark" ? "border-white/20 text-white" : "border-slate-800/20 text-slate-800"
          }`}>
            <Activity className="w-4 h-4" />
          </div>
          <div className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all hover:opacity-100 ${
            theme === "dark" ? "border-white/20 text-white" : "border-slate-800/20 text-slate-800"
          }`}>
            <Compass className="w-4 h-4" />
          </div>
          <button 
            onClick={() => setShowSchematics(!showSchematics)}
            className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all hover:opacity-100 ${
              showSchematics 
                ? "border-amber-500 text-amber-500 bg-amber-500/10" 
                : theme === "dark" ? "border-white/20 text-white" : "border-slate-800/20 text-slate-800"
            }`}
            title="Toggle System Schematics"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
        
        <div className="mt-auto flex flex-col gap-4 items-center">
          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-full border transition-all ${
              theme === "dark"
                ? "bg-slate-900 border-white/10 text-amber-400 hover:text-white"
                : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
            }`}
            title="Toggle Light/Dark Theme"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${
            theme === "dark" ? "bg-slate-900 border-white/10" : "bg-white border-slate-200"
          }`}>
            <span className="text-[10px] uppercase font-mono font-bold text-red-500">DG</span>
          </div>
        </div>
      </nav>

      {/* Main Content Area Container */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        
        {/* Primary Header */}
        <header className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
          theme === "dark" ? "bg-[#0A0F1D]/60 border-white/5" : "bg-white/60 border-slate-200"
        }`}>
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            
            {/* Logo Brand */}
            <div className="flex items-center gap-3">
              <div className="md:hidden w-9 h-9 rounded-lg bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-lg shadow-red-500/20">
                <ShieldAlert className="w-5.5 h-5.5 text-white" />
              </div>
              <div>
                <h1 className={`text-2xl font-bold tracking-tight ${
                  theme === "dark" 
                    ? "bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400"
                    : "text-slate-900"
                }`}>
                  DisasterGuard AI
                </h1>
                <p className="text-slate-500 text-[10px] md:text-xs">
                  San Francisco, CA • Status: <span className="text-red-400 font-semibold">Active Atmospheric Storm Warn</span>
                </p>
              </div>
            </div>

            {/* Operational indicators */}
            <div className="hidden lg:flex items-center gap-4 text-[11px] font-mono opacity-85">
              <div className="flex items-center gap-2">
                <span className="w-2h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80] w-2 h-2 animate-pulse"></span>
                <span className={theme === "dark" ? "text-slate-300" : "text-slate-600"}>AI System Online</span>
              </div>
              <div className="border-l border-slate-800/80 h-4"></div>
              <div>
                <span className="text-slate-500">CLOCK:</span> <span className={`${theme === "dark" ? "text-slate-100" : "text-slate-800"} font-bold`}>{systemTime || "Synchronizing..."}</span>
              </div>
            </div>

            {/* User & Settings controllers */}
            <div className="flex items-center gap-3">
              <button
                id="toggle-schematics-btn"
                onClick={() => setShowSchematics(!showSchematics)}
                className={`p-2 rounded-lg border text-xs font-mono tracking-wide flex items-center gap-1.5 transition-all uppercase font-bold sm:hidden ${
                  theme === "dark"
                    ? "bg-slate-900 border-white/10 text-slate-300 hover:text-white"
                    : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
                }`}
              >
                <Info className="w-4 h-4 text-amber-500" />
              </button>

              {/* Mobile light mode display */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg border md:hidden transition-colors ${
                  theme === "dark"
                    ? "bg-slate-900 border-white/10 text-amber-400 hover:text-white"
                    : "bg-white border-slate-200 text-slate-500 hover:text-slate-900"
                }`}
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Profile badge */}
              <div className={`flex items-center gap-2 border px-3 py-1.5 rounded-lg text-xs ${
                theme === "dark" ? "bg-white/5 border-white/10" : "bg-white border-slate-200"
              }`}>
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[11px] font-semibold max-w-[80px] truncate">{user.name}</span>
                <button
                  id="logout-btn"
                  onClick={handleLogout}
                  className="hover:text-red-400 ml-1.5 transition-colors"
                  title="Disconnect Gateway"
                >
                  <LogOut className="w-3.5 h-3.5 text-slate-500" />
                </button>
              </div>
            </div>

          </div>
        </header>

        {/* Main Core View Area */}
        <main className="max-w-7xl w-full mx-auto px-6 py-6 relative z-10 flex-1 overflow-y-auto space-y-6">

          {/* Dynamic Warning Alert Ticker */}
          <div className="p-4 bg-red-950/20 border border-red-500/20 rounded-2xl flex items-center justify-between text-xs text-red-400 backdrop-blur-md">
            <div className="flex items-center gap-2.5 animate-pulse truncate">
              <span className="w-2 h-2 bg-red-500 rounded-full shrink-0 shadow-[0_0_8px_#ef4444]"></span>
              <span className="font-mono tracking-wider font-bold">ATMOSPHERIC ALERT SYSTEM //</span>
              <span className="truncate">Global Precipitation Matrix indicates atmospheric storm severity of 92%. Monitor SOS beacons and keep battery charges high.</span>
            </div>
            <span className="hidden sm:inline font-mono text-[9px] text-slate-400 ml-3 shrink-0">SATELLITE INTEL INC</span>
          </div>

          {/* Collapsible System Setup Schematics Drawer (Hackathon documentation criteria) */}
          {showSchematics && (
            <div className="p-6 rounded-2xl bg-slate-900/40 backdrop-blur-xl border-2 border-dashed border-amber-500/40 space-y-5">
              <div className="flex items-center gap-2 text-amber-500">
                <BookOpen className="w-5 h-5 animate-pulse" />
                <h3 className="text-sm font-bold font-mono uppercase tracking-wider">DisasterGuard AI Applet Architecture & Schematics</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="bg-slate-950/80 p-4 border border-white/5 rounded-xl space-y-2">
                  <p className="text-amber-400 font-bold uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5" /> Project Folder Structure:
                  </p>
                  <pre className="text-[10px] text-slate-350 leading-relaxed max-h-[160px] overflow-y-auto">
{`├── package.json         <- Full-stack ESM dependencies and builder
├── tsconfig.json        <- TypeScript module resolution target
├── vite.config.ts       <- Asset compiler and reverse proxy
├── server.ts            <- Express server with JSON db & Gemini SDK
├── db.json              <- Auto-generated persistent offline DB
└── src/
    ├── main.tsx         <- Frontend entry bootstrap
    ├── index.css        <- Tailwind CSS declarations
    ├── types.ts         <- TypeScript interfaces
    ├── App.tsx          <- Primary dashboard router
    └── components/
        ├── AuthScreen.tsx       <- Cyber login gate
        ├── AIAssistant.tsx      <- Survival conversational copilot
        ├── ImageAnalyzer.tsx    <- Visual hazard spalling scanner
        ├── FamilyTracker.tsx    <- Dependents database registry
        ├── ResourceFinder.tsx   <- Nearest safe zones & coordinates
        └── SOSBeacon.tsx        <- Sat beacon distress transmitter`}
                  </pre>
                </div>

                <div className="bg-slate-950/80 p-4 border border-white/5 rounded-xl space-y-2">
                  <p className="text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5" /> Setup & Running Instructions:
                  </p>
                  <div className="space-y-1 text-slate-350 text-[10px] leading-relaxed list-decimal pl-4">
                    <p>1. <strong>Dependency Installation</strong>: Runs `npm install` automatically on startup to load `@google/genai`.</p>
                    <p>2. <strong>Private Secrets Panel</strong>: AI Studio automatically injects `GEMINI_API_KEY` to protect critical credentials.</p>
                    <p>3. <strong>Vite Host proxy rules</strong>: Dev server boots on port 3000 mapping internally to containers.</p>
                    <p>4. <strong>Production compilation CJS bundle</strong>: Runs `esbuild` building unified backend endpoints to bypass Node ESM limitations.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2-Column Responsive Dashboard Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* LEFT AREA: AI conversation & CV hazard inspector (7 width columns) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <AIAssistant />
              <ImageAnalyzer />
            </div>

            {/* RIGHT AREA: Trends analytics & Dependents tracking (5 width columns) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <AnalyticsDashboard />
              <FamilyTracker />
            </div>

          </div>

          {/* FULL WIDTH LOWER STRIP: Safe Zone Map finder and distress transceiver */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8">
              <ResourceFinder />
            </div>
            <div className="lg:col-span-4">
              <SOSBeacon currentUser={user} />
            </div>
          </div>

        </main>

        {/* Modern Aesthetic Footer */}
        <footer className={`border-t py-8 text-center text-xs font-mono mt-12 ${
          theme === "dark" ? "border-white/5 bg-[#0A0F1D]/40 text-slate-550" : "border-slate-200 bg-slate-100/50 text-slate-500"
        }`}>
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p>© 2026 DisasterGuard AI. Preparedness Safeguards Shield Activated.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">[ Satellite Status ]</a>
              <a href="#" className="hover:text-white transition-colors">[ Civil Helplines ]</a>
              <a href="#" className="hover:text-white transition-colors">[ Offline Guides ]</a>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}

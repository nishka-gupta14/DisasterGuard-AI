/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ShieldAlert, LogIn, UserPlus, HeartHandshake } from "lucide-react";

interface AuthScreenProps {
  onLoginSuccess: (user: any) => void;
}

export default function AuthScreen({ onLoginSuccess }: AuthScreenProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please input a valid email address.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        onLoginSuccess(data.user);
      } else {
        setError(data.error || "Authentication failed");
      }
    } catch (err) {
      setError("Network offline. Logging in as guest.");
      // Fallback guest login for offline/sandboxed safety
      onLoginSuccess({
        id: "guest_" + Math.random().toString(36).substring(2, 9),
        name: "Survivor Guest",
        email: email,
        familyId: "family_alpha",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      {/* Decorative cyber backdrop gridding */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"></div>

      {/* Futuristic floating blur lights */}
      <div className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-red-600/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[10%] w-96 h-96 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Main Card */}
        <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-800/80 rounded-2xl p-8 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-slate-700/80">
          {/* Top aesthetic scanner bar */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-red-500 via-amber-500 to-emerald-500"></div>

          {/* Logo / Header */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-red-500 to-amber-600 flex items-center justify-center shadow-lg shadow-red-900/30 mb-4 animate-pulse">
              <ShieldAlert className="w-9 h-9 text-white" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
              DisasterGuard <span className="text-red-500 text-xs font-mono px-2 py-0.5 bg-red-950 text-red-400 border border-red-900 rounded-full">AI</span>
            </h1>
            <p className="text-xs text-slate-400 mt-2 text-center max-w-xs">
              Secure full-stack cognitive portal for state monitoring, hazard escape guides, and family safety tracking.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-950/40 border border-red-900/50 rounded-lg text-xs text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
                Emergency Email Access
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="citizen@disasterguard.ai"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950/75 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-red-500 transition-colors focus:ring-1 focus:ring-red-500/30"
              />
            </div>

            <button
              id="auth-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-500 transition-colors text-white font-medium py-3 rounded-xl shadow-lg shadow-red-950/40 text-sm flex items-center justify-center gap-2 disabled:bg-red-700/50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>
                  <LogIn className="w-4 h-4" /> Initialize Emergency Shield
                </>
              )}
            </button>
          </form>

          {/* Google Sign-in demo button */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-slate-950/80 px-2 text-slate-500 font-mono">SECURED ACCESS GATEWAY</span>
            </div>
          </div>

          <button
            id="auth-google-sim"
            onClick={() => {
              const demoEmail = `responder_${Math.floor(Math.random() * 1000)}@disasterguard.ai`;
              setEmail(demoEmail);
              onLoginSuccess({
                id: "google_102",
                name: "Emergency First-Responder",
                email: demoEmail,
                familyId: "family_alpha",
              });
            }}
            className="w-full bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-xl py-2.5 text-xs text-slate-300 font-medium transition-colors flex items-center justify-center gap-2"
          >
            <span className="text-red-500 font-bold">G</span> Secure Sandbox Direct Sign In
          </button>
        </div>

        {/* Outer security accreditation notice */}
        <div className="mt-6 flex items-center justify-center gap-2 text-slate-500 text-xs">
          <HeartHandshake className="w-4 h-4 text-emerald-500" />
          <span>Local network active. Zero tracker sharing enabled.</span>
        </div>
      </div>
    </div>
  );
}

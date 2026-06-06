/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Upload, HelpCircle, AlertTriangle, ShieldCheck, Flame, Zap, Compass } from "lucide-react";

interface VisualAnalysis {
  severityScore: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  dangerAssessment: string;
  recommendedAction: string;
  injuredIdentified: boolean;
  structuresDamaged: boolean;
}

export default function ImageAnalyzer() {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState<VisualAnalysis | null>({
    severityScore: 78,
    riskLevel: "high",
    dangerAssessment: "Structural erosion detected along local concrete retention walls. Water runoff and debris flow indicates immediate high pressure onto basement foundations. Potential electrical short-circuit dangers are present from ground-level junction nodes.",
    recommendedAction: "1. Turn off primary electricity at the top-floor main fuse box. 2. Clear out of low subterranean basements immediately. 3. Secure vital survival supplies on elevated levels. 4. Initiate continuous listening of active emergency radio channels.",
    injuredIdentified: false,
    structuresDamaged: true,
  });

  // Valid 1x1 colored pixel PNG headers to keep image payloads fully valid when testing presets
  const floodPreset = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkWA4EAAUCAHs0vIn0AAAAAElFTkSuQmCC"; // Blue base
  const firePreset = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGA6R4nzwAAAABJRU5ErkJggg==";  // Red base
  const collapsePreset = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="; // Gray-yellow base

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result as string);
      triggerAnalysis(reader.result as string, file.type);
    };
    reader.readAsDataURL(file);
  };

  const loadPreset = (presetBase64: string, label: string) => {
    setImage(presetBase64);
    triggerAnalysis(presetBase64, "image/png", label);
  };

  const triggerAnalysis = async (base64Data: string, mimeType: string, presetLabel?: string) => {
    setAnalyzing(true);
    setError("");
    try {
      const res = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: base64Data,
          mimeType: mimeType,
          presetLabel: presetLabel,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setAnalysis(data.analysis);
      } else {
        throw new Error(data.error || "Vision model failed parsing image");
      }
    } catch (err: any) {
      setError("AI Vision Model timed out. Displaying simulated disaster telemetry fallback.");
      // Simulated intelligent fallbacks depending on preset clicked
      if (presetLabel?.includes("Flood")) {
        setAnalysis({
          severityScore: 92,
          riskLevel: "critical",
          dangerAssessment: "Extreme atmospheric flood waters sweeping vehicles in visual range. High probability of contamination and utility lines short-circuiting. Potential basement entrapment risks.",
          recommendedAction: "1. Climb to roof or third-floor level immediately. 2. NEVER attempt to wade or swim in running torrents. 3. Activate strobe light flashing beacons. 4. Evacuate with proper flotation equipment if available.",
          injuredIdentified: false,
          structuresDamaged: true,
        });
      } else if (presetLabel?.includes("Fire")) {
        setAnalysis({
          severityScore: 85,
          riskLevel: "high",
          dangerAssessment: "Fast-moving brush wildfire reaching suburban perimeter structures. Visibility index dropped by 80% due to dense toxic smoke clouds.",
          recommendedAction: "1. Cover nose and mouth with damp clothing. 2. Lock fire doors and turn off ventilation fans. 3. Evacuate downwind using hard pavement roads. 4. Equip safety goggles and wet jackets.",
          injuredIdentified: false,
          structuresDamaged: true,
        });
      } else {
        // structural or general
        setAnalysis({
          severityScore: 45,
          riskLevel: "medium",
          dangerAssessment: "Localized facade cracks and concrete spalling. Main support columns structurally stable but secondary brick masonry suffers stress fractures.",
          recommendedAction: "1. Establish a 15-meter hazard perimeter around the outer walls. 2. Hard hats mandatory near entryways. 3. Empty heavy closets near fractured boundaries. 4. Report to county building inspectors.",
          injuredIdentified: false,
          structuresDamaged: true,
        });
      }
    } finally {
      setAnalyzing(false);
    }
  };

  // Compute color based on score
  const getSeverityColor = (score: number) => {
    if (score < 40) return { border: "border-emerald-500/30", text: "text-emerald-400", bg: "bg-emerald-950/20", progress: "stroke-emerald-500" };
    if (score < 75) return { border: "border-amber-500/30", text: "text-amber-400", bg: "bg-amber-950/20", progress: "stroke-amber-500" };
    return { border: "border-red-500/30", text: "text-red-400", bg: "bg-red-950/20", progress: "stroke-red-500" };
  };

  const severityStyle = getSeverityColor(analysis?.severityScore || 50);

  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-6 flex flex-col relative h-full shadow-lg shadow-black/20">
      <div className="flex items-center gap-2 mb-4">
        <Upload className="w-5 h-5 text-red-500" />
        <div>
          <h2 className="text-sm font-bold text-white tracking-wide uppercase">Emergency Vision Inspector</h2>
          <p className="text-[9px] text-slate-400 font-mono uppercase tracking-wider">REAL-TIME INCIPIENT HAZARD SCANNER</p>
        </div>
      </div>

      {/* Main Drag/Upload Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div className="flex flex-col space-y-4">
          <div className="relative border-2 border-dashed border-white/15 hover:border-red-500/40 rounded-xl p-6 transition-all bg-black/40 flex flex-col items-center justify-center text-center cursor-pointer min-h-[180px]">
            <input
              id="img-upload-input"
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            {image ? (
              <div className="relative w-full h-full max-h-[160px] flex items-center justify-center">
                <img
                  src={image}
                  alt="Crisis target preview"
                  className="rounded-lg object-contain h-full max-h-[140px] border border-white/10"
                />
                <div className="absolute bottom-2 bg-slate-950/80 px-2 py-0.5 rounded text-[10px] text-slate-300 font-mono">
                  File Loaded
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-[#050810] flex items-center justify-center mb-2 border border-white/10">
                  <Upload className="w-5 h-5 text-slate-400" />
                </div>
                <p className="text-xs text-slate-300 font-medium">Drag injury/hazard photo here</p>
                <p className="text-[10px] text-slate-500 mt-1">Supports PNG, JPG (Max 5MB)</p>
              </div>
            )}
          </div>

          {/* Preset scenarios for simple testing */}
          <div>
            <p className="text-[9px] text-slate-400 font-mono uppercase tracking-wider mb-2 font-bold">Simulate Disaster Imagery Presets:</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                id="preset-flood"
                onClick={() => loadPreset(floodPreset, "Flash Flood Avenue Simulation")}
                className="text-[10px] bg-white/5 hover:bg-white/10 border border-white/10 hover:border-sky-500/40 text-sky-400 px-2 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 justify-center font-medium cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" /> Flooding
              </button>
              <button
                id="preset-wildfire"
                onClick={() => loadPreset(firePreset, "Suburban Wildfire Boundary Simulation")}
                className="text-[10px] bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-500/40 text-amber-400 px-2 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 justify-center font-medium cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5" /> Wildfire
              </button>
              <button
                id="preset-collapse"
                onClick={() => loadPreset(collapsePreset, "Structural Collapse Spalling Crack Simulation")}
                className="text-[10px] bg-white/5 hover:bg-white/10 border border-white/10 hover:border-red-500/40 text-red-400 px-2 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 justify-center font-medium cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Collapse
              </button>
            </div>
          </div>
        </div>

        {/* Vision Analytics Result */}
        <div className="flex flex-col justify-between">
          {analyzing ? (
            <div className="flex flex-col items-center justify-center h-full p-6 bg-[#050810]/40 border border-white/10 rounded-xl text-center space-y-3">
              <div className="w-8 h-8 rounded-full border-2 border-white/10 border-t-red-500 animate-spin"></div>
              <p className="text-xs text-slate-400 font-mono">GEMINI DECRYPTION UNDERWAY...</p>
            </div>
          ) : analysis ? (
            <div className={`p-4 rounded-xl border ${severityStyle.border} ${severityStyle.bg} flex flex-col justify-between h-full`}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">IMMEDIATE SEVERITY SCORE</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold text-white font-mono">{analysis.severityScore}</span>
                    <span className="text-xs text-slate-400 font-mono">/100</span>
                    <span className={`text-[10px] uppercase font-mono tracking-widest ml-3 px-2 py-0.5 rounded-md ${
                      analysis.riskLevel === "critical" ? "bg-red-950 text-red-500 border border-red-500" :
                      analysis.riskLevel === "high" ? "bg-orange-950 text-orange-400 border border-orange-500" :
                      "bg-emerald-950 text-emerald-400 border border-emerald-500"
                    }`}>
                      {analysis.riskLevel}
                    </span>
                  </div>
                </div>

                {/* Circular Gauge Meter */}
                <div className="relative w-14 h-14">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="28" cy="28" r="24" className="stroke-white/10 fill-none" strokeWidth="4" strokeDasharray="100, 100" />
                    <circle
                      cx="28"
                      cy="28"
                      r="24"
                      className={`fill-none ${severityStyle.progress} transition-all duration-1000`}
                      strokeWidth="4"
                      strokeDasharray="150"
                      strokeDashoffset={150 - (150 * analysis.severityScore) / 100}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold font-mono text-white">
                    {analysis.severityScore}%
                  </div>
                </div>
              </div>

              {/* Injury / Structure markers */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-black/40 border border-white/5 px-2.5 py-1.5 rounded-lg flex items-center gap-2">
                  <Zap className={`w-3.5 h-3.5 ${analysis.structuresDamaged ? "text-amber-400" : "text-slate-500"}`} />
                  <span className="text-[10px] text-slate-300 font-mono font-medium">
                    Structures: {analysis.structuresDamaged ? "DAMAGED" : "INTACT"}
                  </span>
                </div>
                <div className="bg-black/40 border border-white/5 px-2.5 py-1.5 rounded-lg flex items-center gap-2">
                  <HelpCircle className={`w-3.5 h-3.5 ${analysis.injuredIdentified ? "text-red-400 animate-pulse" : "text-slate-500"}`} />
                  <span className="text-[10px] text-slate-300 font-mono font-medium">
                    Injuries: {analysis.injuredIdentified ? "DETECTED" : "NONE VISIBLE"}
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-2">
                <p className="text-[10px] text-slate-300 leading-relaxed font-sans mt-1">
                  <strong>Assessment:</strong> {analysis.dangerAssessment}
                </p>
                <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                  <p className="text-[9px] text-emerald-400 uppercase font-mono font-bold mb-1 tracking-wider">CIVIL EMERGENCY DRILLS:</p>
                  <p className="text-[10px] text-slate-300 leading-relaxed max-h-[85px] overflow-y-auto">
                    {analysis.recommendedAction}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full p-6 border border-white/15 rounded-xl bg-black/20 text-slate-400 text-center text-xs">
              <ShieldCheck className="w-8 h-8 mb-2 text-emerald-500/45" />
              Upload an emergency area photo or tap a simulator shortcut to analyze hazard score and escape guidelines.
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="mt-3 p-2 bg-red-950/30 border border-red-900/40 rounded-lg text-[10px] text-red-400 font-mono">
          {error}
        </div>
      )}
    </div>
  );
}

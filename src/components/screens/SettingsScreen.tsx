import React, { useState } from 'react';
import { 
  Settings, 
  Sliders, 
  Cpu, 
  Database, 
  Download, 
  RotateCcw, 
  CheckCircle2, 
  Bell, 
  Shield, 
  Server, 
  ExternalLink,
  Code2
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

export const SettingsScreen: React.FC = () => {
  const { studentProfile, predictionResult, resetAllData } = useCareer();
  const [modelType, setModelType] = useState('v2.4_ensemble');
  const [mlEndpoint, setMlEndpoint] = useState('https://api.careerai.internal/v2/predict');
  const [dbConnString, setDbConnString] = useState('postgresql://db.placement-cell.edu:5432/campus_2025');
  const [pushNotifs, setPushNotifs] = useState(true);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [exportNotice, setExportNotice] = useState(false);
  const [saveSettingsNotice, setSaveSettingsNotice] = useState(false);

  const handleExportJson = () => {
    try {
      const backup = {
        profile: studentProfile,
        prediction: predictionResult,
        exportedAt: new Date().toISOString(),
        platform: 'CareerAI Smart Placement Intelligence Platform v2.4'
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `careerai_dossier_${studentProfile.name.toLowerCase().replace(/\s+/g, '_')}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) {
      console.error('Export failed:', e);
    }
    setExportNotice(true);
    setTimeout(() => setExportNotice(false), 2500);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSettingsNotice(true);
    setTimeout(() => setSaveSettingsNotice(false), 2000);
  };

  return (
    <div id="settings-screen" className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Settings & Model Configuration
            </h1>
            <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-400 border border-indigo-500/30">
              Enterprise Ready
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Configure machine learning model weights, connect external backend API endpoints, and manage data backups.
          </p>
        </div>

        {saveSettingsNotice && (
          <span className="flex items-center gap-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 px-3 py-1.5 text-xs font-semibold text-emerald-300 animate-in fade-in">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Settings Saved!
          </span>
        )}
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* ML Prediction Engine Model Selection */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Cpu className="h-4 w-4 text-indigo-400" />
              Machine Learning Model Pipeline
            </h2>
            <span className="text-xs font-mono text-emerald-400">Inference Latency: 1.4ms</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <label 
              onClick={() => setModelType('v2.4_ensemble')}
              className={`cursor-pointer rounded-xl border p-4 transition-all text-xs ${
                modelType === 'v2.4_ensemble'
                  ? 'border-indigo-500 bg-indigo-950/40 text-white font-semibold shadow-sm'
                  : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-slate-100">Ensemble v2.4 (Active)</span>
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Gradient-boosted decision trees + calibrated sigmoid curve. Trained on 85,000+ placement records.
              </p>
            </label>

            <label 
              onClick={() => setModelType('v3.0_neural')}
              className={`cursor-pointer rounded-xl border p-4 transition-all text-xs ${
                modelType === 'v3.0_neural'
                  ? 'border-indigo-500 bg-indigo-950/40 text-white font-semibold shadow-sm'
                  : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-slate-100">Deep Neural v3.0 (Beta)</span>
                <span className="h-2 w-2 rounded-full bg-amber-400" />
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Multi-layer perceptron incorporating natural language semantic embeddings from project descriptions.
              </p>
            </label>

            <label 
              onClick={() => setModelType('v1.2_linear')}
              className={`cursor-pointer rounded-xl border p-4 transition-all text-xs ${
                modelType === 'v1.2_linear'
                  ? 'border-indigo-500 bg-indigo-950/40 text-white font-semibold shadow-sm'
                  : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-slate-100">Linear Baseline v1.2</span>
                <span className="h-2 w-2 rounded-full bg-slate-500" />
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                High-interpretability weighted sum scoring for basic eligibility and college cutoff compliance.
              </p>
            </label>
          </div>
        </div>

        {/* Backend & Database Integration Hooks */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Server className="h-4 w-4 text-emerald-400" />
              Backend & Production DB Endpoints
            </h2>
            <span className="text-xs text-slate-400">Pluggable API Gateway Hooks</span>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <label className="text-slate-300 font-medium block mb-1">ML Inference API Endpoint</label>
              <input
                type="url"
                value={mlEndpoint}
                onChange={(e) => setMlEndpoint(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 font-mono text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Routes prediction requests when real backend service is connected.</span>
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Campus Placement Database URI (PostgreSQL / Cloud SQL)</label>
              <input
                type="text"
                value={dbConnString}
                onChange={(e) => setDbConnString(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 font-mono text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Encrypted connection for real-time company shortlist syncing.</span>
            </div>
          </div>
        </div>

        {/* Notifications & System Preferences */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-slate-800">
            <Bell className="h-4 w-4 text-amber-400" />
            Alerts & Preferences
          </h2>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between cursor-pointer p-2 rounded-lg hover:bg-slate-800/40">
              <div>
                <p className="font-semibold text-slate-200">Campus OA & Interview Deadlines</p>
                <p className="text-[11px] text-slate-400">Receive alert notifications 24 hours prior to scheduled rounds</p>
              </div>
              <input
                type="checkbox"
                checked={pushNotifs}
                onChange={(e) => setPushNotifs(e.target.checked)}
                className="h-4 w-4 rounded accent-indigo-500"
              />
            </label>
          </div>
        </div>

        {/* Data Portability & Reset Actions */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-slate-800">
            <Database className="h-4 w-4 text-violet-400" />
            Data Backup & Factory Reset
          </h2>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <button
              type="button"
              onClick={handleExportJson}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 font-medium text-slate-200 hover:bg-slate-700 transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Full Candidate JSON Dossier</span>
            </button>

            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-950/20 px-4 py-2 font-medium text-rose-400 hover:bg-rose-900/40 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset to Factory State</span>
            </button>
          </div>

          {exportNotice && (
            <p className="text-xs text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" /> JSON dossier downloaded successfully.
            </p>
          )}

          {showResetConfirm && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-4 text-xs space-y-2 text-rose-200 animate-in fade-in">
              <p className="font-bold">Are you sure you want to reset all data?</p>
              <p className="text-[11px] text-slate-300">
                This will clear local storage and reset Janhvi Rathore's profile, roadmap tasks, and interview applications to default values.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    resetAllData();
                    setShowResetConfirm(false);
                  }}
                  className="rounded bg-rose-600 px-3 py-1 font-bold text-white hover:bg-rose-500"
                >
                  Yes, Reset Everything
                </button>
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                  className="rounded bg-slate-800 px-3 py-1 text-slate-300 hover:bg-slate-700"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

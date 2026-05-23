"use client";

import { useAppStore } from "@/store/useAppStore";
import AdminDashboard from "@/components/admin/AdminDashboard";
import ClientPortal from "@/components/client/ClientPortal";

export default function Home() {
  const currentView = useAppStore((state) => state.currentView);
  const setCurrentView = useAppStore((state) => state.setCurrentView);

  return (
    <div className="relative min-h-screen bg-slate-50 w-full overflow-hidden flex flex-col">
      {/* Dev Toggle purely for transitioning between prototype views */}
      <div className="absolute top-0 right-0 z-50 p-2 bg-slate-900/10 backdrop-blur-sm rounded-bl-lg shadow flex items-center gap-2">
        <span className="text-xs font-semibold text-slate-700">View:</span>
        <button
          onClick={() => setCurrentView('admin')}
          className={`px-3 py-1 text-xs font-medium rounded transition-all ${currentView === 'admin' ? 'bg-cyan-600 text-white shadow' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
        >
          Desktop Admin
        </button>
        <button
          onClick={() => setCurrentView('client')}
          className={`px-3 py-1 text-xs font-medium rounded transition-all ${currentView === 'client' ? 'bg-blue-600 text-white shadow' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
        >
          Mobile Client
        </button>
      </div>

      {/* Main Render Area */}
      {currentView === 'admin' ? <AdminDashboard /> : <ClientPortal />}
    </div>
  );
}

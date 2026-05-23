import React from 'react';
import { TrendingUp, Smartphone, PiggyBank } from 'lucide-react';

export default function KPICards() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Recaudación del Mes */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <p className="text-sm font-medium text-slate-500 mb-1">Recaudación del Mes</p>
                        <h3 className="text-3xl font-bold text-slate-800">₡4,500,000</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                        <TrendingUp size={24} />
                    </div>
                </div>
                <div className="flex items-center">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-700">
                        +15%
                    </span>
                    <span className="text-xs text-slate-400 ml-2">vs mes anterior</span>
                </div>
                <div className="absolute -bottom-4 -right-4 text-emerald-500/5 group-hover:scale-110 transition-transform">
                    <TrendingUp size={100} />
                </div>
            </div>

            {/* Lecturas Sincronizadas Hoy */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                    <div className="w-full">
                        <div className="flex justify-between items-center mb-1">
                            <p className="text-sm font-medium text-slate-500">Lecturas Sincronizadas Hoy</p>
                            <div className="flex items-center space-x-1 border border-blue-200 bg-blue-50 px-2 py-0.5 rounded text-[10px] font-bold text-blue-600">
                                <Smartphone size={10} />
                                <span>APP MÓVIL</span>
                            </div>
                        </div>
                        <div className="flex items-baseline space-x-2">
                            <h3 className="text-3xl font-bold text-slate-800">145</h3>
                            <span className="text-sm font-medium text-slate-400">/ 200</span>
                        </div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-100 rounded-full h-2.5 mt-2">
                    <div className="bg-blue-600 h-2.5 rounded-full w-[72.5%] relative overflow-hidden">
                        <div className="absolute inset-0 bg-white/20 -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]" />
                    </div>
                </div>
            </div>

            {/* Ahorro vs Sistema Anterior */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <p className="text-sm font-medium text-slate-500 mb-1">Ahorro vs Sist. Anterior</p>
                        <h3 className="text-3xl font-bold text-cyan-500">₡10,000</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-cyan-50 flex items-center justify-center text-cyan-500">
                        <PiggyBank size={24} />
                    </div>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                    Reducción en costos operativos y papelería
                </p>
                <div className="absolute -bottom-4 -right-4 text-cyan-500/5 group-hover:scale-110 transition-transform">
                    <PiggyBank size={100} />
                </div>
            </div>
        </div>
    );
}

import React from 'react';
import { Home, FileText, Droplets, HeadphonesIcon } from 'lucide-react';

interface BottomNavProps {
    activeTab: 'inicio' | 'facturas' | 'consumo' | 'soporte';
    setActiveTab: (tab: 'inicio' | 'facturas' | 'consumo' | 'soporte') => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
    return (
        <div className="absolute bottom-0 inset-x-0 h-20 bg-white border-t border-slate-100 flex items-center justify-around px-2 z-40 rounded-b-3xl">
            <button
                onClick={() => setActiveTab('inicio')}
                className={`flex flex-col items-center justify-center w-16 h-full transition-colors group ${activeTab === 'inicio' ? 'text-cyan-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
                <div className="relative">
                    <Home size={22} className="mb-1" />
                    {activeTab === 'inicio' && (
                        <span className="absolute -top-1 -right-1 flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                        </span>
                    )}
                </div>
                <span className="text-[10px] font-bold">Inicio</span>
            </button>

            <button
                onClick={() => setActiveTab('facturas')}
                className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${activeTab === 'facturas' ? 'text-cyan-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
                <FileText size={22} className="mb-1" />
                <span className={`text-[10px] font-medium ${activeTab === 'facturas' ? 'font-bold' : ''}`}>Facturas</span>
            </button>

            <button
                onClick={() => setActiveTab('consumo')}
                className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${activeTab === 'consumo' ? 'text-cyan-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
                <Droplets size={22} className="mb-1" />
                <span className={`text-[10px] font-medium ${activeTab === 'consumo' ? 'font-bold' : ''}`}>Consumo</span>
            </button>

            <button
                onClick={() => setActiveTab('soporte')}
                className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${activeTab === 'soporte' ? 'text-cyan-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
                <HeadphonesIcon size={22} className="mb-1" />
                <span className={`text-[10px] font-medium ${activeTab === 'soporte' ? 'font-bold' : ''}`}>Soporte</span>
            </button>
        </div>
    );
}

import React from 'react';
import { Droplet } from 'lucide-react';

export default function ClientHeader() {
    return (
        <div className="flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex flex-col">
                <div className="flex items-center space-x-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600">
                        <Droplet size={18} />
                    </div>
                    <span className="text-sm font-bold text-slate-800 tracking-tight">ASADA Parcelas de Quebrada Azul</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 leading-tight">Hola, Juan Pérez</h2>
                <p className="text-xs text-slate-500 mt-0.5 max-w-[200px] truncate">
                    PAJA #1042 - Quebrada Azul
                </p>
            </div>

            {/* User Avatar */}
            <div className="relative shrink-0">
                <img
                    src="https://api.dicebear.com/7.x/notionists/svg?seed=Juan"
                    alt="Avatar"
                    className="w-12 h-12 rounded-full border-2 border-white shadow-sm bg-slate-200"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
            </div>
        </div>
    );
}

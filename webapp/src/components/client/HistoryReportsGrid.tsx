import React from 'react';
import { FileClock, FileSearch } from 'lucide-react';

interface HistoryReportsGridProps {
    onAction: (tab: 'facturas' | 'consumo') => void;
}

export default function HistoryReportsGrid({ onAction }: HistoryReportsGridProps) {
    return (
        <div className="grid grid-cols-2 gap-4 animate-in fade-in duration-500 delay-500">
            <button
                onClick={() => onAction('facturas')}
                className="flex flex-col items-center justify-center p-5 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-300 group"
            >
                <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 mb-3 group-hover:bg-cyan-50 group-hover:text-cyan-600 transition-colors">
                    <FileClock size={24} />
                </div>
                <span className="text-sm font-bold text-slate-800">Historial</span>
                <span className="text-xs text-slate-500 mt-1">Ver pagos pasados</span>
            </button>

            <button
                onClick={() => onAction('consumo')}
                className="flex flex-col items-center justify-center p-5 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-300 group"
            >
                <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <FileSearch size={24} />
                </div>
                <span className="text-sm font-bold text-slate-800">Reportes</span>
                <span className="text-xs text-slate-500 mt-1">Generar estados</span>
            </button>
        </div>
    );
}

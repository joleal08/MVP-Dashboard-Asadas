import React, { useState } from 'react';
import { Target, FileText, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

const mockSectors = [
    { id: 1, name: 'Quebrada Azul Centro', total: 450, read: 450, pending: 0, status: 'ready' },
    { id: 2, name: 'San Luis', total: 120, read: 120, pending: 0, status: 'ready' },
    { id: 3, name: 'Arenal', total: 310, read: 305, pending: 5, status: 'warning' },
    { id: 4, name: 'El Silencio', total: 185, read: 185, pending: 0, status: 'ready' },
];

export default function FacturacionModule() {
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleProcess = () => {
        setIsProcessing(true);
        let current = 0;
        const interval = setInterval(() => {
            current += 10;
            setProgress(current);
            if (current >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    setIsProcessing(false);
                    setProgress(0);
                    alert('¡Facturación completada con éxito!');
                }, 500);
            }
        }, 300);
    };

    return (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-blue-700 to-cyan-600 rounded-2xl p-6 md:p-8 text-white shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <FileText size={120} />
                </div>
                <div className="relative z-10">
                    <h2 className="text-2xl font-bold mb-2">Ciclo de Facturación: Marzo 2026</h2>
                    <p className="text-blue-100 max-w-xl mb-6">
                        El sistema está listo para procesar los cobros. Asegúrese de que las lecturas de la App Operativa hayan sido sincronizadas completamente antes de emitir.
                    </p>
                    <button
                        onClick={handleProcess}
                        disabled={isProcessing}
                        className="bg-white text-blue-700 px-6 py-3 rounded-lg font-bold shadow-lg hover:bg-blue-50 transition-all flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isProcessing ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Procesando facturas ({progress}%)
                            </>
                        ) : (
                            <>
                                <Target className="mr-2" size={20} /> Emitir Facturas Masivas
                            </>
                        )}
                    </button>

                    {isProcessing && (
                        <div className="mt-4 max-w-md bg-blue-900/40 rounded-full h-2 overflow-hidden">
                            <div
                                className="bg-emerald-400 h-full transition-all duration-300 ease-out"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Sectors Readiness */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-800">Estado de Lecturas por Sector</h3>
                </div>
                <div className="p-0">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                                <th className="px-6 py-4">Sector</th>
                                <th className="px-6 py-4 text-center">Total Abonados</th>
                                <th className="px-6 py-4 text-center">Lecturas Sinc.</th>
                                <th className="px-6 py-4 text-center">Pendientes</th>
                                <th className="px-6 py-4 text-right">Estado Ruteo</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                            {mockSectors.map((sector) => (
                                <tr key={sector.id} className="hover:bg-slate-50 transition-colors duration-200">
                                    <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-800">{sector.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center text-slate-600">{sector.total}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center text-slate-600">{sector.read}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center">
                                        <span className={`font-bold ${sector.pending > 0 ? 'text-orange-500' : 'text-slate-400'}`}>
                                            {sector.pending}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right">
                                        {sector.status === 'ready' ? (
                                            <span className="inline-flex items-center text-emerald-600 font-bold text-xs bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                                                <CheckCircle2 size={12} className="mr-1" /> Completo
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center text-orange-600 font-bold text-xs bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100">
                                                <AlertCircle size={12} className="mr-1" /> Incompleto
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

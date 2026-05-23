import React from 'react';
import { Smartphone, UploadCloud, CheckCircle2, History } from 'lucide-react';

const mockReadings = [
    { id: '1042', name: 'Juan Pérez Fonseca', prev: 1452, current: 1466, diff: 14, date: 'Hoy, 08:30 AM', sync: true },
    { id: '0891', name: 'María Campos T.', prev: 890, current: 901, diff: 11, date: 'Hoy, 09:15 AM', sync: true },
    { id: '2105', name: 'Carlos Rodríguez', prev: 3210, current: 3238, diff: 28, date: 'Ayer, 14:20 PM', sync: true },
    { id: '0434', name: 'Ferretería El Bosque', prev: 5500, current: 5545, diff: 45, date: 'Pendiente', sync: false },
];

export default function AppOperativaModule() {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-300">
            <div className="px-6 py-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h3 className="text-lg font-bold text-slate-800 flex items-center">
                        <Smartphone className="mr-2 text-blue-600" size={20} />
                        Lecturas de App Operativa
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">Sincronización en tiempo real con el app de campo</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors flex items-center">
                        <History size={16} className="mr-2" />
                        Historial
                    </button>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm flex items-center">
                        <UploadCloud size={16} className="mr-2" />
                        Sincronizar Datos
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                            <th className="px-6 py-4">Abonado</th>
                            <th className="px-6 py-4 text-center">Lectura Anterior</th>
                            <th className="px-6 py-4 text-center">Lectura Actual</th>
                            <th className="px-6 py-4 text-center">Consumo (m³)</th>
                            <th className="px-6 py-4 text-right">Estado Sinc.</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                        {mockReadings.map((reading, i) => (
                            <tr key={i} className="hover:bg-slate-50 transition-colors duration-200">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="font-bold text-slate-800">{reading.name}</div>
                                    <div className="text-xs text-slate-500">Paja #{reading.id}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <span className="text-slate-500 font-mono">{reading.prev}</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <span className={`font-mono font-bold ${reading.sync ? 'text-blue-600' : 'text-slate-400'}`}>
                                        {reading.sync ? reading.current : '---'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <div className="inline-flex items-center justify-center min-w-[3rem] px-2 py-1 rounded-md bg-slate-100 font-bold text-slate-700">
                                        {reading.sync ? `+${reading.diff}` : '-'}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                    <div className="flex flex-col items-end justify-center">
                                        {reading.sync ? (
                                            <>
                                                <span className="inline-flex items-center text-emerald-600 font-bold text-xs bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                                                    <CheckCircle2 size={12} className="mr-1" />
                                                    Sincronizado
                                                </span>
                                                <span className="text-[10px] text-slate-400 mt-1">{reading.date}</span>
                                            </>
                                        ) : (
                                            <span className="inline-flex items-center text-slate-500 font-bold text-xs bg-slate-100 px-2.5 py-1 rounded-full">
                                                Pendiente Toma
                                            </span>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

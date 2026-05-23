import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Filter, Calendar, MapPin, Download } from 'lucide-react';

const mockData = [
    { client: 'Juan P.', consumo: 14, sector: 'El Centro' },
    { client: 'María C.', consumo: 11, sector: 'El Centro' },
    { client: 'Carlos R.', consumo: 28, sector: 'El Silencio' },
    { client: 'Ferr. Bosque', consumo: 45, sector: 'El Centro' },
    { client: 'Ana M.', consumo: 18, sector: 'El Silencio' },
    { client: 'Luis G.', consumo: 22, sector: 'El Silencio' },
];

export default function ReportesModule() {
    const [sectorFilter, setSectorFilter] = useState('Todos');
    const [dateFilter, setDateFilter] = useState('2026-03');

    const filteredData = mockData.filter(item =>
        sectorFilter === 'Todos' || item.sector === sectorFilter
    );

    return (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">

            {/* Filter Bar */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-center w-full">
                <div className="flex items-center gap-2 text-slate-800 font-bold">
                    <Filter className="text-cyan-600" size={20} />
                    Filtros de Reporte
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar className="h-4 w-4 text-slate-400" />
                        </div>
                        <input
                            type="month"
                            value={dateFilter}
                            onChange={(e) => setDateFilter(e.target.value)}
                            className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 w-full"
                        />
                    </div>

                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <MapPin className="h-4 w-4 text-slate-400" />
                        </div>
                        <select
                            value={sectorFilter}
                            onChange={(e) => setSectorFilter(e.target.value)}
                            className="pl-10 pr-8 py-2 border border-slate-200 rounded-lg text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-white w-full sm:w-48"
                        >
                            <option value="Todos">Todos los sectores</option>
                            <option value="El Centro">El Centro</option>
                            <option value="El Silencio">El Silencio</option>
                        </select>
                    </div>

                    <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center">
                        <Download size={16} className="mr-2" />
                        Exportar CSV
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chart Section */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Consumo por Abonado (m³) - {sectorFilter}</h3>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={filteredData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis
                                    dataKey="client"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b', fontSize: 12 }}
                                />
                                <Tooltip
                                    cursor={{ fill: '#f1f5f9' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                <Bar dataKey="consumo" name="Consumo (m³)" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Data Table / Summary Sidebar */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
                    <div className="px-6 py-5 border-b border-slate-100">
                        <h3 className="text-lg font-bold text-slate-800">Detalle de Registros</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        <ul className="divide-y divide-slate-100">
                            {filteredData.map((item, idx) => (
                                <li key={idx} className="p-4 hover:bg-slate-50 flex justify-between items-center">
                                    <div>
                                        <p className="font-bold text-slate-800 text-sm">{item.client}</p>
                                        <p className="text-xs text-slate-500">{item.sector}</p>
                                    </div>
                                    <div className="bg-cyan-50 text-cyan-700 font-mono font-bold px-2 py-1 rounded text-sm">
                                        {item.consumo} m³
                                    </div>
                                </li>
                            ))}
                            {filteredData.length === 0 && (
                                <li className="p-8 text-center text-slate-500">
                                    No hay datos para estos filtros.
                                </li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>

        </div>
    );
}

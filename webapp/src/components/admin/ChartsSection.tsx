'use client';
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Server, Satellite, AlertTriangle, CheckCircle2 } from 'lucide-react';

const data = [
    { name: 'Ene', Consumo: 12000, Pagos: 11500 },
    { name: 'Feb', Consumo: 11000, Pagos: 10800 },
    { name: 'Mar', Consumo: 13000, Pagos: 12500 },
    { name: 'Abr', Consumo: 14000, Pagos: 13800 },
    { name: 'May', Consumo: 15500, Pagos: 14200 },
    { name: 'Jun', Consumo: 14500, Pagos: 15000 },
];

export default function ChartsSection() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart - 2/3 width */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 w-full min-w-0">
                <h3 className="text-lg font-bold text-slate-800 mb-6">Consumo (m³) vs Ingresos (₡)</h3>
                <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={data}
                            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                            <YAxis yAxisId="left" orientation="left" stroke="#cbd5e1" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={-10} />
                            <YAxis yAxisId="right" orientation="right" stroke="#cbd5e1" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={10} />
                            <Tooltip
                                cursor={{ fill: '#f8fafc' }}
                                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="circle" />
                            <Bar yAxisId="left" dataKey="Consumo" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Consumo Facturado" />
                            <Bar yAxisId="right" dataKey="Pagos" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Pagos Recibidos" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* System Status - 1/3 width */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
                    Estado del Sistema
                </h3>

                <ul className="space-y-5">
                    {/* Servidor TILOPAY */}
                    <li className="flex justify-between items-center group p-3 hover:bg-slate-50 rounded-xl transition-colors">
                        <div className="flex items-center space-x-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                <Server size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-800">Servidor TILOPAY</p>
                                <p className="text-xs text-slate-500">Pasarela de Pagos</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-1.5 text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full text-xs font-bold border border-blue-100">
                            <CheckCircle2 size={14} />
                            <span>Online</span>
                        </div>
                    </li>

                    {/* Concentradores GPS */}
                    <li className="flex justify-between items-center group p-3 hover:bg-slate-50 rounded-xl transition-colors">
                        <div className="flex items-center space-x-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                                <Satellite size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-800">Concentradores GPS</p>
                                <p className="text-xs text-slate-500">Lectura Remota</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-1.5 text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full text-xs font-bold border border-emerald-100">
                            <CheckCircle2 size={14} />
                            <span>4/4 Activos</span>
                        </div>
                    </li>

                    {/* Abonados en Mora */}
                    <li className="flex justify-between items-center group p-3 hover:bg-slate-50 rounded-xl transition-colors">
                        <div className="flex items-center space-x-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                                <AlertTriangle size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-800">Abonados en Mora</p>
                                <p className="text-xs text-slate-500">Vencimiento &gt; 30 días</p>
                            </div>
                        </div>
                        <div className="flex items-center text-orange-600 font-bold bg-orange-50 px-3 py-1 rounded-full text-sm border border-orange-100">
                            12
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    );
}

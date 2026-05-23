'use client';
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { Droplets } from 'lucide-react';

const data = [
    { name: 'Feb', consumo: 15.2 },
    { name: 'Mar', consumo: 13.8 },
    { name: 'Abr', consumo: 14.2 },
];

export default function ConsumptionChart() {
    return (
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 animate-in fade-in duration-500 delay-300">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-cyan-50 flex items-center justify-center text-cyan-600">
                        <Droplets size={16} />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-800">Consumo de Agua</h3>
                        <p className="text-xs font-medium text-slate-500">14.2 m³ avg</p>
                    </div>
                </div>
                <span className="text-[10px] font-bold text-cyan-700 bg-cyan-100 px-2 py-1 rounded-md">
                    Últimos 3 meses
                </span>
            </div>

            <div className="h-32 w-full mt-2">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px', padding: '8px' }}
                            itemStyle={{ color: '#0284c7', fontWeight: 'bold' }}
                            formatter={(value) => [`${value} m³`, 'Consumo']}
                            labelStyle={{ color: '#64748b', marginBottom: '4px' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="consumo"
                            stroke="#0ea5e9"
                            strokeWidth={3}
                            dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                            activeDot={{ r: 6, strokeWidth: 0, fill: '#0284c7' }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

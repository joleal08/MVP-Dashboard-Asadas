import React from 'react';
import { CreditCard, Wallet } from 'lucide-react';

const mockPayments = [
    { id: '1042', name: 'Juan Pérez Fonseca', amount: '₡12,500', date: 'Hoy, 14:32', method: 'Visa', status: 'Pagado' },
    { id: '0891', name: 'María Campos T.', amount: '₡8,300', date: 'Hoy, 11:15', method: 'MasterCard', status: 'Pagado' },
    { id: '2105', name: 'Carlos Rodríguez', amount: '₡24,000', date: 'Ayer, 16:40', method: 'Visa', status: 'Pagado' },
    { id: '0434', name: 'Ferretería El Bosque', amount: '₡45,200', date: 'Ayer, 09:12', method: 'Transferencia', status: 'Pagado' },
    { id: '1128', name: 'Ana Salazar M.', amount: '₡10,100', date: '10/05/2026', method: 'MasterCard', status: 'Pagado' },
];

export default function DataTable() {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">Últimos Pagos Recibidos (Vía Tilopay)</h3>
                <button className="text-sm font-medium text-cyan-600 hover:text-cyan-700 transition-colors">
                    Ver todos
                </button>
            </div>

            <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                            <th className="px-6 py-4">ID Abonado</th>
                            <th className="px-6 py-4">Nombre</th>
                            <th className="px-6 py-4">Monto</th>
                            <th className="px-6 py-4">Fecha</th>
                            <th className="px-6 py-4">Método</th>
                            <th className="px-6 py-4 text-right">Estado</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                        {mockPayments.map((payment, i) => (
                            <tr
                                key={i}
                                className="hover:bg-slate-50/80 transition-colors duration-200 group"
                            >
                                <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-700">
                                    #{payment.id}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-slate-800">
                                    {payment.name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap font-bold text-slate-700">
                                    {payment.amount}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-slate-500">
                                    {payment.date}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center text-slate-600">
                                        {payment.method === 'Visa' || payment.method === 'MasterCard'
                                            ? <CreditCard size={16} className="mr-2 text-slate-400" />
                                            : <Wallet size={16} className="mr-2 text-slate-400" />
                                        }
                                        {payment.method}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-600 border border-emerald-200 shadow-sm group-hover:bg-emerald-500 group-hover:text-white transition-all">
                                        {payment.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

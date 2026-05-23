import React from 'react';
import { User, Droplet, MapPin, Phone } from 'lucide-react';

const mockClients = [
    { id: '1042', name: 'Juan Pérez Fonseca', location: 'Quebrada Azul Centro', phone: '8845-1234', status: 'Al día', consumption: '14 m³' },
    { id: '0891', name: 'María Campos T.', location: 'Barrio El Carmen', phone: '2695-8877', status: 'Al día', consumption: '11 m³' },
    { id: '2105', name: 'Carlos Rodríguez', location: 'San Luis', phone: '8911-2233', status: 'Mora', consumption: '28 m³' },
    { id: '0434', name: 'Ferretería El Bosque', location: 'Quebrada Azul Sur', phone: '2695-1000', status: 'Al día', consumption: '45 m³' },
];

export default function ClientesModule() {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-300">
            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Directorio de Clientes</h3>
                    <p className="text-sm text-slate-500">Gestione los abonados al sistema de acueducto</p>
                </div>
                <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">
                    + Nuevo Cliente
                </button>
            </div>

            <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                            <th className="px-6 py-4">Abonado</th>
                            <th className="px-6 py-4">Ubicación</th>
                            <th className="px-6 py-4">Contacto</th>
                            <th className="px-6 py-4 text-center">Consumo Prom.</th>
                            <th className="px-6 py-4 text-right">Estado</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                        {mockClients.map((client, i) => (
                            <tr key={i} className="hover:bg-slate-50 transition-colors duration-200 group">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-cyan-100 group-hover:text-cyan-600 transition-colors mr-3">
                                            <User size={18} />
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-800">{client.name}</div>
                                            <div className="text-xs text-slate-500">Paja #{client.id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                                    <div className="flex items-center">
                                        <MapPin size={14} className="mr-1.5 text-slate-400" />
                                        {client.location}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                                    <div className="flex items-center">
                                        <Phone size={14} className="mr-1.5 text-slate-400" />
                                        {client.phone}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <div className="flex items-center justify-center text-cyan-600 font-medium bg-cyan-50 px-2 py-1 rounded-md inline-flex">
                                        <Droplet size={14} className="mr-1" />
                                        {client.consumption}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${client.status === 'Al día'
                                            ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                                            : 'bg-orange-50 text-orange-600 border-orange-200'
                                        }`}>
                                        {client.status}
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

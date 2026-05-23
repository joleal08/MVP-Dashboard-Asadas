import React, { useState } from 'react';
import { User, Bell, Shield, Database, Save, CreditCard, Laptop } from 'lucide-react';

export default function AjustesModule() {
    const [activeSegment, setActiveSegment] = useState('perfil');

    const segments = [
        { id: 'perfil', name: 'Perfil del Administrador', icon: <User size={18} /> },
        { id: 'sistema', name: 'Preferencias del Sistema', icon: <Laptop size={18} /> },
        { id: 'facturacion', name: 'Pasarela de Pagos', icon: <CreditCard size={18} /> },
        { id: 'notificaciones', name: 'Notificaciones', icon: <Bell size={18} /> },
        { id: 'seguridad', name: 'Seguridad y Respaldos', icon: <Shield size={18} /> },
    ];

    return (
        <div className="animate-in fade-in zoom-in-95 duration-300">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col md:flex-row min-h-[600px]">

                {/* Settings Sidebar */}
                <div className="w-full md:w-64 bg-slate-50 border-r border-slate-100 flex-shrink-0">
                    <div className="p-6 border-b border-slate-100">
                        <h3 className="text-lg font-bold text-slate-800">Cofiguración</h3>
                        <p className="text-sm text-slate-500">Gestione los ajustes del sistema</p>
                    </div>
                    <div className="p-3 space-y-1">
                        {segments.map((segment) => (
                            <button
                                key={segment.id}
                                onClick={() => setActiveSegment(segment.id)}
                                className={`w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${activeSegment === segment.id
                                        ? 'bg-white text-cyan-700 shadow-sm border border-slate-100'
                                        : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900'
                                    }`}
                            >
                                <div className={`mr-3 ${activeSegment === segment.id ? 'text-cyan-600' : 'text-slate-400'}`}>
                                    {segment.icon}
                                </div>
                                {segment.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Settings Content */}
                <div className="flex-1 p-6 md:p-10">
                    <div className="max-w-3xl">
                        {activeSegment === 'perfil' && (
                            <div className="space-y-6 animate-in fade-in">
                                <div>
                                    <h4 className="text-xl font-bold text-slate-800 mb-1">Perfil del Administrador</h4>
                                    <p className="text-sm text-slate-500 mb-6">Actualice la información de su cuenta y correo electrónico.</p>
                                </div>

                                <div className="flex items-center space-x-6 mb-8">
                                    <div className="h-24 w-24 rounded-full bg-slate-200 border-4 border-white shadow-md flex items-center justify-center text-slate-400">
                                        <User size={40} />
                                    </div>
                                    <div>
                                        <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
                                            Cambiar Fotografía
                                        </button>
                                        <p className="text-xs text-slate-400 mt-2">Formatos permitidos: JPG, PNG, GIF. Máx 2MB.</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Nombre Completo</label>
                                        <input type="text" defaultValue="Administrador Asada" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50 focus:bg-white transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Dirección de Correo</label>
                                        <input type="email" defaultValue="admin@asadaparcelasdequebradaazul.com" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50 focus:bg-white transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Teléfono</label>
                                        <input type="tel" defaultValue="+506 2695-1234" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50 focus:bg-white transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Cargo</label>
                                        <input type="text" defaultValue="Gestor Administrativo" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50 focus:bg-white transition-colors" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeSegment === 'sistema' && (
                            <div className="space-y-6 animate-in fade-in">
                                <div>
                                    <h4 className="text-xl font-bold text-slate-800 mb-1">Preferencias del Sistema</h4>
                                    <p className="text-sm text-slate-500 mb-6">Ajuste la configuración general de la plataforma operativa.</p>
                                </div>

                                <div className="space-y-5">
                                    <div className="flex items-center justify-between p-4 border border-slate-100 rounded-xl">
                                        <div>
                                            <h5 className="font-bold text-slate-800 text-sm">Cobro por Mora (Intereses)</h5>
                                            <p className="text-xs text-slate-500 mt-1">Aplica cobro automático del 2% a partir de la fecha de corte.</p>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" defaultChecked className="sr-only peer" />
                                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                                        </label>
                                    </div>

                                    <div className="flex items-center justify-between p-4 border border-slate-100 rounded-xl">
                                        <div>
                                            <h5 className="font-bold text-slate-800 text-sm">Moneda Principal</h5>
                                            <p className="text-xs text-slate-500 mt-1">Colones Costarricenses (CRC - ₡).</p>
                                        </div>
                                        <select className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                                            <option>CRC (₡)</option>
                                            <option>USD ($)</option>
                                        </select>
                                    </div>

                                    <div className="flex items-center justify-between p-4 border border-slate-100 rounded-xl">
                                        <div>
                                            <h5 className="font-bold text-slate-800 text-sm">Formato de Fecha</h5>
                                            <p className="text-xs text-slate-500 mt-1">Elige cómo se presentan las fechas en reportes.</p>
                                        </div>
                                        <select className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                                            <option>DD/MM/YYYY</option>
                                            <option>MM/DD/YYYY</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Placeholder for other empty tabs for the sake of the prototype */}
                        {['facturacion', 'notificaciones', 'seguridad'].includes(activeSegment) && (
                            <div className="h-full flex flex-col items-center justify-center p-12 text-center animate-in fade-in">
                                <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
                                    <Database size={28} />
                                </div>
                                <h4 className="text-lg font-bold text-slate-800 mb-2">Módulo en Desarrollo</h4>
                                <p className="text-slate-500 text-sm max-w-sm">
                                    Esta sección de ajustes de <strong>{activeSegment}</strong> está siendo preparada para el siguiente release de la plataforma.
                                </p>
                            </div>
                        )}

                        <div className="mt-10 pt-6 border-t border-slate-100 flex justify-end">
                            <button className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white font-medium rounded-lg transition-colors shadow-sm flex items-center disabled:opacity-50">
                                <Save size={18} className="mr-2" />
                                Guardar Cambios
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

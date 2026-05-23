import React from 'react';
import { Droplet, Home, Users, FileText, Crosshair, BarChart3, Settings, HeadphonesIcon } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) {
    const menuItems = [
        { id: 'inicio', name: 'Inicio', icon: <Home size={20} /> },
        { id: 'clientes', name: 'Clientes', icon: <Users size={20} /> },
        { id: 'facturacion', name: 'Facturación Masiva', icon: <FileText size={20} /> },
        { id: 'app', name: 'App Operativa', icon: <Crosshair size={20} /> },
        { id: 'reportes', name: 'Reportes', icon: <BarChart3 size={20} /> },
        { id: 'ajustes', name: 'Ajustes', icon: <Settings size={20} /> },
    ];

    return (
        <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full hidden md:flex shrink-0">
            {/* Logo Area */}
            <div className="h-16 flex items-center px-6 border-b border-slate-800">
                <Droplet className="text-cyan-500 mr-3" size={24} />
                <span className="text-white font-bold text-lg tracking-tight">ASADA PARCELAS DE QUEBRADA AZUL</span>
            </div>

            {/* Main Menu */}
            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1 px-3">
                    {menuItems.map((item) => (
                        <li key={item.id}>
                            <button
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full flex items-center px-3 py-2.5 rounded-lg transition-all duration-300 group
                  ${activeTab === item.id
                                        ? 'bg-cyan-600/10 text-cyan-400 font-medium'
                                        : 'hover:bg-slate-800 hover:text-white'
                                    }
                `}
                            >
                                <span className={`mr-3 ${activeTab === item.id ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                                    {item.icon}
                                </span>
                                {item.name}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Footer Support Button */}
            <div className="p-4 border-t border-slate-800">
                <button className="flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-white transition-all duration-300">
                    <HeadphonesIcon size={18} className="mr-2" />
                    Contactar Soporte
                </button>
            </div>
        </aside>
    );
}

import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import HeroBanner from './HeroBanner';
import KPICards from './KPICards';
import ChartsSection from './ChartsSection';
import DataTable from './DataTable';
import ClientesModule from './ClientesModule';
import AppOperativaModule from './AppOperativaModule';
import FacturacionModule from './FacturacionModule';
import ReportesModule from './ReportesModule';
import AjustesModule from './AjustesModule';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('inicio');

    return (
        <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
            {/* Sidebar */}
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
                <TopBar />

                <main className="flex-1 p-6 lg:p-8 space-y-6">
                    {activeTab === 'inicio' && (
                        <>
                            <HeroBanner />
                            <KPICards />
                            <ChartsSection />
                            <DataTable />
                        </>
                    )}

                    {activeTab === 'clientes' && <ClientesModule />}

                    {activeTab === 'app' && <AppOperativaModule />}

                    {activeTab === 'facturacion' && <FacturacionModule />}

                    {activeTab === 'reportes' && <ReportesModule />}

                    {activeTab === 'ajustes' && <AjustesModule />}

                    {/* Fallback for other inexistent route if somehow it happens */}
                    {!['inicio', 'clientes', 'app', 'facturacion', 'reportes', 'ajustes'].includes(activeTab) && (
                        <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
                            <p className="text-slate-500">Pestaña no encontrada...</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

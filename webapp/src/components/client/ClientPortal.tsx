import React, { useState } from 'react';
import ClientHeader from './ClientHeader';
import PaymentCard from './PaymentCard';
import ActionButtons from './ActionButtons';
import ConsumptionChart from './ConsumptionChart';
import HistoryReportsGrid from './HistoryReportsGrid';
import BottomNav from './BottomNav';
import { FacturasView, ConsumoView, SoporteView, PagoView } from './ClientViews';

export default function ClientPortal() {
    const [activeTab, setActiveTab] = useState<'inicio' | 'facturas' | 'consumo' | 'soporte' | 'pago'>('inicio');

    const handleJumpToTab = (tab: 'inicio' | 'facturas' | 'consumo' | 'soporte' | 'pago') => {
        setActiveTab(tab);
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-100 p-4 sm:p-8">
            {/* Smartphone Simulator Container */}
            <div className="relative w-full max-w-[400px] h-[800px] max-h-[90vh] bg-slate-50 rounded-[2.5rem] shadow-2xl border-[8px] border-slate-800 overflow-hidden flex flex-col">
                {/* Safe Area Top for Mobile Mockup */}
                <div className="absolute top-0 inset-x-0 h-6 bg-transparent z-40 flex justify-center pointer-events-none">
                    <div className="w-1/3 h-4 bg-slate-800 rounded-b-xl"></div>
                </div>

                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto pt-8 pb-20 flex flex-col no-scrollbar relative">
                    {activeTab === 'inicio' && (
                        <div className="px-5 space-y-6">
                            <ClientHeader />
                            <PaymentCard />
                            <ActionButtons onPayAction={() => handleJumpToTab('pago')} />
                            <ConsumptionChart />
                            <HistoryReportsGrid onAction={handleJumpToTab} />
                        </div>
                    )}

                    {activeTab === 'facturas' && <FacturasView onBack={() => setActiveTab('inicio')} />}
                    {activeTab === 'consumo' && <ConsumoView onBack={() => setActiveTab('inicio')} />}
                    {activeTab === 'soporte' && <SoporteView onBack={() => setActiveTab('inicio')} />}
                    {activeTab === 'pago' && <PagoView onBack={() => setActiveTab('inicio')} />}
                </div>

                {/* Fixed Bottom Navigation (hide on payment view) */}
                {activeTab !== 'pago' && (
                    <BottomNav
                        activeTab={activeTab as 'inicio' | 'facturas' | 'consumo' | 'soporte'}
                        setActiveTab={setActiveTab as React.Dispatch<React.SetStateAction<'inicio' | 'facturas' | 'consumo' | 'soporte'>>}
                    />
                )}
            </div>
        </div>
    );
}

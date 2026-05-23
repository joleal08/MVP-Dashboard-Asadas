import React from 'react';
import { Calendar, AlertCircle } from 'lucide-react';

export default function PaymentCard() {
    return (
        <div className="bg-blue-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden animate-in zoom-in-95 duration-500 delay-100">
            {/* Decorative background circles */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-800 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-800 rounded-full blur-2xl"></div>

            <div className="relative z-10 flex flex-col items-center justify-center text-center">
                <p className="text-blue-200 text-sm font-medium mb-2 opacity-90">MONTO TOTAL A PAGAR</p>
                <div className="flex items-baseline space-x-1 mb-6">
                    <span className="text-5xl font-bold tracking-tighter">₡12,500</span>
                </div>

                <div className="flex items-center space-x-2 bg-blue-800/50 backdrop-blur-md px-4 py-2 rounded-full border border-blue-700/50">
                    <Calendar size={16} className="text-blue-300" />
                    <span className="text-sm font-medium text-blue-100">Vence el: 15/05/2026</span>
                </div>

                {/* Status Badge */}
                <div className="mt-4 flex items-center text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-full border border-emerald-400/20">
                    <AlertCircle size={14} className="mr-1.5" />
                    <span>¡Factura al día!</span>
                </div>
            </div>
        </div>
    );
}

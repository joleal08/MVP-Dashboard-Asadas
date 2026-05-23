'use client';
import React, { useState } from 'react';
import { Play, CheckCircle } from 'lucide-react';

export default function HeroBanner() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div className="relative rounded-2xl overflow-hidden shadow-sm">
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-700" />

                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20" />
                <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl" />

                {/* Content */}
                <div className="relative px-8 py-10 sm:px-12 sm:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="max-w-2xl">
                        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                            Generar Facturación Mensual
                        </h1>
                        <p className="text-cyan-100 text-base sm:text-lg">
                            Procesa lecturas y genera facturas para todos los abonados con 1 solo click.
                        </p>
                    </div>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-blue-700 bg-white rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                    >
                        <div className="absolute inset-0 rounded-xl bg-white animate-pulse opacity-20 group-hover:opacity-40" />
                        <Play size={20} className="mr-2" />
                        <span>INICIAR PROCESO</span>
                    </button>
                </div>
            </div>

            {/* Confirmation Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 mb-4">
                            <CheckCircle size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">¿Confirmar Proceso?</h3>
                        <p className="text-slate-500 mb-6">
                            ¿Desea cruzar los datos de las lecturas GPS con el sistema de cobro y generar todas las facturas del mes actual?
                        </p>
                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={() => {
                                    // Mock processing
                                    alert("Procesando facturación...");
                                    setIsModalOpen(false);
                                }}
                                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm"
                            >
                                Confirmar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

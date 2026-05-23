import React from 'react';
import { ArrowLeft, Download, CheckCircle2, FileText, Droplets, Clock, AlertCircle } from 'lucide-react';

interface SubViewProps {
    onBack: () => void;
}

export function FacturasView({ onBack }: SubViewProps) {
    const facturas = [
        { mes: 'Febrero 2026', monto: '₡14,500', estado: 'pagado', fecha: '28/02/2026' },
        { mes: 'Enero 2026', monto: '₡12,300', estado: 'pagado', fecha: '30/01/2026' },
        { mes: 'Diciembre 2025', monto: '₡15,800', estado: 'pagado', fecha: '28/12/2025' },
        { mes: 'Noviembre 2025', monto: '₡11,900', estado: 'pagado', fecha: '30/11/2025' },
    ];

    return (
        <div className="animate-in slide-in-from-right-8 fade-in duration-300 bg-slate-50 min-h-full pb-24">
            <div className="bg-white px-5 pt-8 pb-4 flex items-center sticky top-0 z-10 shadow-sm">
                <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors">
                    <ArrowLeft size={24} className="text-slate-700" />
                </button>
                <h2 className="text-lg font-bold text-slate-800 ml-2">Mis Facturas</h2>
            </div>

            <div className="p-5 space-y-4">
                {facturas.map((fac, i) => (
                    <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-3">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-cyan-50 flex items-center justify-center text-cyan-600">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800">{fac.mes}</h4>
                                    <p className="text-xs text-slate-500">Pagado el {fac.fecha}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-slate-800">{fac.monto}</p>
                                <div className="flex items-center text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full mt-1">
                                    <CheckCircle2 size={10} className="mr-1" /> PAGADO
                                </div>
                            </div>
                        </div>

                        <button className="w-full flex items-center justify-center py-2.5 text-sm font-medium text-cyan-700 bg-cyan-50 rounded-xl hover:bg-cyan-100 transition-colors">
                            <Download size={16} className="mr-2" />
                            Descargar Comprobante
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function ConsumoView({ onBack }: SubViewProps) {
    const consumos = [
        { mes: 'Febrero', lectura: 1466, consumo: 14 },
        { mes: 'Enero', lectura: 1452, consumo: 12 },
        { mes: 'Diciembre', lectura: 1440, consumo: 16 },
        { mes: 'Noviembre', lectura: 1424, consumo: 11 },
    ];

    return (
        <div className="animate-in slide-in-from-right-8 fade-in duration-300 bg-slate-50 min-h-full pb-24">
            <div className="bg-white px-5 pt-8 pb-4 flex items-center sticky top-0 z-10 shadow-sm">
                <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors">
                    <ArrowLeft size={24} className="text-slate-700" />
                </button>
                <h2 className="text-lg font-bold text-slate-800 ml-2">Detalle de Consumo</h2>
            </div>

            <div className="p-5">
                <div className="bg-blue-600 rounded-3xl p-5 text-white mb-6 relative overflow-hidden shadow-md shadow-blue-600/20">
                    <div className="absolute -right-4 -top-4 opacity-10">
                        <Droplets size={120} />
                    </div>
                    <div className="relative z-10">
                        <p className="text-blue-200 text-sm font-medium">Consumo Promedio</p>
                        <div className="flex items-end mt-1 mb-4">
                            <span className="text-4xl font-black">13.2</span>
                            <span className="text-blue-200 ml-1 mb-1 font-medium">m³/mes</span>
                        </div>
                        <p className="text-xs text-blue-100">Su consumo está dentro del rango ideal (menos de 15 m³).</p>
                    </div>
                </div>

                <h3 className="font-bold text-slate-800 mb-4 px-1">Registros de Lectura</h3>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    {consumos.map((c, i) => (
                        <div key={i} className={`flex justify-between items-center p-4 ${i !== consumos.length - 1 ? 'border-b border-slate-50' : ''}`}>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-slate-50 flex justify-center items-center text-slate-500 font-bold border border-slate-100">
                                    {c.mes.substring(0, 3)}
                                </div>
                                <div>
                                    <p className="font-bold text-slate-800 text-sm">{c.mes}</p>
                                    <p className="text-xs text-slate-500 font-mono">Lec: {c.lectura}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-cyan-600">{c.consumo} m³</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function SoporteView({ onBack }: SubViewProps) {
    return (
        <div className="animate-in slide-in-from-right-8 fade-in duration-300 bg-slate-50 min-h-full pb-24">
            <div className="bg-white px-5 pt-8 pb-4 flex items-center sticky top-0 z-10 shadow-sm">
                <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors">
                    <ArrowLeft size={24} className="text-slate-700" />
                </button>
                <h2 className="text-lg font-bold text-slate-800 ml-2">Centro de Soporte</h2>
            </div>

            <div className="p-5 space-y-4">

                <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 text-center">
                    <div className="w-16 h-16 bg-cyan-50 rounded-full flex items-center justify-center text-cyan-600 mx-auto mb-4">
                        <Clock size={32} />
                    </div>
                    <h3 className="font-bold text-slate-800 mb-2">Horario de Atención</h3>
                    <p className="text-sm text-slate-500">Lunes a Viernes<br />8:00 AM - 4:00 PM</p>
                </div>

                <div className="space-y-3">
                    <button className="w-full bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:border-cyan-200 transition-colors text-left flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex justify-center items-center shrink-0">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-800 text-sm">Llamar a Oficina</h4>
                            <p className="text-xs text-slate-500 mt-0.5">2695-1010</p>
                        </div>
                    </button>

                    <button className="w-full bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:border-cyan-200 transition-colors text-left flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex justify-center items-center shrink-0">
                            <AlertCircle size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-800 text-sm">Reportar Avería</h4>
                            <p className="text-xs text-slate-500 mt-0.5">Fugas, falta de agua o medidor dañado.</p>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
}

export function PagoView({ onBack }: SubViewProps) {
    const [isProcessing, setIsProcessing] = React.useState(false);

    const handlePay = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            alert('¡Transacción aprobada con Tilopay!\nSu recibo ha sido pagado exitosamente.');
            onBack();
        }, 2500);
    };

    return (
        <div className="animate-in slide-in-from-right-8 fade-in duration-300 bg-slate-50 min-h-full pb-24 flex flex-col items-center">
            <div className="bg-white px-5 pt-8 pb-4 flex items-center w-full sticky top-0 z-10 shadow-sm">
                <button onClick={onBack} disabled={isProcessing} className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors disabled:opacity-50">
                    <ArrowLeft size={24} className="text-slate-700" />
                </button>
                <div className="flex-1 flex justify-center items-center">
                    <span className="font-black text-xl tracking-tight text-blue-700 italic pr-6 h-6 leading-6">tilopay</span>
                </div>
            </div>

            <div className="p-5 w-full flex-1">
                <div className="text-center mb-6 mt-4">
                    <p className="text-sm text-slate-500 font-medium mb-1">Total a pagar</p>
                    <h2 className="text-4xl font-black text-slate-800">₡14,500</h2>
                    <p className="text-xs text-slate-400 mt-2">ASADA Parcelas de Quebrada Azul - Febrero 2026</p>
                </div>

                <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-200 mb-6">
                    <h3 className="font-bold text-slate-800 text-sm mb-4">Detalles de la Tarjeta</h3>

                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-slate-600 ml-1">Número de Tarjeta</label>
                            <input
                                type="text"
                                placeholder="Ej. 4000 1234 5678 9010"
                                className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="text-xs font-bold text-slate-600 ml-1">Vencimiento</label>
                                <input
                                    type="text"
                                    placeholder="MM/YY"
                                    className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                />
                            </div>
                            <div className="flex-1">
                                <label className="text-xs font-bold text-slate-600 ml-1">CVC / CVV</label>
                                <input
                                    type="password"
                                    placeholder="123"
                                    maxLength={4}
                                    className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-600 ml-1">Nombre en la tarjeta</label>
                            <input
                                type="text"
                                placeholder="Ej. Juan Pérez"
                                className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                        </div>
                    </div>
                </div>

                <button
                    onClick={handlePay}
                    disabled={isProcessing}
                    className="w-full py-4 rounded-2xl font-bold text-white shadow-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 transition-all flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isProcessing ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Procesando Pago Seguro...
                        </>
                    ) : 'Confirmar Pago de ₡14,500'}
                </button>

                <p className="text-center text-[10px] text-slate-400 mt-4 flex items-center justify-center">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                    Transacción cifrada punto a punto
                </p>
            </div>
        </div>
    );
}

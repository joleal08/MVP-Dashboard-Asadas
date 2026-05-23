'use client';
import React, { useState } from 'react';
import { CreditCard, Download, Loader2 } from 'lucide-react';

interface ActionButtonsProps {
    onPayAction: () => void;
}

export default function ActionButtons({ onPayAction }: ActionButtonsProps) {
    const [isDownloading, setIsDownloading] = useState(false);

    const handleDownload = () => {
        setIsDownloading(true);
        setTimeout(() => {
            setIsDownloading(false);

            const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Factura ASADA Parcelas de Quebrada Azul</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #334155; line-height: 1.5; padding: 40px; max-width: 800px; margin: 0 auto; }
        .header { display: flex; justify-content: space-between; border-bottom: 2px solid #0891b2; padding-bottom: 20px; margin-bottom: 30px; }
        .logo-area h1 { margin: 0; color: #0891b2; font-size: 24px; }
        .logo-area p { margin: 5px 0 0 0; font-size: 14px; color: #64748b; }
        .invoice-details { text-align: right; }
        .invoice-details h2 { margin: 0; font-size: 20px; color: #0f172a; }
        .grid { display: flex; justify-content: space-between; margin-bottom: 40px; }
        .box { background: #f8fafc; padding: 20px; border-radius: 8px; width: 45%; }
        .box h3 { margin-top: 0; font-size: 14px; text-transform: uppercase; color: #64748b; margin-bottom: 10px; }
        .box p { margin: 5px 0; font-size: 14px; font-weight: 500; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
        th { text-align: left; padding: 12px; border-bottom: 1px solid #cbd5e1; color: #64748b; font-size: 12px; text-transform: uppercase; }
        td { padding: 15px 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
        .right { text-align: right; }
        .center { text-align: center; }
        .total-row td { background: #f8fafc; font-weight: bold; font-size: 18px; color: #0f172a; border-bottom: none; }
        .footer { margin-top: 50px; text-align: center; color: #94a3b8; font-size: 12px; border-top: 1px solid #e2e8f0; padding-top: 20px; }
    </style>
</head>
<body>
    <div class="header">
        <div class="logo-area">
            <h1>ASADA Parcelas de Quebrada Azul</h1>
            <p>Servicio de Acueducto Rural<br>Quebrada Azul</p>
        </div>
        <div class="invoice-details">
            <h2>FACTURA ELECTRÓNICA</h2>
            <p><b>No. </b> FAC-2026-02-1456</p>
            <p><b>Fecha de Emisión:</b> 28/02/2026</p>
            <p><b>Fecha de Vencimiento:</b> 15/03/2026</p>
        </div>
    </div>

    <div class="grid">
        <div class="box">
            <h3>Facturar a:</h3>
            <p>Juan Pérez</p>
            <p>Identificación: 1-1234-5678</p>
            <p>Dirección: Frente al Parque Central</p>
            <p>Teléfono: 8888-8888</p>
        </div>
        <div class="box">
            <h3>Detalles del Servicio:</h3>
            <p>Número de Paja: 1042</p>
            <p>Tarifa: Residencial</p>
            <p>Estado: Al Día</p>
        </div>
    </div>

    <table>
        <thead>
            <tr>
                <th>Descripción</th>
                <th class="center">Lectura Ant.</th>
                <th class="center">Lectura Act.</th>
                <th class="center">Consumo (m³)</th>
                <th class="right">Monto</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Consumo de Agua - Febrero 2026</td>
                <td class="center">1452</td>
                <td class="center">1466</td>
                <td class="center">14</td>
                <td class="right">₡11,500.00</td>
            </tr>
            <tr>
                <td>Cuota Fija (Mantenimiento de Red)</td>
                <td class="center">-</td>
                <td class="center">-</td>
                <td class="center">-</td>
                <td class="right">₡3,000.00</td>
            </tr>
            <tr class="total-row">
                <td colspan="4" class="right">Total a Pagar</td>
                <td class="right">₡14,500.00</td>
            </tr>
        </tbody>
    </table>

    <div class="footer">
        <p>Este es un comprobante electrónico válido digitalmente. Documento generado por el Portal de Cliente de ASADA Parcelas de Quebrada Azul.</p>
        <p>Si tiene alguna duda sobre esta factura, contáctenos al teléfono 2695-1010 o al correo soporte@asadaparcelasdequebradaazul.com</p>
    </div>
</body>
</html>
            `;

            const blob = new Blob([htmlContent], { type: 'text/html' });
            const url = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;
            a.download = 'Factura_ASADA_1042_Feb2026.html';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

        }, 1500);
    }

    return (
        <div className="flex flex-col space-y-3 animate-in slide-in-from-bottom-4 fade-in duration-500 delay-200">
            <button
                onClick={onPayAction}
                disabled={isDownloading}
                className={`relative flex items-center justify-center w-full py-4 px-6 rounded-2xl font-bold text-white shadow-lg transition-all duration-300 overflow-hidden group
          ${isDownloading
                        ? 'bg-blue-500 cursor-wait'
                        : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-cyan-500/25 hover:-translate-y-0.5 active:translate-y-0'
                    }`}
            >
                {/* Shimmer effect when not processing */}
                {!isDownloading && (
                    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                )}

                <CreditCard size={20} className="mr-2" />
                <span>Pagar ahora con Tilopay</span>
            </button>

            <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="flex items-center justify-center w-full py-4 px-6 rounded-2xl font-semibold text-slate-700 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 hover:text-slate-900 transition-all duration-300 active:bg-slate-100 disabled:opacity-50"
            >
                {isDownloading ? (
                    <>
                        <Loader2 className="animate-spin mr-2 text-slate-500" size={20} />
                        <span>Generando PDF...</span>
                    </>
                ) : (
                    <>
                        <Download size={20} className="mr-2 text-slate-500" />
                        <span>Descargar Factura PDF</span>
                    </>
                )}
            </button>
        </div>
    );
}

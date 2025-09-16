
import React, { useState, useCallback } from 'react';
import { RAW_BOUNCE_SAMPLES } from '../constants';
import { processRawBounce } from '../services/bounceProcessor';
import { BounceEmail } from '../types';
import { LoadingSpinner, ProcessingIcon } from './icons';

interface ProcessingViewProps {
    onProcessNewBounce: (newBounce: BounceEmail) => void;
}

// Keep track of the index of the last used sample to avoid repeats
let sampleIndex = 0;

const ProcessingView: React.FC<ProcessingViewProps> = ({ onProcessNewBounce }) => {
    const [log, setLog] = useState<string[]>(['Registro de procesamiento listo.']);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleProcessClick = useCallback(() => {
        setIsProcessing(true);
        setLog(prev => ['Iniciando simulación...', ...prev]);

        // Simulate network delay for fetching email
        setTimeout(() => {
            const rawEmail = RAW_BOUNCE_SAMPLES[sampleIndex];
            sampleIndex = (sampleIndex + 1) % RAW_BOUNCE_SAMPLES.length; // Cycle through samples
            
            setLog(prev => [`Simulando recepción de nuevo reporte de rebote...`, ...prev]);
            setLog(prev => [`------- INICIO REPORTE -------`, ...prev]);
            rawEmail.split('\n').forEach(line => {
                 setLog(prev => [`${line}`, ...prev]);
            });
            setLog(prev => [`-------- FIN REPORTE --------`, ...prev]);


            // Simulate processing time
            setTimeout(() => {
                setLog(prev => ['Analizando reporte...', ...prev]);
                const newBounce = processRawBounce(rawEmail);
                
                onProcessNewBounce(newBounce);
                setLog(prev => [`Clasificado como: ${newBounce.type} para ${newBounce.recipient}`, ...prev]);
                setLog(prev => [`✔ Proceso completado. Datos actualizados en el dashboard y lista de supresión.`, ...prev]);
                setIsProcessing(false);
            }, 700);

        }, 500);

    }, [onProcessNewBounce]);

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-2">Procesamiento de Rebotes</h1>
            <p className="text-slate-400 mb-6 max-w-3xl">
                Esta sección simula el proceso de un servicio automatizado que monitorea un buzón de correo,
                recupera los informes de rebote, los analiza y los clasifica para tomar acciones.
            </p>
            
            <button
                onClick={handleProcessClick}
                disabled={isProcessing}
                className="flex items-center justify-center px-6 py-3 bg-sky-600 text-white font-semibold rounded-lg shadow-md hover:bg-sky-700 disabled:bg-slate-500 disabled:cursor-not-allowed transition-colors"
            >
                {isProcessing ? <LoadingSpinner /> : <ProcessingIcon className="h-5 w-5 mr-2" />}
                {isProcessing ? 'Procesando...' : 'Simular y Procesar Nuevos Rebotes'}
            </button>

            <div className="mt-8 bg-slate-800 rounded-xl shadow-lg">
                <div className="p-4 border-b border-slate-700">
                    <h3 className="text-lg font-semibold text-white">Registro de Actividad</h3>
                </div>
                <div className="p-6 h-96 overflow-y-auto flex flex-col-reverse font-mono text-sm text-slate-300">
                    <div>
                        {log.map((entry, index) => (
                            <p key={index} className={`whitespace-pre-wrap ${entry.startsWith('✔') ? 'text-green-400' : ''}`}>
                                <span className="text-slate-500 mr-2">{log.length - index}</span>{entry}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProcessingView;

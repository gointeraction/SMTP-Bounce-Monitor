import React, { useState, useCallback } from 'react';
import { generateSmtpGuide } from '../services/geminiService';
import { LoadingSpinner } from './icons';

const ConfigurationGuide: React.FC = () => {
  const [guide, setGuide] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGenerateGuide = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setGuide('');
    try {
      const result = await generateSmtpGuide();
      setGuide(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const formattedGuide = guide.split('\n').map((line, index) => {
    if (line.startsWith('**') && line.endsWith('**')) {
      // FIX: Use replace with a global regex instead of replaceAll for broader compatibility.
      return <h2 key={index} className="text-2xl font-bold text-sky-400 mt-6 mb-3">{line.replace(/\*\*/g, '')}</h2>;
    }
    if (line.startsWith('* **') && line.endsWith('**')) {
       return <h3 key={index} className="text-xl font-semibold text-white mt-4 mb-2">{line.replace('* **', '').replace('**','')}</h3>;
    }
    if (line.trim().startsWith('*')) {
      return <li key={index} className="ml-6 list-disc">{line.substring(1).trim()}</li>;
    }
    if (line.trim() === '') {
        return <br key={index} />;
    }
    return <p key={index} className="mb-4">{line}</p>;
  });


  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-2">Guía de Configuración de Servidor SMTP</h1>
      <p className="text-slate-400 mb-6">
        Obtenga una guía detallada y generada por IA sobre las mejores prácticas para configurar su servidor y servicio de monitoreo.
      </p>
      
      {!guide && (
         <button
            onClick={handleGenerateGuide}
            disabled={isLoading}
            className="flex items-center justify-center px-6 py-3 bg-sky-600 text-white font-semibold rounded-lg shadow-md hover:bg-sky-700 disabled:bg-slate-500 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? <LoadingSpinner /> : null}
            {isLoading ? 'Generando guía...' : 'Generar Guía con IA'}
          </button>
      )}

      {error && <p className="mt-4 text-red-400">Error: {error}</p>}

      {guide && (
        <div className="mt-8 bg-slate-800 p-8 rounded-xl shadow-lg prose prose-invert max-w-none prose-p:text-slate-300 prose-headings:text-white prose-strong:text-sky-400 prose-li:text-slate-300">
           {formattedGuide}
        </div>
      )}
    </div>
  );
};

export default ConfigurationGuide;

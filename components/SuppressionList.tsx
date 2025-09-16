
import React, { useMemo } from 'react';
import { BounceEmail } from '../types';

interface SuppressionListProps {
  bounces: BounceEmail[];
  onReactivate: (emailId: string) => void;
}

const SuppressionList: React.FC<SuppressionListProps> = ({ bounces, onReactivate }) => {
  const suppressedEmails = useMemo(() => {
    return bounces.filter(b => b.suppressed);
  }, [bounces]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-2">Lista de Supresión</h1>
      <p className="text-slate-400 mb-6 max-w-3xl">
        Esta lista contiene direcciones de correo electrónico que han sido bloqueadas automáticamente para futuros envíos,
        principalmente debido a rebotes duros o quejas de spam. Prevenir envíos a estas direcciones es
        crucial para mantener una buena reputación como remitente.
      </p>

      <div className="bg-slate-800 p-4 rounded-xl shadow-lg mt-8">
        <h3 className="text-lg font-semibold text-white mb-4 px-2">
          Correos Suprimidos ({suppressedEmails.length})
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-slate-400">
            <thead className="text-xs text-slate-300 uppercase bg-slate-700/50">
              <tr>
                <th scope="col" className="px-6 py-3">Destinatario</th>
                <th scope="col" className="px-6 py-3">Motivo de Supresión</th>
                <th scope="col" className="px-6 py-3">Fecha de Supresión</th>
                <th scope="col" className="px-6 py-3 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {suppressedEmails.length > 0 ? (
                suppressedEmails.map((email) => (
                  <tr key={email.id} className="bg-slate-800 border-b border-slate-700 hover:bg-slate-700/50">
                    <td className="px-6 py-4 font-medium text-slate-200 whitespace-nowrap">
                      {email.recipient}
                    </td>
                    <td className="px-6 py-4 max-w-sm truncate" title={email.reason}>
                      {email.reason}
                    </td>
                    <td className="px-6 py-4">
                      {new Date(email.timestamp).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => onReactivate(email.id)}
                        className="font-medium text-sky-400 hover:text-sky-300"
                        aria-label={`Reactivar ${email.recipient}`}
                      >
                        Reactivar
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-slate-500">
                    No hay correos en la lista de supresión.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SuppressionList;

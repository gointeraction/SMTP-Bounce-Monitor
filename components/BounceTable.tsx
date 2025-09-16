
import React, { useState, useMemo } from 'react';
import { BounceEmail, BounceType } from '../types';

interface BounceTableProps {
  bounces: BounceEmail[];
}

const BounceTypePill: React.FC<{ type: BounceType }> = ({ type }) => {
  const typeStyles: Record<BounceType, string> = {
    [BounceType.Hard]: 'bg-red-500/20 text-red-400',
    [BounceType.Soft]: 'bg-orange-500/20 text-orange-400',
    [BounceType.SpamComplaint]: 'bg-yellow-500/20 text-yellow-400',
    [BounceType.Autoresponder]: 'bg-green-500/20 text-green-400',
    [BounceType.Unknown]: 'bg-slate-500/20 text-slate-400',
  };

  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${typeStyles[type]}`}>
      {type}
    </span>
  );
};

const BounceTable: React.FC<BounceTableProps> = ({ bounces }) => {
  const [activeFilter, setActiveFilter] = useState<BounceType | 'All'>('All');

  const filteredBounces = useMemo(() => {
    if (activeFilter === 'All') {
      return bounces;
    }
    return bounces.filter((bounce) => bounce.type === activeFilter);
  }, [bounces, activeFilter]);

  const filterOptions: (BounceType | 'All')[] = ['All', ...Object.values(BounceType)];

  return (
    <div className="bg-slate-800 p-4 rounded-xl shadow-lg mt-8">
      <div className="flex flex-wrap justify-between items-center mb-4 px-2 gap-4">
        <h3 className="text-lg font-semibold text-white">Registros de Rebotes Recientes</h3>
        <div className="flex items-center space-x-2 flex-wrap">
            {filterOptions.map(option => (
                 <button
                 key={option}
                 onClick={() => setActiveFilter(option)}
                 className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                   activeFilter === option
                     ? 'bg-sky-600 text-white'
                     : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                 }`}
               >
                 {option === 'All' ? 'Todos' : option}
               </button>
            ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-400">
          <thead className="text-xs text-slate-300 uppercase bg-slate-700/50">
            <tr>
              <th scope="col" className="px-6 py-3">
                Destinatario
              </th>
              <th scope="col" className="px-6 py-3">
                Tipo
              </th>
              <th scope="col" className="px-6 py-3">
                Proveedor
              </th>
              <th scope="col" className="px-6 py-3">
                Motivo
              </th>
              <th scope="col" className="px-6 py-3">
                Fecha
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredBounces.length > 0 ? (
              filteredBounces.map((bounce) => (
              <tr key={bounce.id} className="bg-slate-800 border-b border-slate-700 hover:bg-slate-700/50">
                <td className="px-6 py-4 font-medium text-slate-200 whitespace-nowrap">
                  {bounce.recipient}
                </td>
                <td className="px-6 py-4">
                  <BounceTypePill type={bounce.type} />
                </td>
                <td className="px-6 py-4 font-mono text-xs">
                  {bounce.provider}
                </td>
                <td className="px-6 py-4 max-w-sm truncate" title={bounce.reason}>
                  {bounce.reason}
                </td>
                <td className="px-6 py-4">
                  {new Date(bounce.timestamp).toLocaleString()}
                </td>
              </tr>
              ))
            ) : (
                <tr>
                    <td colSpan={5} className="text-center py-8 text-slate-500">
                        No hay registros que coincidan con el filtro.
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BounceTable;
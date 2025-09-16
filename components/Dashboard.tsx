
import React, { useMemo } from 'react';
import { BounceType, BounceEmail } from '../types';
import StatCard from './StatCard';
import BounceChart from './BounceChart';
import BounceTable from './BounceTable';
import ProviderChart from './ProviderChart';
import { HardBounceIcon, SoftBounceIcon, SuppressionIcon, TotalIcon } from './icons';

interface DashboardProps {
    bounces: BounceEmail[];
}

const Dashboard: React.FC<DashboardProps> = ({ bounces }) => {
    const stats = useMemo(() => {
        const total = bounces.length;
        const hard = bounces.filter(b => b.type === BounceType.Hard).length;
        const soft = bounces.filter(b => b.type === BounceType.Soft).length;
        const suppressed = bounces.filter(b => b.suppressed).length;
        return { total, hard, soft, suppressed };
    }, [bounces]);

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-6">Dashboard de Rebotes</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    icon={<TotalIcon className="h-6 w-6 text-white" />}
                    title="Total de Rebotes"
                    value={stats.total}
                    color="bg-sky-500"
                />
                <StatCard
                    icon={<HardBounceIcon className="h-6 w-6 text-white" />}
                    title="Rebotes Duros"
                    value={stats.hard}
                    color="bg-red-500"
                />
                <StatCard
                    icon={<SoftBounceIcon className="h-6 w-6 text-white" />}
                    title="Rebotes Suaves"
                    value={stats.soft}
                    color="bg-orange-500"
                />
                <StatCard
                    icon={<SuppressionIcon className="h-6 w-6 text-white" />}
                    title="Lista de Supresión"
                    value={stats.suppressed}
                    color="bg-slate-500"
                />
            </div>
            
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                 <BounceChart data={bounces} />
                 <ProviderChart data={bounces} />
            </div>

            <BounceTable bounces={bounces} />
        </div>
    );
};

export default Dashboard;
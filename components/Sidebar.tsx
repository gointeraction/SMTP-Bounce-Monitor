
import React from 'react';
import { View } from '../types';
import { DashboardIcon, GuideIcon, SuppressionIcon, ProcessingIcon, DocumentationIcon } from './icons';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const NavItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
    const activeClasses = 'bg-slate-700 text-white';
    const inactiveClasses = 'text-slate-400 hover:bg-slate-700 hover:text-white';
    return (
        <li
            onClick={onClick}
            className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
        >
            {icon}
            <span className="ml-3 font-medium">{label}</span>
        </li>
    );
};


const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  return (
    <aside className="w-64 bg-slate-800 p-4 flex flex-col">
      <div className="flex items-center mb-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <h1 className="text-xl font-bold text-white ml-2">SMTP Monitor</h1>
      </div>
      <nav>
        <ul>
          <NavItem 
            icon={<DashboardIcon className="h-6 w-6" />}
            label="Dashboard"
            isActive={currentView === View.DASHBOARD}
            onClick={() => setCurrentView(View.DASHBOARD)}
          />
           <NavItem 
            icon={<ProcessingIcon className="h-6 w-6" />}
            label="Procesamiento"
            isActive={currentView === View.PROCESSING}
            onClick={() => setCurrentView(View.PROCESSING)}
          />
          <NavItem 
            icon={<SuppressionIcon className="h-6 w-6" />}
            label="Lista de Supresión"
            isActive={currentView === View.SUPPRESSION_LIST}
            onClick={() => setCurrentView(View.SUPPRESSION_LIST)}
          />
          <NavItem 
            icon={<GuideIcon className="h-6 w-6" />}
            label="Guía de Configuración"
            isActive={currentView === View.CONFIGURATION}
            onClick={() => setCurrentView(View.CONFIGURATION)}
          />
          <NavItem 
            icon={<DocumentationIcon className="h-6 w-6" />}
            label="Documentación"
            isActive={currentView === View.DOCUMENTATION}
            onClick={() => setCurrentView(View.DOCUMENTATION)}
          />
        </ul>
      </nav>
      <div className="mt-auto text-center text-xs text-slate-500">
        <p>Potenciado por Gemini</p>
        <p>&copy; 2023</p>
      </div>
    </aside>
  );
};

export default Sidebar;
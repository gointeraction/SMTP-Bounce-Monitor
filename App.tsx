
import React, { useState, useCallback, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ConfigurationGuide from './components/ConfigurationGuide';
import SuppressionList from './components/SuppressionList';
import ProcessingView from './components/ProcessingView';
import Documentation from './components/Documentation';
import { View, BounceEmail, BounceType } from './types';
import { MOCK_BOUNCES } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [bouncedEmails, setBouncedEmails] = useState<BounceEmail[]>(
    MOCK_BOUNCES.map(b => ({ ...b, suppressed: b.type === BounceType.Hard }))
  );

  const handleReactivate = useCallback((emailId: string) => {
    setBouncedEmails(prev =>
      prev.map(b => (b.id === emailId ? { ...b, suppressed: false } : b))
    );
  }, []);

  const handleProcessNewBounce = useCallback((newBounce: BounceEmail) => {
    setBouncedEmails(prev => [...prev, newBounce]);
  }, []);

  const renderView = useCallback(() => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard bounces={bouncedEmails} />;
      case View.CONFIGURATION:
        return <ConfigurationGuide />;
      case View.SUPPRESSION_LIST:
        return <SuppressionList bounces={bouncedEmails} onReactivate={handleReactivate} />;
      case View.PROCESSING:
        return <ProcessingView onProcessNewBounce={handleProcessNewBounce} />;
      case View.DOCUMENTATION:
        return <Documentation />;
      default:
        return <Dashboard bounces={bouncedEmails} />;
    }
  }, [currentView, bouncedEmails, handleReactivate, handleProcessNewBounce]);

  return (
    <div className="flex h-screen bg-slate-900 font-sans">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-1 overflow-y-auto p-8">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PassportOverview } from './PassportOverview';
import { PassportPageView } from './PassportPageView';
import { getStartTourPage } from '../data/tourData';

interface DigitalPassportEngineProps {
  user: any;
  initialPageNumber?: string | null;
  onNavigateToHub: () => void;
  onNavigateToDirectory: () => void;
  onNavigateToProfile: (memberId: string) => void;
  onLogout?: () => void;
}

export const DigitalPassportEngine: React.FC<DigitalPassportEngineProps> = ({
  user,
  initialPageNumber,
  onNavigateToHub,
  onNavigateToDirectory,
  onNavigateToProfile,
  onLogout,
}) => {
  // Real clock ticking state
  const [realNowMs, setRealNowMs] = useState<number>(Date.now());
  const [simulatedTimeMs, setSimulatedTimeMs] = useState<number | null>(null);

  // Active view: 'overview' or 'page'
  const [activeSubView, setActiveSubView] = useState<'overview' | 'page'>(
    initialPageNumber ? 'page' : 'overview'
  );
  const [selectedPageNumber, setSelectedPageNumber] = useState<string>(
    initialPageNumber || '01'
  );

  useEffect(() => {
    if (initialPageNumber) {
      setSelectedPageNumber(initialPageNumber);
      setActiveSubView('page');
    }
  }, [initialPageNumber]);

  // Real-time tick every second
  useEffect(() => {
    const timer = setInterval(() => {
      setRealNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const effectiveNowMs = simulatedTimeMs !== null ? simulatedTimeMs : realNowMs;

  const handleOpenPage = (pageNumber: string) => {
    setSelectedPageNumber(pageNumber);
    setActiveSubView('page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToOverview = () => {
    setActiveSubView('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {activeSubView === 'overview' ? (
        <PassportOverview
          user={user}
          onSelectPage={handleOpenPage}
          onNavigateToHub={onNavigateToHub}
          onNavigateToDirectory={onNavigateToDirectory}
          onLogout={onLogout}
          nowMs={effectiveNowMs}
          onSetSimulationTime={(timeMs) => setSimulatedTimeMs(timeMs)}
          isSimulating={simulatedTimeMs !== null}
        />
      ) : (
        <PassportPageView
          pageNumber={selectedPageNumber}
          onSelectPage={handleOpenPage}
          onNavigateToOverview={handleBackToOverview}
          onNavigateToHub={onNavigateToHub}
          onNavigateToProfile={onNavigateToProfile}
          user={user}
          nowMs={effectiveNowMs}
        />
      )}
    </div>
  );
};

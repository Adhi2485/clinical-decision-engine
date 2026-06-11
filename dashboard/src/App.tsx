import React, { useEffect, useState } from 'react';
import { Activity, Users, HeartPulse } from 'lucide-react';
import './index.css';
import { fetchMetrics, socket } from './lib/apiClient';
import type { DashboardMetrics } from './lib/apiClient';
import { PatientList } from './components/PatientList';
import { RiskAnalyzer } from './components/RiskAnalyzer';

function App() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);

  useEffect(() => {
    fetchMetrics().then(setMetrics).catch(console.error);

    socket.on('vitalsUpdate', () => {
      fetchMetrics().then(setMetrics).catch(console.error);
    });

    return () => {
      socket.off('vitalsUpdate');
    };
  }, []);

  return (
    <div className="dashboard-container">
      <header style={{ marginBottom: '2rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Activity size={40} color="#06b6d4" />
          Clinical Decision Engine
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '1.1rem' }}>
          Real-time patient monitoring and predictive hereditary risk analysis.
        </p>
      </header>

      {/* Top Metrics Grid */}
      <section className="grid-cols-3" style={{ marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(6, 182, 212, 0.1)', borderRadius: '12px' }}>
            <Users size={32} color="#06b6d4" />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Patients</p>
            <h2 style={{ fontSize: '1.8rem' }}>{metrics ? metrics.totalPatients : '...'}</h2>
          </div>
        </div>

        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px' }}>
            <HeartPulse size={32} color="#ef4444" />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Critical Conditions</p>
            <h2 style={{ fontSize: '1.8rem', color: '#fca5a5' }}>{metrics ? metrics.criticalPatientsCount : '...'}</h2>
          </div>
        </div>

        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px' }}>
            <Activity size={32} color="#10b981" />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Avg Heart Rate</p>
            <h2 style={{ fontSize: '1.8rem' }}>{metrics ? metrics.averageHeartRate : '...'} BPM</h2>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="grid-cols-2">
        <div className="glass-panel" style={{ minHeight: '400px' }}>
          <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <HeartPulse size={20} color="var(--accent-danger)" />
            Tachycardia Watchlist
          </h3>
          <PatientList />
        </div>

        <div className="glass-panel" style={{ minHeight: '400px' }}>
          <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={20} color="var(--accent-cyan)" />
            Hereditary Risk Tree
          </h3>
          <RiskAnalyzer />
        </div>
      </section>
    </div>
  );
}

export default App;

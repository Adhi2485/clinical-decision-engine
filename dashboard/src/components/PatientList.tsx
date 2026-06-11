import React, { useEffect, useState } from 'react';
import { fetchTachycardiaPatients, socket } from '../lib/apiClient';
import type { Patient } from '../lib/apiClient';
import { AlertCircle } from 'lucide-react';

export const PatientList: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchTachycardiaPatients()
      .then(data => {
        setPatients(data);
        setLoading(false);
      })
      .catch(console.error);

    socket.on('vitalsUpdate', (update: { patientId: string, name: string, oldHr: number, newHr: number }) => {
      setPatients(prev => {
        const idx = prev.findIndex(p => p.id === update.patientId);
        
        if (idx === -1 && update.newHr > 120) {
          fetchTachycardiaPatients().then(setPatients);
          return prev;
        }
        
        if (idx !== -1) {
          const newPatients = [...prev];
          newPatients[idx] = { 
            ...newPatients[idx], 
            vitals: { ...newPatients[idx].vitals, heartRate: update.newHr } 
          };
          
          if (update.newHr <= 120) {
            return newPatients.filter(p => p.id !== update.patientId);
          }
          
          return newPatients.sort((a, b) => b.vitals.heartRate - a.vitals.heartRate);
        }
        return prev;
      });
    });

    return () => {
      socket.off('vitalsUpdate');
    };
  }, []);

  if (loading) return <p style={{ color: 'var(--text-secondary)' }}>Loading patient records...</p>;

  const displayedPatients = showAll ? patients : patients.slice(0, 5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {displayedPatients.map(patient => (
        <div key={patient.id} style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          padding: '1rem',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '8px',
          borderLeft: '4px solid var(--accent-danger)'
        }}>
          <div>
            <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{patient.name}</h4>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>ID: {patient.id}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="badge critical" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <AlertCircle size={14} />
              {patient.vitals.heartRate} BPM
            </span>
          </div>
        </div>
      ))}
      
      {patients.length > 5 && (
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <button 
            onClick={() => setShowAll(!showAll)}
            style={{ 
              background: 'transparent', 
              color: 'var(--accent-cyan)', 
              border: '1px solid var(--accent-cyan)',
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              cursor: 'pointer',
              fontWeight: 500
            }}
          >
            {showAll ? 'Show Less' : `View All Critical Patients (${patients.length})`}
          </button>
        </div>
      )}
    </div>
  );
};

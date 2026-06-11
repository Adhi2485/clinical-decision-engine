import React, { useEffect, useState } from 'react';
import { fetchRiskScore } from '../lib/apiClient';
import type { HereditaryNode } from '../lib/apiClient';
import { GitMerge } from 'lucide-react';

export const RiskAnalyzer: React.FC = () => {
  const [data, setData] = useState<{tree: HereditaryNode, totalRisk: number} | null>(null);

  useEffect(() => {
    fetchRiskScore().then(setData).catch(console.error);
  }, []);

  const renderTree = (node: HereditaryNode, depth: number = 0) => {
    return (
      <div key={node.id} style={{ marginLeft: depth > 0 ? '1.5rem' : '0', marginTop: '0.5rem' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem',
          padding: '0.5rem',
          background: depth === 0 ? 'rgba(6, 182, 212, 0.15)' : 'transparent',
          borderRadius: '6px',
          border: depth === 0 ? '1px solid rgba(6, 182, 212, 0.3)' : 'none'
        }}>
          {depth > 0 && <GitMerge size={16} color="var(--text-secondary)" style={{ transform: 'rotate(90deg)' }} />}
          <strong style={{ color: depth === 0 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
            {node.relation}
          </strong>
          {node.riskFactors.length > 0 && (
            <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
              {node.riskFactors.map(r => (
                <span key={r} className="badge warning" style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem' }}>{r}</span>
              ))}
            </div>
          )}
        </div>
        {node.children && node.children.map(child => renderTree(child, depth + 1))}
      </div>
    );
  };

  if (!data) return <p style={{ color: 'var(--text-secondary)' }}>Loading risk tree...</p>;

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '1rem',
        background: 'rgba(0,0,0,0.2)',
        borderRadius: '8px',
        marginBottom: '1.5rem'
      }}>
        <span>Total Cumulative Risk:</span>
        <h2 className="text-gradient" style={{ margin: 0 }}>{data.totalRisk} / 100</h2>
      </div>
      
      <div style={{ 
        paddingLeft: '0.5rem',
        borderLeft: '1px dashed var(--glass-border)'
      }}>
        {renderTree(data.tree)}
      </div>
    </div>
  );
};

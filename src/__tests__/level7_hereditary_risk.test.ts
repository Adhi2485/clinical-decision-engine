import { calculateCumulativeRisk } from '../phase3_recursive/level7_hereditary_risk';
import { HereditaryNode } from '../shared/types';

describe('Level 7: Hereditary Risk (Recursive DFS)', () => {
  const sampleTree: HereditaryNode = {
    id: 'N1',
    relation: 'Patient',
    riskFactors: ['Stress'], // Weight: 5
    children: [
      {
        id: 'N2',
        relation: 'Father',
        riskFactors: ['Hypertension'], // Weight: 20
        children: [
          {
            id: 'N3',
            relation: 'Paternal Grandfather',
            riskFactors: ['Cardiac', 'Diabetes'] // Weight: 30 + 15 = 45
          }
        ]
      }
    ]
  };

  test('calculateCumulativeRisk should traverse deep tree and sum weights correctly', () => {
    // Expected: 2 (Stress) + 5 (Hypertension) + 18 (Cardiac + Diabetes) = 25
    const totalRisk = calculateCumulativeRisk(sampleTree);
    expect(totalRisk).toBe(25);
  });

  test('calculateCumulativeRisk should return 0 for empty risk factors', () => {
    const safeNode: HereditaryNode = {
      id: 'SAFE',
      relation: 'Patient',
      riskFactors: []
    };
    expect(calculateCumulativeRisk(safeNode)).toBe(0);
  });
});

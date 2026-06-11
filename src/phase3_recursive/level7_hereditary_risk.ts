import { HereditaryNode } from '../shared/types';

/**
 * Level 7: Hereditary Analyzer
 * A recursive function that traverses a family history tree to calculate cumulative risk scores.
 */

// Mock Hereditary Tree (Grandparents -> Parents -> Patient)
export const patientFamilyTree: HereditaryNode = {
  id: 'FAM-01',
  relation: 'Patient (John)',
  riskFactors: ['Stress'], // Base risk
  children: [
    {
      id: 'FAM-02',
      relation: 'Father',
      riskFactors: ['Hypertension'],
      children: [
        { id: 'FAM-04', relation: 'Paternal Grandfather', riskFactors: ['Cardiac', 'Diabetes'] },
        { id: 'FAM-05', relation: 'Paternal Grandmother', riskFactors: ['Cardiac'] }
      ]
    },
    {
      id: 'FAM-03',
      relation: 'Mother',
      riskFactors: [],
      children: [
        { id: 'FAM-06', relation: 'Maternal Grandfather', riskFactors: ['Cancer'] },
        { id: 'FAM-07', relation: 'Maternal Grandmother', riskFactors: ['Diabetes'] }
      ]
    }
  ]
};

// Map risk factors to quantitative scores
const riskScoreWeights: Record<string, number> = {
  'Cardiac': 10,
  'Diabetes': 8,
  'Cancer': 15,
  'Hypertension': 5,
  'Stress': 2
};

/**
 * Recursively calculates the total hereditary risk score.
 */
export const calculateCumulativeRisk = (node: HereditaryNode): number => {
  // Base case calculation: Sum of risk scores in current node
  let currentScore = node.riskFactors.reduce((sum, risk) => sum + (riskScoreWeights[risk] || 0), 0);

  // Recursive case calculation: Sum of risk scores from ancestors
  let ancestorScore = 0;
  if (node.children) {
    for (const child of node.children) {
      ancestorScore += calculateCumulativeRisk(child);
    }
  }

  return currentScore + ancestorScore;
};

// Example Execution
if (require.main === module) {
  console.log("--- Level 7: Hereditary Analyzer ---");
  const totalRiskScore = calculateCumulativeRisk(patientFamilyTree);
  console.log(`Cumulative Hereditary Risk Score for Patient: ${totalRiskScore}`);
}

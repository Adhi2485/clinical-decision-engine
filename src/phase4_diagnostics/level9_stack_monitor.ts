import { HereditaryNode } from '../shared/types';
import { patientFamilyTree } from '../phase3_recursive/level7_hereditary_risk';

/**
 * Level 9: Call Stack Monitor
 * Wraps a recursive function to log call stack growth (PUSH/POP frames).
 */

export const calculateRiskWithStackMonitor = (node: HereditaryNode, depth: number = 0): number => {
  const indent = '  '.repeat(depth);
  console.log(`${indent}[PUSH] -> Risk(${node.relation})`);

  let score = node.riskFactors.length; // Simplified risk for demo purposes

  if (node.children) {
    for (const child of node.children) {
      score += calculateRiskWithStackMonitor(child, depth + 1);
    }
  }

  console.log(`${indent}[POP] <- Risk(${node.relation}) resolved with score: ${score}`);
  return score;
};

// Example Execution
if (require.main === module) {
  console.log("--- Level 9: Call Stack Monitor ---");
  const totalScore = calculateRiskWithStackMonitor(patientFamilyTree);
  console.log(`\nFinal Accumulated Score: ${totalScore}`);
}

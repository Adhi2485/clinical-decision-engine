import { HereditaryNode } from '../shared/types';
import { patientFamilyTree } from '../phase3_recursive/level7_hereditary_risk';

/**
 * Level 8: Tree Visualization
 * Builds a utility that logs the exact traversal path (evaluation path) of the hereditary analyzer.
 */

export const visualizeRiskTraversal = (node: HereditaryNode, depth: number = 0, path: string[] = []): void => {
  const indent = '  '.repeat(depth);
  const currentPath = [...path, node.relation];
  
  console.log(`${indent}► Evaluating: ${node.relation} [${node.riskFactors.join(', ') || 'No Risk'}]`);
  console.log(`${indent}  Path: ${currentPath.join(' -> ')}`);

  if (node.children) {
    for (const child of node.children) {
      visualizeRiskTraversal(child, depth + 1, currentPath);
    }
  }
};

// Example Execution
if (require.main === module) {
  console.log("--- Level 8: Traversal Path Visualization ---");
  visualizeRiskTraversal(patientFamilyTree);
}

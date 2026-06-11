export interface DeepPatientNode {
  id: number;
  conditionRisk: number; // Simulating a calculated risk at this node
  child?: DeepPatientNode; // Next node in a massive chain
}

/**
 * Level 10: The Decision Engine (Enterprise Scale Optimization)
 * Handling massive nested trees without blowing the call stack.
 */

// Approach 1: Traditional Recursion (Will Stack Overflow at ~10,000 frames)
export const processTreeTraditional = (node: DeepPatientNode | undefined): number => {
  if (!node) return 0;
  // Compute risk and add child risk
  return node.conditionRisk + processTreeTraditional(node.child);
};


// Approach 2: Tail Recursion 
// (Passes state via accumulator so theoretically no new stack frames are needed if TCO is supported by engine)
export const processTreeTailRec = (node: DeepPatientNode | undefined, accumulator: number = 0): number => {
  if (!node) return accumulator;
  return processTreeTailRec(node.child, accumulator + node.conditionRisk);
};


// Approach 3: Iterative Stack (Production-recommended approach)
// Converts recursion to a standard while loop using an explicit heap structure.
export const processTreeIterative = (rootNode: DeepPatientNode | undefined): number => {
  if (!rootNode) return 0;

  let totalRisk = 0;
  let current: DeepPatientNode | undefined = rootNode;

  while (current) {
    totalRisk += current.conditionRisk;
    current = current.child; // Move down the tree iteratively
  }

  return totalRisk;
};

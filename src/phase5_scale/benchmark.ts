import { 
  DeepPatientNode, 
  processTreeTraditional, 
  processTreeTailRec, 
  processTreeIterative 
} from './level10_decision_engine';

// Helper to generate deeply nested linked-list style tree
const generateDeepTree = (depth: number): DeepPatientNode => {
  let head: DeepPatientNode = { id: 0, conditionRisk: 1 };
  let current = head;
  for (let i = 1; i < depth; i++) {
    current.child = { id: i, conditionRisk: 1 };
    current = current.child;
  }
  return head;
};

const runBenchmark = () => {
  console.log("=== Phase 5: Enterprise Scale Optimization Benchmark ===");
  
  // We will test with 8000 frames to see if traditional recursion survives,
  // then we try a massive depth (e.g., 50,000) where traditional recursion WILL fail.
  const depthsToTest = [5000, 50000]; 

  for (const depth of depthsToTest) {
    console.log(`\n--- Testing Depth: ${depth} Nodes ---`);
    const tree = generateDeepTree(depth);

    // 1. Traditional Recursion
    try {
      console.time(`Traditional Recursion (${depth})`);
      const result1 = processTreeTraditional(tree);
      console.timeEnd(`Traditional Recursion (${depth})`);
      console.log(`Result: ${result1}`);
    } catch (e: any) {
      console.error(`Traditional Recursion FAILED: ${e.message}`);
    }

    // 2. Tail Recursion (May still fail in Node.js if --harmony-tailcalls or similar isn't active, but pattern is correct)
    try {
      console.time(`Tail Recursion (${depth})`);
      const result2 = processTreeTailRec(tree);
      console.timeEnd(`Tail Recursion (${depth})`);
      console.log(`Result: ${result2}`);
    } catch (e: any) {
      console.error(`Tail Recursion FAILED: ${e.message} (Note: Node.js V8 doesn't optimize TCO by default)`);
    }

    // 3. Iterative Stack (Will always succeed)
    try {
      const memoryBefore = process.memoryUsage().heapUsed;
      console.time(`Iterative Stack (${depth})`);
      const result3 = processTreeIterative(tree);
      console.timeEnd(`Iterative Stack (${depth})`);
      const memoryAfter = process.memoryUsage().heapUsed;
      
      console.log(`Result: ${result3}`);
      console.log(`Heap Memory Diff: ${Math.round((memoryAfter - memoryBefore) / 1024)} KB`);
    } catch (e: any) {
      console.error(`Iterative Stack FAILED: ${e.message}`);
    }
  }
};

if (require.main === module) {
  runBenchmark();
}

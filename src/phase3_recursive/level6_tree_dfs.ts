import { HospitalNode } from '../shared/types';

/**
 * Level 6: Nested File Navigation (Depth-First Search)
 * A recursive DFS algorithm to find a specific Patient ID in a mock hierarchical tree.
 */

// Mock Hospital Tree
export const hospitalTree: HospitalNode = {
  id: 'H-01',
  name: 'Central Hospital',
  type: 'Hospital',
  children: [
    {
      id: 'W-01',
      name: 'General Ward A',
      type: 'Ward',
      children: [
        { id: 'BED-1', name: 'Bed 1', type: 'Patient', patientId: 'P-001' },
        { id: 'BED-2', name: 'Bed 2', type: 'Patient', patientId: 'P-002' }
      ]
    },
    {
      id: 'ICU-01',
      name: 'Intensive Care Unit',
      type: 'ICU',
      children: [
        { id: 'ICU-BED-1', name: 'ICU Bed 1', type: 'Patient', patientId: 'P-003' },
        {
          id: 'ISO-01',
          name: 'Isolation Room',
          type: 'Ward',
          children: [
            { id: 'ISO-BED-1', name: 'Isolation Bed', type: 'Patient', patientId: 'P-099' }
          ]
        }
      ]
    }
  ]
};

/**
 * Recursively searches for a patient ID using DFS.
 * Returns the Node containing the patient, or null if not found.
 */
export const findPatientDFS = (node: HospitalNode, targetPatientId: string): HospitalNode | null => {
  // Base case: check if current node is the target patient
  if (node.type === 'Patient' && node.patientId === targetPatientId) {
    return node;
  }

  // Recursive case: iterate through children
  if (node.children) {
    for (const child of node.children) {
      const result = findPatientDFS(child, targetPatientId);
      if (result !== null) {
        return result; // Found in this branch, bubble it up
      }
    }
  }

  // Not found in this branch
  return null;
};

// Example Execution
if (require.main === module) {
  console.log("--- Level 6: DFS Tree Navigation ---");
  const targetId = 'P-099';
  console.log(`Searching for Patient ID: ${targetId}...`);
  
  const foundNode = findPatientDFS(hospitalTree, targetId);
  
  if (foundNode) {
    console.log(`Found Patient ${targetId} at Node ID: ${foundNode.id} (${foundNode.name})`);
  } else {
    console.log(`Patient ${targetId} not found in the hospital tree.`);
  }
}

import { PatientSummary } from '../shared/types';

/**
 * Level 1: Vital Calculator
 * An imperative function that calculates patient summary based on raw vitals.
 */
export function calculateVitalsImperative(
  name: string,
  heartRate: number,
  bloodPressureSys: number,
  bloodPressureDia: number,
  temperature: number
): PatientSummary {
  let status: 'Critical' | 'Stable' = 'Stable';
  let details = '';

  // Imperative checks and mutations
  if (heartRate > 120) {
    status = 'Critical';
    details += 'Tachycardia detected. ';
  }

  if (bloodPressureSys >= 180 || bloodPressureDia >= 110) {
    status = 'Critical';
    details += 'Hypertensive crisis. ';
  }

  if (temperature >= 104) {
    status = 'Critical';
    details += 'High Fever. ';
  }

  if (status === 'Stable') {
    details = 'Patient vitals are within acceptable ranges.';
  }

  return {
    name,
    status,
    details: details.trim()
  };
}

// Example Execution
if (require.main === module) {
  console.log("--- Level 1: Imperative Vital Calculator ---");
  const summary1 = calculateVitalsImperative("John Doe", 80, 120, 80, 98.6);
  console.log(summary1);
  
  const summary2 = calculateVitalsImperative("Jane Doe", 130, 185, 115, 105);
  console.log(summary2);
}

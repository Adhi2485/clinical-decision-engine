import { MOCK_PATIENTS } from '../shared/mockData';

/**
 * Level 2: Iterative Engine
 * An imperative engine using `for` loops and accumulators to calculate aggregate metrics.
 */
export function processPatientsIteratively() {
  let totalTemperature = 0;
  let totalHeartRate = 0;
  let criticalPatientsCount = 0;

  for (let i = 0; i < MOCK_PATIENTS.length; i++) {
    const patient = MOCK_PATIENTS[i];
    
    // Accumulate for averages
    totalTemperature += patient.vitals.temperature;
    totalHeartRate += patient.vitals.heartRate;

    // Check for critical condition (e.g. Tachycardia, High BP, or Fever)
    let isCritical = false;
    if (patient.vitals.heartRate > 120) isCritical = true;
    if (patient.vitals.bloodPressureSys >= 180 || patient.vitals.bloodPressureDia >= 110) isCritical = true;
    if (patient.vitals.temperature >= 104) isCritical = true;

    if (isCritical) {
      criticalPatientsCount++;
    }
  }

  const averageTemperature = totalTemperature / MOCK_PATIENTS.length;
  const averageHeartRate = totalHeartRate / MOCK_PATIENTS.length;

  return {
    totalPatients: MOCK_PATIENTS.length,
    averageTemperature,
    averageHeartRate,
    criticalPatientsCount
  };
}

// Example Execution
if (require.main === module) {
  console.log("--- Level 2: Iterative Engine ---");
  const metrics = processPatientsIteratively();
  console.log(metrics);
}

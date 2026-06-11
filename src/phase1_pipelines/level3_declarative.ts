import { MOCK_PATIENTS } from '../shared/mockData';
import { processPatientsIteratively } from './level2_iterative_engine';

/**
 * Level 3: Declarative Transformation
 * Refactoring Level 2 using array methods like filter and reduce.
 */
export function processPatientsDeclaratively() {
  const totalPatients = MOCK_PATIENTS.length;

  const averageTemperature = MOCK_PATIENTS.reduce((sum, p) => sum + p.vitals.temperature, 0) / totalPatients;
  const averageHeartRate = MOCK_PATIENTS.reduce((sum, p) => sum + p.vitals.heartRate, 0) / totalPatients;

  const criticalPatientsCount = MOCK_PATIENTS.filter(p => 
    p.vitals.heartRate > 120 || 
    p.vitals.bloodPressureSys >= 180 || p.vitals.bloodPressureDia >= 110 || 
    p.vitals.temperature >= 104
  ).length;

  // Specific requirement: Declarative pipeline to isolate tachycardia patients
  const tachycardiaPatients = MOCK_PATIENTS
    .filter(p => p.vitals.heartRate > 120)
    .map(p => ({
      name: p.name,
      heartRate: p.vitals.heartRate
    }));

  return {
    metrics: {
      totalPatients,
      averageTemperature,
      averageHeartRate,
      criticalPatientsCount
    },
    tachycardiaCount: tachycardiaPatients.length
  };
}

// Example Execution & Comparison
if (require.main === module) {
  console.log("--- Level 3: Declarative Transformation ---");
  console.time("Imperative Engine");
  const imperativeMetrics = processPatientsIteratively();
  console.timeEnd("Imperative Engine");
  console.log("Imperative Output:", imperativeMetrics);
  
  console.log("-----------------------------------------");
  
  console.time("Declarative Engine");
  const declarativeMetrics = processPatientsDeclaratively();
  console.timeEnd("Declarative Engine");
  console.log("Declarative Output:", declarativeMetrics.metrics);
  console.log(`Tachycardia Patients Isolated: ${declarativeMetrics.tachycardiaCount}`);
}

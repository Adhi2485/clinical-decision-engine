import { Patient } from '../shared/types';
import { MOCK_PATIENTS } from '../shared/mockData';

/**
 * Level 5: Immutability
 * An updater function that strictly adheres to immutability.
 * Uses the spread operator to create completely new references without modifying the original object.
 */

export const updatePatientTemperature = (patient: Patient, newTemp: number): Patient => {
  // Return a new Patient object, nesting spread operators to ensure deep immutability for vitals
  return {
    ...patient,
    vitals: {
      ...patient.vitals,
      temperature: newTemp
    }
  };
};

// Example Execution
if (require.main === module) {
  console.log("--- Level 5: Immutability ---");
  const originalPatient = MOCK_PATIENTS[0];
  
  console.log(`Original Temperature: ${originalPatient.vitals.temperature}`);
  
  // Apply update
  const updatedPatient = updatePatientTemperature(originalPatient, 101.5);
  
  console.log(`Updated Patient Temperature: ${updatedPatient.vitals.temperature}`);
  console.log(`Original Patient Temperature (after update): ${originalPatient.vitals.temperature}`);
  
  // Prove reference change
  console.log(`Are they the exact same object? ${originalPatient === updatedPatient ? 'Yes' : 'No'}`);
  console.log(`Are the vitals the exact same object? ${originalPatient.vitals === updatedPatient.vitals ? 'Yes' : 'No'}`);
}

import { updatePatientTemperature } from '../phase2_state/level5_immutability';
import { Patient } from '../shared/types';

describe('Level 5: Immutability', () => {
  const mockPatient: Patient = {
    id: 'P-TEST',
    name: 'John Doe',
    vitals: {
      heartRate: 80,
      bloodPressureSys: 120,
      bloodPressureDia: 80,
      temperature: 98.6
    }
  };

  test('updatePatientTemperature should return a new object and not mutate original', () => {
    const updated = updatePatientTemperature(mockPatient, 101.5);
    
    // The new object should reflect the change
    expect(updated.vitals.temperature).toBe(101.5);
    
    // The original object MUST remain untouched (pure function rule)
    expect(mockPatient.vitals.temperature).toBe(98.6);
    
    // Memory references must be entirely new
    expect(updated).not.toBe(mockPatient);
    expect(updated.vitals).not.toBe(mockPatient.vitals);
  });
});

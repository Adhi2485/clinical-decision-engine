import { Patient } from './types';

// Helper to generate a random number within a range
const getRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate 100 mock patients
export const generateMockPatients = (count: number = 100): Patient[] => {
  const patients: Patient[] = [];
  for (let i = 1; i <= count; i++) {
    patients.push({
      id: `P-${i.toString().padStart(3, '0')}`,
      name: `Patient ${i}`,
      vitals: {
        heartRate: getRandomInt(60, 140), // Normal to Tachycardia
        bloodPressureSys: getRandomInt(90, 190),
        bloodPressureDia: getRandomInt(60, 120),
        temperature: getRandomInt(97, 105), // Normal to High Fever
      }
    });
  }
  return patients;
};

export const MOCK_PATIENTS = generateMockPatients();

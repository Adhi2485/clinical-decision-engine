export interface PatientVitals {
  heartRate: number;
  bloodPressureSys: number;
  bloodPressureDia: number;
  temperature: number;
}

export interface Patient {
  id: string;
  name: string;
  vitals: PatientVitals;
}

export interface HereditaryNode {
  id: string;
  relation: string;
  riskFactors: string[];
  children?: HereditaryNode[];
}

// Generate 100 mock patients
const getRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const generateMockPatients = (count: number = 100): Patient[] => {
  const patients: Patient[] = [];
  for (let i = 1; i <= count; i++) {
    patients.push({
      id: `P-${i.toString().padStart(3, '0')}`,
      name: `Patient ${i}`,
      vitals: {
        heartRate: getRandomInt(60, 140),
        bloodPressureSys: getRandomInt(90, 190),
        bloodPressureDia: getRandomInt(60, 120),
        temperature: getRandomInt(97, 105),
      }
    });
  }
  return patients;
};

export const MOCK_PATIENTS = generateMockPatients();

export const patientFamilyTree: HereditaryNode = {
  id: 'FAM-01',
  relation: 'Patient (John)',
  riskFactors: ['Stress'],
  children: [
    {
      id: 'FAM-02',
      relation: 'Father',
      riskFactors: ['Hypertension'],
      children: [
        { id: 'FAM-04', relation: 'Paternal Grandfather', riskFactors: ['Cardiac', 'Diabetes'] },
        { id: 'FAM-05', relation: 'Paternal Grandmother', riskFactors: ['Cardiac'] }
      ]
    },
    {
      id: 'FAM-03',
      relation: 'Mother',
      riskFactors: [],
      children: [
        { id: 'FAM-06', relation: 'Maternal Grandfather', riskFactors: ['Cancer'] },
        { id: 'FAM-07', relation: 'Maternal Grandmother', riskFactors: ['Diabetes'] }
      ]
    }
  ]
};

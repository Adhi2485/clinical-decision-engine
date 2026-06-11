export interface PatientVitals {
  heartRate: number;
  bloodPressureSys: number;
  bloodPressureDia: number;
  temperature: number; // in Fahrenheit
}

export interface Patient {
  id: string;
  name: string;
  vitals: PatientVitals;
}

export interface PatientSummary {
  name: string;
  status: 'Critical' | 'Stable';
  details: string;
}

// Used in Phase 3/4
export interface HospitalNode {
  id: string;
  name: string;
  type: 'Hospital' | 'Ward' | 'ICU' | 'Patient';
  children?: HospitalNode[];
  patientId?: string; // Only present if type is Patient
}

export interface HereditaryNode {
  id: string;
  relation: string;
  riskFactors: string[];
  children?: HereditaryNode[]; // Parents -> Patient
}

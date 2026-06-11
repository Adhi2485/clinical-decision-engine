import { io } from 'socket.io-client';

export const socket = io();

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

export interface DashboardMetrics {
  totalPatients: number;
  averageTemperature: string;
  averageHeartRate: string;
  criticalPatientsCount: number;
}

export const fetchMetrics = async (): Promise<DashboardMetrics> => {
  const res = await fetch('/api/patients/metrics');
  return res.json();
};

export const fetchTachycardiaPatients = async (): Promise<Patient[]> => {
  const res = await fetch('/api/patients/tachycardia');
  return res.json();
};

export const fetchRiskScore = async (): Promise<{tree: HereditaryNode, totalRisk: number}> => {
  const res = await fetch('/api/risk');
  return res.json();
};

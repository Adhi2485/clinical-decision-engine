import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { patientFamilyTree, calculateCumulativeRisk } from '../phase3_recursive/level7_hereditary_risk';
import { createServer } from 'http';
import { Server } from 'socket.io';

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const PORT = 3000;

// GET all patients
app.get('/api/patients', async (req, res) => {
  const patients = await prisma.patient.findMany({ include: { vitals: true } });
  res.json(patients);
});

// GET aggregated metrics natively using Prisma SQL
app.get('/api/patients/metrics', async (req, res) => {
  const totalPatients = await prisma.patient.count();
  
  const aggregations = await prisma.vitals.aggregate({
    _avg: {
      temperature: true,
      heartRate: true,
    }
  });

  const criticalPatientsCount = await prisma.vitals.count({
    where: {
      OR: [
        { heartRate: { gt: 120 } },
        { heartRate: { lt: 50 } },
        { temperature: { gt: 100.4 } },
        { bloodPressureSys: { gt: 160 } }
      ]
    }
  });

  res.json({
    totalPatients: totalPatients,
    averageTemperature: aggregations._avg.temperature?.toFixed(2) || "0",
    averageHeartRate: aggregations._avg.heartRate?.toFixed(1) || "0",
    criticalPatientsCount: criticalPatientsCount
  });
});

// GET tachycardia watchlist natively using Prisma queries
app.get('/api/patients/tachycardia', async (req, res) => {
  const critical = await prisma.patient.findMany({
    where: {
      vitals: {
        heartRate: { gt: 120 }
      }
    },
    include: { vitals: true },
    orderBy: {
      vitals: {
        heartRate: 'desc'
      }
    }
  });
  res.json(critical);
});

// GET hereditary tree risk score
app.get('/api/risk', (req, res) => {
  const totalRisk = calculateCumulativeRisk(patientFamilyTree);
  res.json({
    tree: patientFamilyTree,
    totalRisk: totalRisk
  });
});

// Phase 9: Real-Time Telemetry Simulation
// Every 2 seconds, pick a random patient and organically fluctuate their heart rate
setInterval(async () => {
  try {
    const patients = await prisma.patient.findMany({ include: { vitals: true } });
    if (patients.length === 0) return;

    // Pick random patient
    const randomIdx = Math.floor(Math.random() * patients.length);
    const patient = patients[randomIdx];

    if (patient.vitals) {
      // Fluctuate HR by -15 to +15
      const change = Math.floor(Math.random() * 31) - 15;
      const newHr = Math.max(40, Math.min(180, patient.vitals.heartRate + change));

      // Persist to SQLite Database
      await prisma.vitals.update({
        where: { id: patient.vitals.id },
        data: { heartRate: newHr }
      });

      // Broadcast WebSocket event to all connected dashboards
      io.emit('vitalsUpdate', {
        patientId: patient.id,
        name: patient.name,
        oldHr: patient.vitals.heartRate,
        newHr: newHr
      });
    }
  } catch (err) {
    console.error("Telemetry simulation error:", err);
  }
}, 2000);

io.on('connection', (socket) => {
  console.log('Frontend dashboard connected via WebSocket');
  socket.on('disconnect', () => {
    console.log('Dashboard disconnected');
  });
});

httpServer.listen(PORT, () => {
  console.log(`Clinical Decision Engine API + WebSockets listening on port ${PORT}`);
});

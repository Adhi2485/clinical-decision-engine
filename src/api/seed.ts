import { PrismaClient } from '@prisma/client';
import { MOCK_PATIENTS } from '../shared/mockData';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');
  
  // Clear existing records
  await prisma.patient.deleteMany();
  console.log('Cleared existing patients');

  for (const p of MOCK_PATIENTS) {
    await prisma.patient.create({
      data: {
        id: p.id,
        name: p.name,
        vitals: {
          create: {
            heartRate: p.vitals.heartRate,
            bloodPressureSys: p.vitals.bloodPressureSys,
            bloodPressureDia: p.vitals.bloodPressureDia,
            temperature: p.vitals.temperature,
          }
        }
      }
    });
  }
  
  console.log(`Seeded ${MOCK_PATIENTS.length} patients successfully.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

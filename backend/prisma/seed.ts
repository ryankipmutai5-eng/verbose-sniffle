import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create an admin user
  const adminPhone = '+254700000001';
  await prisma.$queryRaw`INSERT INTO "User" (id, phone, role, name) VALUES (gen_random_uuid(), ${adminPhone}, 'ADMIN', 'Platform Admin') ON CONFLICT (phone) DO NOTHING`;

  // Create a sample customer
  const customerPhone = '+254700000002';
  await prisma.$queryRaw`INSERT INTO "User" (id, phone, role, name) VALUES (gen_random_uuid(), ${customerPhone}, 'CUSTOMER', 'Test Customer') ON CONFLICT (phone) DO NOTHING`;

  // Create a provider user and provider record
  const providerPhone = '+254700000003';
  const providerUser = await prisma.$queryRaw`INSERT INTO "User" (id, phone, role, name) VALUES (gen_random_uuid(), ${providerPhone}, 'PROVIDER', 'Sample Provider') RETURNING id`;
  // Note: using raw queries to keep seed DB-agnostic if migrations not run via prisma

  // For simplicity, create provider and related records using Prisma client where possible
  // Fallback: simple checks
  try {
    const provider = await prisma.provider.create({
      data: {
        user: { connect: { phone: providerPhone } },
        businessName: 'Sample Movers Ltd',
        kraPin: 'A123456789B',
        counties: ['Nairobi'],
        status: 'VERIFIED',
        trustScore: 4.6
      }
    });

    await prisma.providerDoc.createMany({
      data: [
        { providerId: provider.id, docType: 'Certificate of Incorporation', path: 'providers/docs/incorporation.pdf', verified: true },
        { providerId: provider.id, docType: 'KRA PIN', path: 'providers/docs/kra_pin.pdf', verified: true }
      ]
    });

    const vehicle = await prisma.providerVehicle.create({
      data: { providerId: provider.id, regNo: 'KDA 123A', model: 'Isuzu NQR', logbookPath: 'providers/vehicles/kda123a_logbook.pdf' }
    });

    const crew = await prisma.crewMember.create({ data: { providerId: provider.id, name: 'John Mwangi', idNo: '12345678', verified: true } });

    // Create a sample job from customer
    const job = await prisma.job.create({
      data: {
        customerId: (await prisma.user.findUnique({ where: { phone: customerPhone } }))!.id,
        pickupLat: -1.2921,
        pickupLng: 36.8219,
        dropoffLat: -1.3000,
        dropoffLng: 36.8000,
        propertyType: '2BR',
        specialItems: { items: ['fridge', 'sofa'] },
        estimatedValue: 15000
      }
    });

    await prisma.bid.create({ data: { jobId: job.id, providerId: provider.id, price: 14000, etaMinutes: 45, message: 'We will take good care of your items', accepted: false } });

    await prisma.escrowTransaction.create({ data: { jobId: job.id, amount: 14000, status: 'PENDING' } });

  } catch (e) {
    console.error('Prisma client seeding path failed (this may occur if migrations not applied).', e);
  }

  console.log('Seeding complete.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

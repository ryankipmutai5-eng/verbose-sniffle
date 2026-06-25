-- Initial migration SQL for SmartMoveKE based on Prisma schema
-- Run this SQL on your Postgres database if not using `prisma migrate`.

CREATE TABLE "User" (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  phone TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL,
  name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE Provider (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT REFERENCES "User"(id) ON DELETE CASCADE,
  business_name TEXT NOT NULL,
  kra_pin TEXT,
  counties TEXT[],
  status TEXT NOT NULL DEFAULT 'APPLIED',
  trust_score DOUBLE PRECISION,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE ProviderDoc (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id TEXT REFERENCES Provider(id) ON DELETE CASCADE,
  doc_type TEXT NOT NULL,
  path TEXT NOT NULL,
  verified BOOLEAN DEFAULT false,
  expires_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE ProviderVehicle (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id TEXT REFERENCES Provider(id) ON DELETE CASCADE,
  reg_no TEXT NOT NULL,
  model TEXT,
  logbook_path TEXT,
  insurance_expiry TIMESTAMP WITH TIME ZONE
);

CREATE TABLE CrewMember (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id TEXT REFERENCES Provider(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  id_no TEXT NOT NULL,
  photo_path TEXT,
  verified BOOLEAN DEFAULT false
);

CREATE TABLE Job (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id TEXT NOT NULL,
  pickup_lat DOUBLE PRECISION,
  pickup_lng DOUBLE PRECISION,
  dropoff_lat DOUBLE PRECISION,
  dropoff_lng DOUBLE PRECISION,
  date_window_start TIMESTAMP WITH TIME ZONE,
  date_window_end TIMESTAMP WITH TIME ZONE,
  property_type TEXT,
  special_items JSONB,
  estimated_value INTEGER,
  estimated_truck_size TEXT,
  status TEXT NOT NULL DEFAULT 'OPEN',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE Bid (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id TEXT REFERENCES Job(id) ON DELETE CASCADE,
  provider_id TEXT REFERENCES Provider(id) ON DELETE CASCADE,
  price INTEGER NOT NULL,
  eta_minutes INTEGER,
  message TEXT,
  expires_at TIMESTAMP WITH TIME ZONE,
  accepted BOOLEAN DEFAULT false
);

CREATE TABLE EscrowTransaction (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id TEXT REFERENCES Job(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  mpesa_transaction TEXT,
  status TEXT NOT NULL DEFAULT 'PENDING',
  hold_until TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE JobCheckin (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id TEXT REFERENCES Job(id) ON DELETE CASCADE,
  crew_member_id TEXT,
  selfie_path TEXT,
  selfie_match BOOLEAN,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE JobPin (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id TEXT REFERENCES Job(id) ON DELETE CASCADE,
  pin_hash TEXT NOT NULL,
  generated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  used BOOLEAN DEFAULT false,
  used_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE Review (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id TEXT REFERENCES Job(id) ON DELETE CASCADE,
  provider_id TEXT REFERENCES Provider(id) ON DELETE CASCADE,
  customer_id TEXT,
  professionalism INTEGER,
  timeliness INTEGER,
  care_of_items INTEGER,
  communication INTEGER,
  value_for_money INTEGER,
  text TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE Dispute (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id TEXT REFERENCES Job(id) ON DELETE CASCADE,
  raised_by TEXT,
  status TEXT,
  evidence JSONB,
  resolved_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE AuditLog (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id TEXT,
  action TEXT NOT NULL,
  details JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

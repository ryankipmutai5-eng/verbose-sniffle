import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(bodyParser.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', env: process.env.NODE_ENV || 'development' });
});

// Auth stub: start phone verification (STK / OTP stub)
app.post('/auth/phone-request', (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ error: 'phone is required' });
  // In the real implementation, call M-Pesa STK Push or send OTP.
  return res.json({ message: 'verification_started', phone });
});

// Job create stub
app.post('/jobs', (req, res) => {
  const job = req.body;
  // Validate minimal fields
  if (!job.pickup || !job.dropoff) return res.status(400).json({ error: 'pickup and dropoff are required' });
  // TODO: persist with Prisma; currently return a stubbed job
  const id = `job_${Date.now()}`;
  return res.status(201).json({ id, ...job, status: 'open' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend server listening on http://localhost:${port}`);
});

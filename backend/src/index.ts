import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import { sendOtp, verifyOtp } from './supabaseAuth';

dotenv.config();

const app = express();
app.use(bodyParser.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', env: process.env.NODE_ENV || 'development' });
});

// Auth stub: start phone verification (STK / OTP via Supabase)
app.post('/auth/phone-request', async (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ error: 'phone is required' });
  // In the real implementation, call M-Pesa STK Push or send OTP.
  return res.json({ message: 'verification_started', phone });
});

// New: Send SMS OTP via Supabase Admin REST API (server-side using service_role key)
app.post('/auth/send-otp', async (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ error: 'phone is required' });
  try {
    const data = await sendOtp(phone);
    return res.json({ message: 'otp_sent', detail: data });
  } catch (err: any) {
    // eslint-disable-next-line no-console
    console.error('send-otp error', err?.response?.data || err.message || err);
    return res.status(500).json({ error: 'failed_to_send_otp', detail: err?.response?.data || err.message });
  }
});

// New: Verify OTP and return Supabase session (access token)
app.post('/auth/verify-otp', async (req, res) => {
  const { phone, token } = req.body;
  if (!phone || !token) return res.status(400).json({ error: 'phone and token are required' });
  try {
    const data = await verifyOtp(phone, token);
    // data typically includes access_token, refresh_token, user
    return res.json({ message: 'verified', detail: data });
  } catch (err: any) {
    // eslint-disable-next-line no-console
    console.error('verify-otp error', err?.response?.data || err.message || err);
    return res.status(500).json({ error: 'failed_to_verify_otp', detail: err?.response?.data || err.message });
  }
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

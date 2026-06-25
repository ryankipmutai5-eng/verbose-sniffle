import axios from 'axios';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  // eslint-disable-next-line no-console
  console.warn('Supabase URL or Service Role Key missing in environment. /auth endpoints will fail until configured.');
}

async function sendOtp(phone: string) {
  if (!SUPABASE_URL || !SERVICE_ROLE_KEY) throw new Error('Supabase config missing');
  const url = `${SUPABASE_URL.replace(/\/+$/, '')}/auth/v1/otp`;
  const headers = {
    apikey: SERVICE_ROLE_KEY,
    Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
    'Content-Type': 'application/json'
  };
  const body = { phone, channel: 'sms' };
  const resp = await axios.post(url, body, { headers });
  return resp.data;
}

async function verifyOtp(phone: string, token: string) {
  if (!SUPABASE_URL || !SERVICE_ROLE_KEY) throw new Error('Supabase config missing');
  const url = `${SUPABASE_URL.replace(/\/+$/, '')}/auth/v1/verify`;
  const headers = {
    apikey: SERVICE_ROLE_KEY,
    'Content-Type': 'application/json'
  };
  const body = { type: 'sms', phone, token };
  const resp = await axios.post(url, body, { headers });
  return resp.data;
}

export { sendOtp, verifyOtp };

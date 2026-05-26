import { createClient } from '@insforge/sdk';
import dotenv from 'dotenv';

dotenv.config();

const baseUrl = process.env.INSFORGE_API_BASE_URL!;
const anonKey = process.env.INSFORGE_ANON_KEY!;

if (!baseUrl || !anonKey) {
  throw new Error('InsForge credentials missing in .env');
}

export const insforge = createClient({
  baseUrl,
  anonKey
});

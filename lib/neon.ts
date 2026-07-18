import { neon } from '@neondatabase/serverless';

// This grabs your secret link and creates a direct connection
export const sql = neon(process.env.DATABASE_URL!);
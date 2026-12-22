import { connection } from 'next/server';

// Liveness reports only that the process can serve requests; it checks no dependencies.
export async function GET() {
  // Answer at request time; a prerendered response would not prove the process is alive.
  await connection();
  return Response.json(
    { status: 'ok' },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}

'use client';

// Server-side details are logged by onRequestError in src/instrumentation.ts;
// this boundary only shows a safe message.
export default function RootError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <main>
      <h1>Something went wrong</h1>
      <p>Please try again. If the problem continues, contact us.</p>
      <button type="button" onClick={() => retry()}>
        Try again
      </button>
    </main>
  );
}

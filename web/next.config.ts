import type { NextConfig } from 'next';
// Jede Seite wird als <name>.html gebaut, damit alle bisherigen Adressen erhalten bleiben.
const config: NextConfig = { output: 'export', images: { unoptimized: true } };
export default config;

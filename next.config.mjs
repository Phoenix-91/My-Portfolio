import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

// Keep an open development server from overwriting production build artifacts.
export default (phase) => ({
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
});

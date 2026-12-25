import type { NextConfig } from "next";

// Stop Next.js writing an AGENTS.md file into the repository.
const config: NextConfig = { agentRules: false, experimental: { agentUpgrade: false } };
export default config;

export default {
  entry: ['src/host.ts'],
  format: ['esm'],
  outDir: 'dist',
  target: 'node20',
  external: [
    '@deepseek-ai/cordis',
    '@deepseek-ai/schemastery',
    '@deepseek-ai/dsh-typert-protocol',
    '@deepseek-ai/dsh-llm',
    '@deepseek-ai/dsh-home-paths',
    '@deepseek-ai/dsh-tools',
  ],
}

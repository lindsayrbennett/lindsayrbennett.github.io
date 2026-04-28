import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        home: resolve(rootDir, 'index.html'),
        projects: resolve(rootDir, 'projects/index.html'),
        contact: resolve(rootDir, 'contact/index.html'),
        bankingForAi: resolve(rootDir, 'case-studies/banking-for-ai/index.html'),
        vantageBanking: resolve(rootDir, 'case-studies/vantage-banking/index.html'),
        hanziMatch: resolve(rootDir, 'case-studies/hanzi-match/index.html'),
        kaplanInformationArchitecture: resolve(
          rootDir,
          'case-studies/kaplan-information-architecture/index.html',
        ),
        kaplanCrisisCommunications: resolve(
          rootDir,
          'case-studies/kaplan-crisis-communications/index.html',
        ),
        kaplanLeadGeneration: resolve(
          rootDir,
          'case-studies/kaplan-lead-generation/index.html',
        ),
      },
    },
  },
});

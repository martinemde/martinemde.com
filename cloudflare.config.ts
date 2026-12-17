import { defineConfig } from 'cf/config';

export default defineConfig({
  accountId: '9c275e0c035e53370143e8cf240dfb3f',
  worker: {
    name: 'martinemde-com',
    compatibilityDate: '2025-11-05',
    compatibilityFlags: ['nodejs_compat'],
    observability: {
      enabled: false,
      headSamplingRate: 1,
      logs: {
        enabled: true,
        headSamplingRate: 1,
        persist: true,
        invocationLogs: true
      },
      traces: {
        enabled: false,
        persist: true,
        headSamplingRate: 1
      }
    }
  }
});

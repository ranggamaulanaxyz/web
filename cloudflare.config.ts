import { bindings, type CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "web",
    compatibilityDate: "2026-12-17",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
      logs: {
        enabled: true,
      },
      traces: {
        enabled: true,
        headSamplingRate: 0.05,
      },
      issues: {
        enabled: true,
      },
    },
    entrypoint: "./workers/app.ts",
    env: {
      SESSION_SECRET: bindings.secret(),
      DATABASE: bindings.d1({
        id: "c2829eb5-3743-430f-87e4-95ee0aac5d69",
        name: "web",
      }),
    },
  },
} satisfies CloudflareConfig;

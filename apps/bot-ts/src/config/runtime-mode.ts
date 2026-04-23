// /apps/bot-ts/src/config/runtime-mode.ts

export const RUNTIME_MODES = [
  "OBSERVE_ONLY",
  "PAPER_TRADE",
  "LIVE_TRADE",
  "SAFE_MODE",
] as const;

export type RuntimeMode = (typeof RUNTIME_MODES)[number];

export function isRuntimeMode(value: string): value is RuntimeMode {
  return (RUNTIME_MODES as readonly string[]).includes(value);
}

export function parseRuntimeMode(value: string): RuntimeMode {
  if (isRuntimeMode(value)) {
    return value;
  }

  throw new Error(
    `Invalid RUNTIME_MODE "${value}". Expected one of: ${RUNTIME_MODES.join(", ")}`
  );
}
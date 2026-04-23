// /apps/bot-ts/src/config/trigger-policy.ts

export interface TriggerPolicy {
  primaryTriggerVenue: string;
  allowlistedEvaluationVenues: string[];
}

export const V1_TRIGGER_POLICY: TriggerPolicy = {
  primaryTriggerVenue: "uniswap-v3",
  allowlistedEvaluationVenues: ["uniswap-v3", "sushiswap"],
};
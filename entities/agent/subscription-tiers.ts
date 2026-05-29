import { SubscriptionTier } from "@prisma/client";

export const SUBSCRIPTION_TIER_LABELS: Record<SubscriptionTier, string> = {
  [SubscriptionTier.FREE]: "Free",
  [SubscriptionTier.COMFORT]: "Comfort",
  [SubscriptionTier.PRO]: "Pro",
  [SubscriptionTier.ULTIMATE]: "Ultimate",
};

export function getSubscriptionTierLabel(tier: SubscriptionTier): string {
  return SUBSCRIPTION_TIER_LABELS[tier];
}

export function isPaidTier(tier: SubscriptionTier): boolean {
  return tier !== SubscriptionTier.FREE;
}

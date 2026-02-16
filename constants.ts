
import { ProductType, BusinessModel, Platform } from './types';

export const INITIAL_CASH = 100000;
export const MAX_WEEKS = 12;

export const PRODUCT_PROFILES = {
  [ProductType.FASHION]: { baseMargin: 0.6, baseAOV: 800, baseConv: 0.02, returns: 0.15 },
  [ProductType.TECH]: { baseMargin: 0.2, baseAOV: 5000, baseConv: 0.01, returns: 0.05 },
  [ProductType.SUPPLEMENTS]: { baseMargin: 0.7, baseAOV: 600, baseConv: 0.03, returns: 0.02 },
  [ProductType.SERVICES]: { baseMargin: 0.8, baseAOV: 1200, baseConv: 0.04, returns: 0.01 },
};

export const MODEL_MODIFIERS = {
  [BusinessModel.B2C]: { marginAdd: 0, fixedCost: 2000, complexity: 1 },
  [BusinessModel.DROPSHIPPING]: { marginAdd: -0.2, fixedCost: 500, complexity: 0.5 },
  [BusinessModel.SUBSCRIPTION]: { marginAdd: 0.1, fixedCost: 3000, complexity: 1.2 },
};

export const PLATFORM_PROFILES = {
  [Platform.SAAS]: { monthlyFee: 1500, convModifier: 1.1, uptime: 0.999 },
  [Platform.OPEN_SOURCE]: { monthlyFee: 400, convModifier: 1.0, uptime: 0.98 },
};

export const RANDOM_EVENTS = [
  { title: "Facebook Ads Hike", description: "CPC increases by 20% due to auction competition.", impactType: "COST", impactValue: 1.2 },
  { title: "Viral TikTok Trend", description: "A random influencer shared your product! Traffic jumps 60%.", impactType: "TRAFFIC", impactValue: 1.6 },
  { title: "Server Crash", description: "Your server failed during peak hours. Conversion drops 30%.", impactType: "CONVERSION", impactValue: 0.7 },
  { title: "Logistics Delay", description: "Carrier strike causes delays. Customer satisfaction drops.", impactType: "SATISFACTION", impactValue: -0.15 }
];

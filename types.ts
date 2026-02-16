
export enum ProductType {
  FASHION = 'Fashion',
  TECH = 'Tech',
  SUPPLEMENTS = 'Supplements',
  SERVICES = 'Services'
}

export enum BusinessModel {
  B2C = 'Inventory (B2C)',
  DROPSHIPPING = 'Dropshipping',
  SUBSCRIPTION = 'Subscription'
}

export enum Platform {
  SAAS = 'SaaS (Shopify)',
  OPEN_SOURCE = 'Open Source (WooCommerce)'
}

export interface BusinessConfig {
  name: string;
  productType: ProductType;
  businessModel: BusinessModel;
  platform: Platform;
  initialBudget: number;
}

export interface Metrics {
  week: number;
  traffic: number;
  conversionRate: number;
  avgOrderValue: number;
  revenue: number;
  cac: number;
  grossMargin: number;
  netProfit: number;
  churnRate: number;
  customerSat: number;
  adsBudget: number;
  cashFlow: number;
  ltv: number;
  returns: number;
}

export interface RoundDecisions {
  adsSpend: number;
  uxInvestment: number;
  logisticsImprovement: number;
  freeShipping: boolean;
  seoFocus: number;
  remarketing: boolean;
}

export interface Event {
  title: string;
  description: string;
  impactType: 'TRAFFIC' | 'CONVERSION' | 'COST' | 'SATISFACTION';
  impactValue: number;
}

export interface SimulationState {
  config: BusinessConfig | null;
  currentWeek: number;
  metricsHistory: Metrics[];
  decisions: RoundDecisions;
  events: Event[];
}


import { GoogleGenAI } from "@google/genai";
import { Metrics, BusinessConfig, RoundDecisions } from "../types";

export const getMarketFeedback = async (
  config: BusinessConfig,
  currentMetrics: Metrics,
  decisions: RoundDecisions,
  week: number
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Act as a professional E-commerce Business Analyst. 
    Review the performance of an online store for Week ${week}.
    
    Store Config: ${JSON.stringify(config)}
    Current Performance:
    - Revenue: $${currentMetrics.revenue}
    - Net Profit: $${currentMetrics.netProfit}
    - Traffic: ${currentMetrics.traffic}
    - Conversion Rate: ${(currentMetrics.conversionRate * 100).toFixed(2)}%
    - CAC: $${currentMetrics.cac.toFixed(2)}
    - Customer Satisfaction: ${(currentMetrics.customerSat * 100).toFixed(2)}%
    
    Decisions made this round:
    - Ads Spend: $${decisions.adsSpend}
    - UX Investment: $${decisions.uxInvestment}
    - Logistics Investment: $${decisions.logisticsImprovement}
    - Free Shipping: ${decisions.freeShipping ? 'Yes' : 'No'}
    
    Provide a concise (2-3 sentences) strategic critique in Spanish about why the performance was like this and one actionable tip for the next round.
    Focus on Business Administration concepts like ROI, LTV, or operational efficiency.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "No se pudo generar el análisis del mercado.";
  } catch (error) {
    console.error("AI Error:", error);
    return "El mercado está fluctuando. Sigue analizando tus métricas para tomar mejores decisiones.";
  }
};

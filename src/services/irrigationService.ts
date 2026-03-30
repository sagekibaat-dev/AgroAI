export interface IrrigationAdvice {
  recommendation: string;
}

export const irrigationService = {
  async getAdvice(soilMoisture: number): Promise<IrrigationAdvice> {
    // Local logic — no backend needed
    if (soilMoisture < 30) {
      return { recommendation: "Water required! Your soil is very dry. Irrigate immediately." };
    }
    if (soilMoisture < 60) {
      return { recommendation: "Moderate irrigation recommended. Water your crops lightly." };
    }
    return { recommendation: "No watering required. Soil is well hydrated!" };
  },
};

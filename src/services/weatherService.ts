export interface WeatherData {
  temperature: number;
  humidity: number;
  condition: string;
  alert: string;
}

export const weatherService = {
  async getCurrent(_city: string = "Sangli"): Promise<WeatherData> {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const conditions = [
      { condition: "Partly Cloudy", alert: "Rain expected tomorrow — avoid irrigation today" },
      { condition: "Sunny", alert: "Hot day ahead — irrigate early morning or late evening" },
      { condition: "Rainy", alert: "Heavy rain expected — skip irrigation today" },
    ];
    const pick = conditions[Math.floor(Math.random() * conditions.length)];
    return {
      temperature: Math.round(25 + Math.random() * 15),
      humidity: Math.round(40 + Math.random() * 40),
      ...pick,
    };
  },
};

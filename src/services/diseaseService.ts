export interface DiseaseResult {
  disease: string;
  confidence: number;
  treatment: string;
}

export const diseaseService = {
  async detect(_imageFile: File): Promise<DiseaseResult> {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const isHealthy = Math.random() > 0.5;
    if (isHealthy) {
      return { disease: "No Disease Found", confidence: 95, treatment: "Your crop looks healthy! Keep up the good care." };
    }
    const diseases = [
      { disease: "Leaf Blight", confidence: 87, treatment: "Remove affected leaves. Apply copper-based fungicide." },
      { disease: "Powdery Mildew", confidence: 82, treatment: "Apply neem oil spray. Improve air circulation." },
      { disease: "Root Rot", confidence: 79, treatment: "Improve drainage. Reduce watering. Apply fungicide." },
    ];
    return diseases[Math.floor(Math.random() * diseases.length)];
  },
};

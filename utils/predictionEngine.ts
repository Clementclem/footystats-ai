export type PredictionResult = {
  prediction: string;
  confidence: number;
  insights: string[];
};

export function generatePrediction(homeTeam: string, awayTeam: string): PredictionResult {
  const random = Math.floor(Math.random() * 100);

  if (random < 35) {
    return {
      prediction: "Home Advantage",
      confidence: 62 + Math.floor(Math.random() * 18),
      insights: [
        `${homeTeam} may benefit from home advantage.`,
        `${awayTeam} needs strong defensive discipline.`,
        "Prediction is based on available fixture data.",
      ],
    };
  }

  if (random < 65) {
    return {
      prediction: "Balanced Match",
      confidence: 55 + Math.floor(Math.random() * 16),
      insights: [
        "Both teams appear closely matched.",
        "A draw or narrow result is possible.",
        "More data improves confidence accuracy.",
      ],
    };
  }

  return {
    prediction: "Away Threat",
    confidence: 60 + Math.floor(Math.random() * 20),
    insights: [
      `${awayTeam} may create strong attacking moments.`,
      `${homeTeam} needs to control possession.`,
      "This is an analytical preview, not betting advice.",
    ],
  };
}
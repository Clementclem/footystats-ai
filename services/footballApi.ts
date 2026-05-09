import { generatePrediction } from "../utils/predictionEngine";

const API_KEY = "d94e3fd39085b7906c96de61473222b4";

const BASE_URL = "https://v3.football.api-sports.io";

export type Fixture = {
  id: string;
  league: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
  time: string;
  prediction: string;
  confidence: number;
};

export async function getFixtures(): Promise<Fixture[]> {
  try {
    const today = new Date().toISOString().split("T")[0];

    const response = await fetch(
      `${BASE_URL}/fixtures?date=${today}`,
      {
        method: "GET",
        headers: {
          "x-apisports-key": API_KEY,
        },
      }
    );

    const data = await response.json();

    console.log("FIXTURES RESPONSE:", data);

    if (!data.response || !Array.isArray(data.response)) {
      return [];
    }

    return data.response.map((item: any) => {
      const predictionData = generatePrediction(
        item.teams.home.name,
        item.teams.away.name
      );

      return {
        id: String(item.fixture.id),

        league: item.league.name,

        homeTeam: item.teams.home.name,
        awayTeam: item.teams.away.name,

        homeLogo: item.teams.home.logo,
        awayLogo: item.teams.away.logo,

        time: new Date(item.fixture.date).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),

        prediction: predictionData.prediction,

        confidence: predictionData.confidence,
      };
    });
  } catch (error) {
    console.log("API ERROR:", error);
    return [];
  }
}

export async function getFixtureById(id: string) {
  try {
    const response = await fetch(
      `${BASE_URL}/fixtures?id=${id}`,
      {
        method: "GET",
        headers: {
          "x-apisports-key": API_KEY,
        },
      }
    );

    const data = await response.json();

    if (!data.response || !data.response[0]) {
      return null;
    }

    const item = data.response[0];

    const predictionData = generatePrediction(
      item.teams.home.name,
      item.teams.away.name
    );

    return {
      id: String(item.fixture.id),

      league: item.league.name,

      homeTeam: item.teams.home.name,
      awayTeam: item.teams.away.name,

      homeLogo: item.teams.home.logo,
      awayLogo: item.teams.away.logo,

      time: new Date(item.fixture.date).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),

      venue: item.fixture.venue.name,

      status: item.fixture.status.short,

      prediction: predictionData.prediction,

      confidence: predictionData.confidence,
    };
  } catch (error) {
    console.log("FIXTURE DETAIL ERROR:", error);
    return null;
  }
}
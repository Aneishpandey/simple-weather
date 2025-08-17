// src/services/index.ts
import api from "@/api/api";

// Replace with your actual OpenWeather API key
const API_KEY = "YOUR_API_KEY_HERE";

async function fetchWeather(city: string) {
  try {
    const response = await api.get(`/data/2.5/weather`, {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error fetching weather:", error);
    throw error;
  }
}

export default fetchWeather;

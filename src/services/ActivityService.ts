import { ActivityRecommendation, WeatherData } from '../types';

export class ActivityService {
  // Helper to decode WMO codes
  private static isRaining(code: number): boolean {
    // 51-67: Drizzle/Rain, 80-82: Showers, 95+: Thunderstorm
    return (code >= 51 && code <= 67) || (code >= 80 && code <= 99);
  }

  private static isSnowing(code: number): boolean {
    // 71-77: Snow
    return code >= 71 && code <= 77;
  }

  static rankActivities(weather: WeatherData): ActivityRecommendation[] {
    const recommendations: ActivityRecommendation[] = [];
    const { temperature, windspeed, weathercode } = weather;

    // 1. Skiing Logic
    // Needs cold temps and ideally snow. 
    let skiScore = 0;
    let skiReason = "Weather is too warm.";
    if (temperature < 2) {
      skiScore = 80;
      skiReason = "Good cold conditions.";
      if (this.isSnowing(weathercode)) {
        skiScore = 100;
        skiReason = "Fresh snow!";
      }
    }
    recommendations.push({ activity: 'SKIING', score: skiScore, reason: skiReason });

    // 2. Surfing Logic
    // Needs wind. Higher wind = better waves (simplified).
    let surfScore = 0;
    let surfReason = "Not enough wind.";
    if (windspeed > 15) {
      surfScore = Math.round(50 + (windspeed * 2)); // Dynamic scoring
      surfReason = "Good wind conditions.";
      if (temperature < 10) {
        surfScore -= 20; // Too cold
        surfReason += " But bring a thick wetsuit.";
      }
    }
    recommendations.push({ activity: 'SURFING', score: Math.min(surfScore, 100), reason: surfReason });

    // 3. Outdoor Sightseeing
    // Needs clear weather and moderate temps.
    let outdoorScore = 50;
    let outdoorReason = "Average conditions.";
    if (temperature > 10 && temperature < 25 && !this.isRaining(weathercode)) {
      outdoorScore = 100;
      outdoorReason = "Perfect temperature and dry.";
    } else if (this.isRaining(weathercode)) {
      outdoorScore = 10;
      outdoorReason = "It is raining.";
    }
    recommendations.push({ activity: 'OUTDOOR_SIGHTSEEING', score: outdoorScore, reason: outdoorReason });

    // 4. Indoor Sightseeing
    // Best when outdoor conditions are bad.
    let indoorScore = 50;
    let indoorReason = "Good backup plan.";
    if (this.isRaining(weathercode) || temperature < 5 || temperature > 30) {
      indoorScore = 100;
      indoorReason = "Weather is harsh outside, perfect for museums.";
    }
    recommendations.push({ activity: 'INDOOR_SIGHTSEEING', score: indoorScore, reason: indoorReason });

    // Return sorted by score descending
    return recommendations.sort((a, b) => b.score - a.score);
  }
}
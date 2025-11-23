
import { OpenMeteoAPI } from '../datasources/OpenMeteoAPI';
import { ActivityService } from '../services/ActivityService';
import { ContextValue, CityParent } from '../types';

export const resolvers = {
  Query: {
    searchCities: async (_: any, { name }: { name: string }, { dataSources }: ContextValue) => {
      return dataSources.openMeteoAPI.searchCities(name);
    },
  },
  City: {
    // Resolvers for nested fields
    weather: async (parent: CityParent, _: any, { dataSources }: ContextValue) => {
      const weather = await dataSources.openMeteoAPI.getWeather(parent.latitude, parent.longitude);
      return {
        temperature: weather.temperature,
        windSpeed: weather.windspeed,
        weatherCode: weather.weathercode,
        isDay: weather.is_day === 1,
        description: "Retrieved from Open-Meteo"
      };
    },
    recommendedActivities: async (parent: CityParent, _: any, { dataSources }: ContextValue) => {
      // We need weather data to rank activities. 
      // Optimally, we could use a DataLoader here to avoid re-fetching if 'weather' was also requested.
      const weather = await dataSources.openMeteoAPI.getWeather(parent.latitude, parent.longitude);
      return ActivityService.rankActivities(weather);
    },
  },
};
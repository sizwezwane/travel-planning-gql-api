import { RESTDataSource } from '@apollo/datasource-rest';

export class OpenMeteoAPI extends RESTDataSource {
  override baseURL = 'https://geocoding-api.open-meteo.com/v1/';
  private weatherURL = 'https://api.open-meteo.com/v1/';

  async searchCities(name: string) {
    // Calls https://geocoding-api.open-meteo.com/v1/search
    const data = await this.get('search', {
      params: { name, count: '5', language: 'en', format: 'json' },
    });
    return data.results || [];
  }

  async getWeather(lat: number, long: number) {
    // Calls https://api.open-meteo.com/v1/forecast
    // current_weather=true gives us temp, windcode, windspeed
    const data = await this.get(`${this.weatherURL}forecast`, {
      params: {
        latitude: lat.toString(),
        longitude: long.toString(),
        current_weather: 'true',
      },
    });
    return data.current_weather;
  }
}
import { ActivityService } from '../services/ActivityService';

describe('ActivityService', () => {
  test('should recommend skiing when cold and snowing', () => {
    const mockWeather = {
      temperature: -5,
      windspeed: 10,
      weathercode: 71, // Snow
      is_day: 1
    };

    const result = ActivityService.rankActivities(mockWeather);
    const skiing = result.find(r => r.activity === 'SKIING');

    expect(skiing?.score).toBe(100);
    expect(result[0].activity).toBe('SKIING'); // Top recommendation
  });

  test('should recommend indoor sightseeing when raining', () => {
    const mockWeather = {
      temperature: 20,
      windspeed: 5,
      weathercode: 61, // Rain
      is_day: 1
    };

    const result = ActivityService.rankActivities(mockWeather);
    const indoor = result.find(r => r.activity === 'INDOOR_SIGHTSEEING');
    const outdoor = result.find(r => r.activity === 'OUTDOOR_SIGHTSEEING');

    expect(indoor?.score).toBeGreaterThan(outdoor?.score || 0);
  });
});
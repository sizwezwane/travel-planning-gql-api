export interface WeatherData {
    temperature: number;
    windspeed: number;
    weathercode: number;
    is_day?: number;
}

export type ActivityType = 'SKIING' | 'SURFING' | 'INDOOR_SIGHTSEEING' | 'OUTDOOR_SIGHTSEEING';

export interface ActivityRecommendation {
    activity: ActivityType;
    score: number;
    reason: string;
}

// Define the context type for our resolvers
import { OpenMeteoAPI } from '../datasources/OpenMeteoAPI';

export interface ContextValue {
    dataSources: {
        openMeteoAPI: OpenMeteoAPI;
    };
}

// Define the parent type for City resolvers
export interface CityParent {
    id: number;
    name: string;
    country: string;
    latitude: number;
    longitude: number;
    // API returns other fields we might not use directly in the resolver but exist on the object
    [key: string]: any;
}

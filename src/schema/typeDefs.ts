import gql from 'graphql-tag';

export const typeDefs = gql`
  type Query {
    "Search for cities by name"
    searchCities(name: String!): [City!]!
  }

  type City {
    id: ID!
    name: String!
    country: String
    latitude: Float!
    longitude: Float!
    "Current weather for this city"
    weather: Weather
    "Ranked activities based on current weather"
    recommendedActivities: [ActivityRecommendation!]
  }

  type Weather {
    temperature: Float
    windSpeed: Float
    weatherCode: Int
    isDay: Boolean
    description: String
  }

  type ActivityRecommendation {
    activity: ActivityType!
    score: Float! # 0 to 100
    reason: String!
  }

  enum ActivityType {
    SKIING
    SURFING
    INDOOR_SIGHTSEEING
    OUTDOOR_SIGHTSEEING
  }
`;
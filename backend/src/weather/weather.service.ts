import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class WeatherService {
  // Simple in-memory cache to reduce external API calls
  private cache = new Map<string, any>();

  async getWeather(city: string) {
    if (this.cache.has(city)) {
      return this.cache.get(city);
    }

    try {
      const response = await axios.get(
        'https://api.openweathermap.org/data/2.5/weather',
        {
          params: {
            q: city,
            units: 'metric',
            appid: process.env.WEATHER_API_KEY,
          },
        },
      );
      
      // Normalize the external API response so the frontend
      // does not depend on third-party API structure
      const normalized = {
        city: response.data.name,
        temperature: response.data.main.temp,
        description: response.data.weather[0].description,
        humidity: response.data.main.humidity,
      };

      this.cache.set(city, normalized);
      return normalized;
    } catch {
      throw new HttpException(
        'Failed to fetch weather data',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}

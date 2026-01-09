import { Controller, Get, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { WeatherService } from './weather.service';
import { WeatherDto } from './dto/weather.dto';

@Controller('weather')
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  @Get()
  // Validate incoming query parameters before calling the service
  @UsePipes(new ValidationPipe({ transform: true }))
  getWeather(@Query() query: WeatherDto) {
    return this.weatherService.getWeather(query.city);
  }
}

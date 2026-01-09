import { IsString, IsNotEmpty } from 'class-validator';

export class WeatherDto {
  @IsString()
  @IsNotEmpty()
  city: string;
}

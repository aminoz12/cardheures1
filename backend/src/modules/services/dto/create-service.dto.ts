import { IsString, IsOptional, IsNumber, IsBoolean } from 'class-validator';

export class CreateServiceDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  price: number;

  @IsNumber()
  duration: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsString()
  garageId: string;
}




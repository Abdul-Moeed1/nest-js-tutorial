import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class LocationDTO {
  @IsString()
  @IsNotEmpty()
  city: string;

  @IsString()
  @IsNotEmpty()
  country: string;
}

export class CreateJobDTO {
  @IsString()
  @IsNotEmpty()
  companyName: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsEmail()
  email: string;

  @IsInt()
  @IsNotEmpty()
  experience: Number;

  @IsNumber()
  @IsNotEmpty()
  salary: Number;

  @IsArray()
  @IsString({ each: true })
  @ArrayMinSize(1)
  tags?: string[];

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @ValidateNested()
  @IsObject()
  @Type(() => LocationDTO)
  location: LocationDTO;
}

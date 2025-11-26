import {
  IsOptional,
  IsDateString,
  IsArray,
  IsString,
} from "class-validator";

export class CreateScheduleDto {
  @IsString()
  @IsOptional()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  location?: string;

  @IsString()
  @IsOptional()
  group?: string | null;   // group id

  // List userId cho bảng UserSchedule
  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  users?: string[];

  @IsDateString()
  @IsOptional()
  time_start: Date;

  @IsDateString()
  @IsOptional()
  time_end: Date;

  // HH:mm:ss
  @IsString()
  @IsOptional()
  time: string;
}

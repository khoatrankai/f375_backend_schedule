import {
  IsString,
  IsOptional,
  IsEnum,
  IsBoolean,
  IsDateString,
} from "class-validator";

export class CreateWorkDto {
  @IsString()
  @IsOptional()
  name: string;

  @IsString()
  @IsOptional()
  commandant?: string;

  @IsString()
  @IsOptional()
  description?: string;

  // group id
  @IsString()
  @IsOptional()
  group?: string | null;

  @IsEnum(['delete', 'waitting', 'process', 'completed'])
  @IsOptional()
  status?: string;

  @IsBoolean()
  @IsOptional()
  urgent?: boolean;

  // users được xử lý qua bảng UserWork, client gửi list id user
  @IsOptional()
  users?: string[];

  @IsDateString()
  @IsOptional()
  time_start: Date;

  @IsDateString()
  @IsOptional()
  time_end: Date;
}

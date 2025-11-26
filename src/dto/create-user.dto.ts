
import { IsString, IsEmail, IsEnum, IsOptional } from "class-validator"

export class CreateUserDto {
  @IsString()
  @IsOptional()
  name: string;

  @IsEmail()
  @IsOptional()
  email: string;

  @IsString()
  @IsOptional()
  password?: string; // default: 123456

  @IsEnum(['active', 'delete', 'hide'])
  @IsOptional()
  status?: string;

  @IsEnum([
    'binh_nhi', 'binh_nhat', 'ha_si','trung_si','thuong_si',
    'thieu_uy','trung_uy','thuong_uy','dai_uy',
    'thieu_ta','trung_ta','thuong_ta','dai_ta',
    'thieu_tuong','trung_tuong','thuong_tuong','dai_tuong'
  ])
  @IsOptional()
  level?: string;

  @IsEnum(['admin', 'commandant', 'officer', 'user'])
  @IsOptional()
  role?: string;

  @IsString()
  @IsOptional()
  group?: string; // id group

  @IsOptional()
  groups?: string[]; // id group
}

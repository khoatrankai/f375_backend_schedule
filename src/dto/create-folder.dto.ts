import {
  IsString,
  IsOptional,
  IsBoolean,
} from "class-validator";

export class CreateFolderDto {
  @IsString()
  @IsOptional()
  name: string;

  @IsString()
  @IsOptional()
  group?: string | null;   // group id

  @IsOptional()
  groups?: string[] | null;   // group id


  @IsBoolean()
  @IsOptional()
  urgent?: boolean;
}

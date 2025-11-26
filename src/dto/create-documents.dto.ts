import {
  IsString,
  IsOptional,
  IsBoolean,
} from "class-validator";

export class CreateDocumentsDto {
  @IsString()
  @IsOptional()
  name: string;

  @IsOptional()
  names: string[];


  @IsString()
  @IsOptional()
  description?: string;

  @IsOptional()
  links?: any[];

  @IsString()
  @IsOptional()
  group?: string | null;   // group id

  @IsString()
  @IsOptional()
  folder?: string | null;   // group id

  @IsString()
  @IsOptional()
  user?: string | null;    // user id

  @IsBoolean()
  @IsOptional()
  urgent?: boolean;
}

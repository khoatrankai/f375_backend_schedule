import {
  IsString,
  IsOptional,
  IsBoolean,
} from "class-validator";

export class CreateDocumentDto {
  @IsString()
  @IsOptional()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  link?: string;

  @IsString()
  @IsOptional()
  group?: string | null;   // group id

  @IsString()
  @IsOptional()
  user?: string | null;    // user id

  @IsString()
  @IsOptional()
  folder?: string | null;   // group id

  @IsBoolean()
  @IsOptional()
  urgent?: boolean;
}

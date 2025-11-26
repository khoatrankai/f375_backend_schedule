import { IsString, IsOptional } from "class-validator"

export class CreateGroupDto {
   @IsString()
  @IsOptional()
  name: string;

  @IsString()
  @IsOptional()
  code: string;

  @IsString()
  @IsOptional()
  commandant?: string;

  @IsString()
  @IsOptional()
  description?: string;

  // parent group id (nullable)
  @IsString()
  @IsOptional()
  parent?: string; 

  @IsOptional()
  groups?: string[]; 
}

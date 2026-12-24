import { ApiProperty } from "@nestjs/swagger";
import {
  IsAlpha,
  IsNumber,
  IsOptional,
  IsPhoneNumber,
  IsPositive,
  IsString,
} from "class-validator";

export class UpdateBranchDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty()
  @IsOptional()
  @IsPhoneNumber("UZ")
  phone?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  @IsAlpha()
  address?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  @IsPositive()
  center_id?: number;
}

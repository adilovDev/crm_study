import { ApiProperty } from "@nestjs/swagger";
import {
  IsAlpha,
  IsNumber,
  IsPhoneNumber,
  IsPositive,
  IsString,
} from "class-validator";

export class CreateBranchDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsPhoneNumber("UZ")
  phone: string;

  @ApiProperty()
  @IsString()
  @IsAlpha()
  address: string;

  @ApiProperty()
  @IsNumber()
  @IsPositive()
  center_id: number;
}

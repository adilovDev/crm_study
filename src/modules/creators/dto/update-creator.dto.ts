import { ApiProperty } from "@nestjs/swagger";
import {
  IsEmail,
  IsMobilePhone,
  IsNumber,
  IsPositive,
  IsString,
} from "class-validator";

export class UpdateCreatorDto {
  @ApiProperty()
  @IsNumber()
  @IsPositive()
  center_id: number;

  @ApiProperty()
  @IsString()
  fullname?: string;

  @ApiProperty()
  @IsString()
  @IsMobilePhone("uz-UZ")
  phone?: string;

  @ApiProperty()
  @IsString()
  @IsEmail()
  email?: string;

  @ApiProperty()
  @IsString()
  password?: string;
}

import { ApiProperty } from "@nestjs/swagger";
import {
  IsEmail,
  IsNumber,
  IsPhoneNumber,
  IsPositive,
  IsString,
} from "class-validator";

export class CreateCreatorDto {
  @ApiProperty()
  @IsNumber()
  @IsPositive()
  center_id: number;

  @ApiProperty()
  @IsString()
  fullname: string;

  @ApiProperty()
  @IsString()
  @IsPhoneNumber("UZ")
  phone: string;

  @ApiProperty()
  @IsString()
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsString()
  password: string;
}

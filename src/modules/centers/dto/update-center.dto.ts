import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class UpdateCenterDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  name?: string;
}

import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from "@nestjs/common";
import { CentersService } from "./centers.service";
import { CreateCenterDto } from "./dto/create-center.dto";
import { UpdateCenterDto } from "./dto/update-center.dto";

@Controller("centers")
export class CentersController {
  constructor(private readonly centersService: CentersService) {}

  @Post()
  createCenter(@Body() data: CreateCenterDto) {
    return this.centersService.createCenter(data);
  }

  @Get()
  getAllCenters() {
    return this.centersService.getAllCenters();
  }

  @Get(":centerId")
  getOneCenter(@Param("centerId", ParseIntPipe) centerId: number) {
    return this.centersService.getOneCenter(centerId);
  }

  @Patch(":centerId")
  updateCenter(
    @Param("centerId", ParseIntPipe) centerId: number,
    @Body() data: UpdateCenterDto,
  ) {
    return this.centersService.updateCenter(centerId, data);
  }

  @Delete(":centerId")
  deleteCenter(@Param("centerId", ParseIntPipe) centerId: number) {
    return this.centersService.deleteCenter(centerId);
  }
}

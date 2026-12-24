import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { CreatorsService } from "./creators.service";
import { CreateCreatorDto } from "./dto/create-creator.dto";
import { UpdateCreatorDto } from "./dto/update-creator.dto";

@Controller("creators")
export class CreatorsController {
  constructor(private readonly creatorsService: CreatorsService) {}

  @Post()
  createCreator(@Body() data: CreateCreatorDto) {
    return this.creatorsService.createCreator(data);
  }

  @Get()
  getAllCreators() {
    return this.creatorsService.getAllCreators();
  }

  @Get(":creatorId")
  getCreatorById(@Param("creatorId") creatorId: number) {
    return this.creatorsService.getCreatorById(creatorId);
  }

  @Patch(":creatorId")
  updateCreator(
    @Param("creatorId") creatorId: number,
    @Body() data: UpdateCreatorDto,
  ) {
    return this.creatorsService.updateCreator(creatorId, data);
  }

  @Delete(":creatorId")
  deleteCreator(@Param("creatorId") creatorId: number) {
    return this.creatorsService.deleteCreator(creatorId);
  }
}

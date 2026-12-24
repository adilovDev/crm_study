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
import { BranchesService } from "./branches.service";
import { CreateBranchDto } from "./dto/create-branch.dto";
import { UpdateBranchDto } from "./dto/update-branch.dto";

@Controller("branches")
export class BranchesController {
  constructor(private readonly branchesService: BranchesService) {}

  @Post()
  createBranch(@Body() data: CreateBranchDto) {
    return this.branchesService.createBranch(data);
  }

  @Get()
  getAllBranches() {
    return this.branchesService.getAllBranches();
  }

  @Get(":branchId")
  getOneBranch(@Param("branchId", ParseIntPipe) branchId: number) {
    return this.branchesService.getOneBranch(branchId);
  }

  @Patch(":branchId")
  updateBranch(
    @Param("branchId", ParseIntPipe) branchId: number,
    @Body() data: UpdateBranchDto,
  ) {
    return this.branchesService.updateBranch(branchId, data);
  }

  @Delete(":branchId")
  deleteBranch(@Param("branchId", ParseIntPipe) branchId: number) {
    return this.branchesService.deleteBranch(branchId);
  }
}

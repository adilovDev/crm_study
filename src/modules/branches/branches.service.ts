import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateBranchDto } from "./dto/create-branch.dto";
import { UpdateBranchDto } from "./dto/update-branch.dto";
import { PrismaService } from "../../core/database/prisma.service";

@Injectable()
export class BranchesService {
  constructor(private prisma: PrismaService) {}

  async createBranch(data: CreateBranchDto) {
    await this.prisma.branch.create({ data: data });

    return {
      success: true,
      message: "Branch created",
    };
  }

  async getAllBranches() {
    let branches = await this.prisma.branch.findMany({
      select: {
        id: true,
        address: true,
        name: true,
        phone: true,
      },
    });

    return {
      success: true,
      data: branches,
    };
  }

  async getOneBranch(branchId: number) {
    let exsistBranch = await this.prisma.branch.findFirst({
      where: { id: branchId },
    });

    if (!exsistBranch) {
      throw new NotFoundException("branch not found");
    }

    let branch = await this.prisma.branch.findFirst({
      where: { id: branchId },
    });

    return {
      success: true,
      data: branch,
    };
  }

  async updateBranch(branchId: number, data: UpdateBranchDto) {
    let exsistBranch = await this.prisma.branch.findFirst({
      where: { id: branchId },
    });

    if (!exsistBranch) {
      throw new NotFoundException("branch not found");
    }

    await this.prisma.branch.update({ where: { id: branchId }, data: data });

    return {
      success: true,
      message: "Branch updated",
    };
  }

  async deleteBranch(branchId: number) {
    let exsistBranch = await this.prisma.branch.findFirst({
      where: { id: branchId },
    });

    if (!exsistBranch) {
      throw new NotFoundException("branch not found");
    }

    await this.prisma.branch.update({
      where: { id: branchId },
      data: { status: "inactive" },
    });

    return {
      success: true,
      message: "Branch Inactivated!",
    };
  }
}

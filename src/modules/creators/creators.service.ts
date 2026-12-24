import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateCreatorDto } from "./dto/create-creator.dto";
import { UpdateCreatorDto } from "./dto/update-creator.dto";
import { PrismaService } from "../../core/database/prisma.service";
import argon from "argon2";

@Injectable()
export class CreatorsService {
  constructor(private prisma: PrismaService) {}

  async createCreator(data: CreateCreatorDto) {
    let exsistCenter = await this.prisma.center.findFirst({
      where: { id: data.center_id },
    });

    if (!exsistCenter) {
      throw new NotFoundException("center not found with this ID");
    }

    await this.prisma.creator.create({
      data: {
        ...data,
        password: await argon.hash(data.password),
      },
    });

    return { success: true, message: "Creator created" };
  }

  async getAllCreators() {
    let creators = await this.prisma.creator.findMany();

    return {
      success: true,
      data: creators,
    };
  }

  async getCreatorById(creatorId: number) {
    let exsistCreator = await this.prisma.creator.findFirst({
      where: { id: creatorId },
    });

    if (!exsistCreator) {
      throw new NotFoundException("creator not found");
    }

    return {
      success: true,
      data: exsistCreator,
    };
  }

  async updateCreator(creatorId: number, data: UpdateCreatorDto) {
    let exsistCreator = await this.prisma.creator.findFirst({
      where: { id: creatorId },
    });

    if (!exsistCreator) {
      throw new NotFoundException("creator not found");
    }

    await this.prisma.creator.update({ where: { id: creatorId }, data: data });

    return {
      success: true,
      message: "creator updated",
    };
  }

  async deleteCreator(creatorId: number) {
    let exsistCreator = await this.prisma.creator.findFirst({
      where: { id: creatorId },
    });

    if (!exsistCreator) {
      throw new NotFoundException("creator not found");
    }

    await this.prisma.creator.update({
      where: { id: creatorId },
      data: { status: "inactive" },
    });

    return {
      success: true,
      message: "Creator Inactivated",
    };
  }
}

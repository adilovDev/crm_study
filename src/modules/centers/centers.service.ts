import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateCenterDto } from "./dto/create-center.dto";
import { UpdateCenterDto } from "./dto/update-center.dto";
import { PrismaService } from "../../core/database/prisma.service";

@Injectable()
export class CentersService {
  constructor(private prisma: PrismaService) {}

  async createCenter(data: CreateCenterDto) {
    const exsistCenter = await this.prisma.center.findFirst({
      where: { name: data.name },
    });

    if (exsistCenter) {
      throw new ConflictException("center already exsist");
    }

    await this.prisma.center.create({
      data: data,
    });

    return {
      success: true,
      message: "Center created",
    };
  }

  async getAllCenters() {
    let centers = await this.prisma.center.findMany();

    return {
      success: true,
      data: centers,
    };
  }

  async getOneCenter(centerId: number) {
    let exsistCenter = await this.prisma.center.findFirst({
      where: { id: centerId },
    });

    if (!exsistCenter) {
      throw new NotFoundException("center not found");
    }

    return {
      success: true,
      data: exsistCenter,
    };
  }

  async updateCenter(centerId: number, data: UpdateCenterDto) {
    let exsistCenter = await this.prisma.center.findFirst({
      where: { id: centerId },
    });

    if (!exsistCenter) {
      throw new NotFoundException("center not found");
    }

    await this.prisma.center.update({ where: { id: centerId }, data: data });

    return {
      success: true,
      message: "Center Updated !",
    };
  }

  async deleteCenter(centerId: number) {
    let exsistCenter = await this.prisma.center.findFirst({
      where: { id: centerId },
      select: {
        status: true,
      },
    });

    if (!exsistCenter) {
      throw new NotFoundException("center not found");
    }

    await this.prisma.center.update({
      where: { id: centerId },
      data: { status: "inactive" },
    });

    return {
      success: true,
      message: "Center Inactivated",
    };
  }
}

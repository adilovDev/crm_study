import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";
import { Gender, Roles } from "../../generated/prisma/enums";
import argon from "argon2";

@Injectable()
export class SeederService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}
  async onModuleInit() {
    let exsistCenter = await this.prisma.center.findFirst({
      where: { name: "Demo Center" },
    });

    if (!exsistCenter) {
      let center = await this.prisma.center.create({
        data: {
          name: "Demo Center",
        },
        select: {
          id: true,
        },
      });

      let exsistBranch = await this.prisma.branch.findFirst({
        where: { phone: "+998996402204" },
      });

      if (!exsistBranch) {
        let branch = await this.prisma.branch.create({
          data: {
            name: "Demo Branch",
            phone: "+998996402204",
            address: "Tumani",
            center_id: center.id,
          },
          select: {
            id: true,
          },
        });

        let exsistSuperAdmin = await this.prisma.user.findFirst({
          where: { phone: "+998996402205" },
        });

        if (!exsistSuperAdmin) {
          await this.prisma.user.create({
            data: {
              fullname: "Muhammad Rizo",
              phone: "+998996402205",
              gender: Gender.male,
              branch_id: branch.id,
              role: Roles.superadmin,
              password: await argon.hash(process.env.SUPER_PASS as string),
              birth_date: new Date("2000-12-12"),
            },
          });

          Logger.log("SuperAdmin created ✅");
        }
      }
    } else {
      Logger.log("SuperAdmin already exsist ❌");
    }
  }
}

import { DocumentBuilder } from "@nestjs/swagger";

export const config = new DocumentBuilder()
  .setTitle("CRM PROJECT")
  .setVersion("1.0")
  .build();

import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  // `prisma generate` bağlantı istemez; bu yüzden değişken yoksa boş bırakılır.
  datasource: { url: process.env.DATABASE_URL ?? "" },
});

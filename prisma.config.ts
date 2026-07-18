import "dotenv/config";
import { defineConfig } from "@prisma/config";

export default defineConfig({
  // Add your database URL here for Prisma CLI commands
  url: "file:./dev.db"
});
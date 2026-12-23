import { config } from "dotenv";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";

config({ path: ".env.local" });

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! }),
});

prisma.lesson
  .createMany({
    data: [
      { id: "1", title: "タイトル", description: "説明" },
      { id: "2", title: "フィッシング対策", description: "偽サイトの見分け方を学びます。" },
    ],
  })
  .then(() => console.log("done"));


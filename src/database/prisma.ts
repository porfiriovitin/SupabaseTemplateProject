import { PrismaClient } from "../../prisma/generated/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import { env } from "../env.js";
import 'dotenv/config'

const connectionString = env.DATABASE_URL

const pgAdapter = new PrismaPg({connectionString})

export const prisma = new PrismaClient({adapter: pgAdapter})


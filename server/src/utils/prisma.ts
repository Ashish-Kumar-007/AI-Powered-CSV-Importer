import { PrismaClient } from '@prisma/client';
import Database from 'better-sqlite3';
import { PrismaBetterSQLite3 } from '@prisma/adapter-better-sqlite3';

const connection = new Database('./dev.db');
const adapter = new PrismaBetterSQLite3(connection);
const prisma = new PrismaClient({ adapter });

export default prisma;

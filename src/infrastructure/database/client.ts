import {PrismaClient} from '@prisma/client';
import logger from '../../lib/logger';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })

export const prisma = new PrismaClient({
    adapter,
    log: [
        {level: 'query', emit: 'event'},
        {level: 'query', emit: 'stdout'},
    ]
})

prisma.$on('query', (e) => {
    logger.debug(`Query: ${e.query} Duration: ${e.duration}ms`);
});

export default prisma;
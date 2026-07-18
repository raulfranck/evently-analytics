import {createClient} from 'redis';
import env from '../../config/env';
import logger from '../../lib/logger';

const redis = createClient({
    url: env.REDIS_URL,
});

redis.on('error', (err) => logger.error('Redis Client Error', err));
redis.on('connect', () => logger.info('Redis connected'));

(async () => {
    try {
        await redis.connect();
    } catch (err: any) {
        logger.error('Failed to connect to Redis', err);
    }
})();

export default redis;

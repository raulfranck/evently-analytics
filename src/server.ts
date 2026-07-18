import fastify from 'fastify';
import logger from './lib/logger';
import env from './config/env';
import healthRoutes from './api/routes/health';
import eventRoutes from './api/routes/events';


const server = fastify({
  loggerInstance: logger,
  disableRequestLogging: process.env.NODE_ENV === 'production',
});

async function main() {
  server.register(healthRoutes, { prefix: '/api/v1' });
  server.register(eventRoutes, { prefix: '/api/v1' });

  try {
    await server.listen({ 
      port: Number(env.PORT), 
      host: '0.0.0.0' 
    });
  } catch (err) {
    logger.error(err);
    process.exit(1);
  }
}

main();
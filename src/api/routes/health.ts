import { FastifyPluginAsync } from 'fastify';

const healthRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/health', async (request, reply) => {
    return {
      status: 'ok',
      service: 'evently-analytics',
      environment: process.env.NODE_ENV,
      timestamp: new Date().toISOString(),
    };
  });
};

export default healthRoutes;
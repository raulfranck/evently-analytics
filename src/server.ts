import fastify from 'fastify';
import { pino } from 'pino';

const custtomLogger =  pino({ level: process.env.LOG_LEVEL || 'info' })

const server = fastify({
  loggerInstance: custtomLogger
});

// Vamos registrar rotas aqui mais pra frente
server.get('/health', async (request, reply) => {
  return { 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'evently-analytics' 
  };
});

const start = async () => {
  try {
    const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
    await server.listen({ port, host: '0.0.0.0' });
    console.log(`🚀 Servidor rodando na porta ${port}`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
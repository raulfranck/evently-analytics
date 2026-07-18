import { FastifyPluginAsync } from 'fastify';
import { EventSchema } from '../../types/event';
import prisma from '../../infrastructure/database/client';

const eventRoutes: FastifyPluginAsync = async (fastify) => {
  
  // Endpoint de ingestão básico (versão síncrona por enquanto)
  fastify.post('/events', async (request, reply) => {
    try {
      const body = EventSchema.parse(request.body);

      const event = await prisma.event.create({
        data: {
          event_type: body.event_type,
          user_id: body.user_id,
          properties: body.properties,
          timestamp: body.timestamp ? new Date(body.timestamp) : undefined,
        },
      });

      return reply.status(201).send({
        success: true,
        event_id: event.id,
        message: 'Evento registrado com sucesso'
      });

    } catch (error: any) {
      if (error.name === 'ZodError') {
        return reply.status(400).send({
          success: false,
          error: 'Dados inválidos',
          details: error.errors
        });
      }

      fastify.log.error(error);
      return reply.status(500).send({
        success: false,
        error: 'Erro interno ao processar evento'
      });
    }
  });
};

export default eventRoutes;
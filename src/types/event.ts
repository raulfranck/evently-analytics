import { z } from 'zod';

export const EventSchema = z.object({
  event_type: z.string().min(1, "event_type é obrigatório"),
  user_id: z.string().optional(),
  properties: z.record(z.string(), z.any()).default({}), // key: string, value: any
  timestamp: z.string().datetime({ message: "timestamp inválido" }).optional()
    .default(() => new Date().toISOString()),
});

export type Event = z.infer<typeof EventSchema>;
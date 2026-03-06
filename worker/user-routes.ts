import { Hono } from "hono";
import type { Env } from './core-utils';
import { ServiceEntity, CorrectionEntity, UserStatsEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import type { Service } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // SERVICES LIST & SEARCH
  app.get('/api/services', async (c) => {
    await ServiceEntity.ensureSeed(c.env);
    const query = c.req.query('q')?.toLowerCase();
    const cursor = c.req.query('cursor');
    const limit = Number(c.req.query('limit')) || 100;
    const { items, next } = await ServiceEntity.list(c.env, cursor ?? null, limit);
    let filtered = items;
    if (query) {
      filtered = items.filter(s => 
        s.name.toLowerCase().includes(query) || 
        s.domain.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query)
      );
    }
    return ok(c, { items: filtered, next });
  });
  // SINGLE SERVICE
  app.get('/api/services/:id', async (c) => {
    const id = c.req.param('id');
    const service = new ServiceEntity(c.env, id);
    if (!await service.exists()) return notFound(c, 'Service not found');
    return ok(c, await service.getState());
  });
  // VOTE VERIFICATION
  app.post('/api/services/:id/vote', async (c) => {
    const id = c.req.param('id');
    const { type } = await c.req.json<{ type: 'up' | 'down' }>();
    const service = new ServiceEntity(c.env, id);
    if (!await service.exists()) return notFound(c);
    const updated = await service.mutate(s => ({
      ...s,
      verificationVotes: s.verificationVotes + (type === 'up' ? 1 : -1)
    }));
    return ok(c, updated);
  });
  // SUBMIT CORRECTION
  app.post('/api/services/:id/correct', async (c) => {
    const serviceId = c.req.param('id');
    const body = await c.req.json<{ userId: string, changes: Partial<Service> }>();
    const correction = await CorrectionEntity.create(c.env, {
      id: crypto.randomUUID(),
      serviceId,
      userId: body.userId || 'anonymous',
      proposedChanges: body.changes,
      status: "PENDING",
      createdAt: new Date().toISOString()
    });
    return ok(c, correction);
  });
  // DASHBOARD STATS
  app.get('/api/stats', async (c) => {
    const { items } = await ServiceEntity.list(c.env, null, 1000);
    const total = items.length;
    const verified = items.filter(i => i.verified).length;
    return ok(c, { total, verified, accuracy: total > 0 ? (verified/total)*100 : 0 });
  });
}
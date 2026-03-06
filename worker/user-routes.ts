import { Hono } from "hono";
import type { Env } from './core-utils';
import { ServiceEntity, CorrectionEntity, UserStatsEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import type { Service } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  app.get('/api/services', async (c) => {
    await ServiceEntity.ensureSeed(c.env);
    const query = c.req.query('q')?.toLowerCase();
    const method = c.req.query('method');
    const waitLimit = c.req.query('waitLimit'); // e.g. "30" for < 30 days
    const noDocs = c.req.query('noDocs') === 'true';
    const cursor = c.req.query('cursor');
    const limit = Number(c.req.query('limit')) || 200;
    const { items, next } = await ServiceEntity.list(c.env, cursor ?? null, limit);
    let filtered = items;
    if (query) {
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.domain.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query)
      );
    }
    if (method) {
      filtered = filtered.filter(s => s.deletionMethod === method);
    }
    if (waitLimit) {
      filtered = filtered.filter(s => s.wait_days < Number(waitLimit));
    }
    if (noDocs) {
      filtered = filtered.filter(s => s.requires_documents === false);
    }
    return ok(c, { items: filtered, next });
  });
  app.get('/api/export', async (c) => {
    const { items } = await ServiceEntity.list(c.env, null, 1000);
    return c.json({ success: true, data: items }, {
      headers: {
        'Content-Disposition': 'attachment; filename="delete-finder-export.json"',
        'Content-Type': 'application/json'
      }
    });
  });
  app.get('/api/services/:id', async (c) => {
    const id = c.req.param('id');
    const service = new ServiceEntity(c.env, id);
    if (!await service.exists()) return notFound(c, 'Service not found');
    return ok(c, await service.getState());
  });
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
  app.post('/api/services/:id/crowdsource', async (c) => {
    const serviceId = c.req.param('id');
    const body = await c.req.json<{ userId: string, changes: Partial<Service>, source: string }>();
    const correction = await CorrectionEntity.create(c.env, {
      id: crypto.randomUUID(),
      serviceId,
      userId: body.userId || 'anonymous',
      proposedChanges: body.changes,
      confidenceSource: body.source,
      status: "PENDING",
      createdAt: new Date().toISOString()
    });
    return ok(c, correction);
  });
  app.get('/api/admin/corrections', async (c) => {
    const { items } = await CorrectionEntity.list(c.env, null, 100);
    const pending = items.filter(i => i.status === 'PENDING');
    return ok(c, pending);
  });
  app.post('/api/admin/corrections/:id/resolve', async (c) => {
    const id = c.req.param('id');
    const { status } = await c.req.json<{ status: 'APPROVED' | 'REJECTED' }>();
    const corrEnt = new CorrectionEntity(c.env, id);
    if (!await corrEnt.exists()) return notFound(c);
    const correction = await corrEnt.mutate(curr => ({ ...curr, status }));
    if (status === 'APPROVED') {
      const servEnt = new ServiceEntity(c.env, correction.serviceId);
      if (await servEnt.exists()) {
        await servEnt.mutate(s => ({
          ...s,
          ...correction.proposedChanges,
          verified: true
        }));
      }
      const statsEnt = new UserStatsEntity(c.env, correction.userId);
      await statsEnt.mutate(st => ({ ...st, reputation: st.reputation + 50 }));
    }
    return ok(c, correction);
  });
  app.post('/api/validate-urls', async (c) => {
    const body = await c.req.json<{ ids?: string[] }>().catch(() => ({ ids: [] }));
    let targetIds = body.ids || [];
    if (targetIds.length === 0) {
      const { items } = await ServiceEntity.list(c.env, null, 1000);
      targetIds = items.map(i => i.id);
    }
    const results = await Promise.allSettled(targetIds.map(async (id) => {
      const ent = new ServiceEntity(c.env, id);
      const state = await ent.getState();
      if (!state.privacyUrl) return;
      try {
        const resp = await fetch(state.privacyUrl, { method: 'HEAD', redirect: 'follow' });
        const reachable = resp.status >= 200 && resp.status < 400;
        await ent.patch({ reachable, lastCheckedAt: new Date().toISOString() });
      } catch (e) {
        await ent.patch({ reachable: false, lastCheckedAt: new Date().toISOString() });
      }
    }));
    return ok(c, { processed: results.length });
  });
  app.get('/api/stats', async (c) => {
    const { items } = await ServiceEntity.list(c.env, null, 1000);
    const total = items.length;
    const verified = items.filter(i => i.verified).length;
    const reachable = items.filter(i => i.reachable !== false).length;
    const fastWait = items.filter(i => i.wait_days < 30).length;
    return ok(c, { total, verified, reachable, fastWait, accuracy: total > 0 ? (verified/total)*100 : 0 });
  });
}
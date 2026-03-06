import { Hono } from "hono";
import type { Env } from './core-utils';
import { CompanyEntity } from "./entities";
import { ok } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // COMPANIES
  app.get('/api/companies', async (c) => {
    await CompanyEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await CompanyEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : 100);
    return ok(c, page);
  });
}
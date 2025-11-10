import { Hono } from "hono";
import type { Env } from './core-utils';
import { UserEntity, ChatBoardEntity } from "./entities";
import { ok, bad, notFound, isStr } from './core-utils';
import type { InitialNetworkState } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // Aegis Network Sentinel Route
  app.get('/api/network-scan/initial', (c) => {
    const now = Date.now();
    const initialState: InitialNetworkState = {
      devices: [
        { id: 'router-01', name: 'Main Router', ipAddress: '192.168.1.1', macAddress: '00:1B:44:11:3A:B7', type: 'router', status: 'Secure', connectionType: 'Ethernet', lastSeen: now },
        { id: 'laptop-01', name: 'MBP-John', ipAddress: '192.168.1.101', macAddress: 'AC:BC:32:78:9A:00', type: 'laptop', status: 'Secure', connectionType: 'WiFi', lastSeen: now - 60000 },
        { id: 'phone-01', name: 'John\'s iPhone', ipAddress: '192.168.1.102', macAddress: 'B4:F1:DA:22:3B:C1', type: 'phone', status: 'Secure', connectionType: 'WiFi', lastSeen: now - 120000 },
        { id: 'iot-01', name: 'Living Room Cam', ipAddress: '192.168.1.103', macAddress: '78:28:CA:90:00:A1', type: 'iot', status: 'Warning', connectionType: 'WiFi', lastSeen: now - 300000 },
      ],
      events: [
        { id: crypto.randomUUID(), timestamp: now - 10000, level: 'info', message: 'Network scan initiated.' },
        { id: crypto.randomUUID(), timestamp: now - 5000, level: 'info', message: 'Device "MBP-John" connected.', deviceId: 'laptop-01' },
        { id: crypto.randomUUID(), timestamp: now - 2000, level: 'warning', message: 'Unrecognized port scan from 104.22.9.81', deviceId: 'router-01' },
      ],
      traffic: Array.from({ length: 30 }, (_, i) => ({
        time: now - (30 - i) * 2000,
        upload: parseFloat((Math.random() * 5 + 1).toFixed(2)),
        download: parseFloat((Math.random() * 20 + 5).toFixed(2)),
      })),
    };
    return ok(c, initialState);
  });
  app.get('/api/test', (c) => c.json({ success: true, data: { name: 'CF Workers Demo' }}));
  // USERS
  app.get('/api/users', async (c) => {
    await UserEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await UserEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  app.post('/api/users', async (c) => {
    const { name } = (await c.req.json()) as { name?: string };
    if (!name?.trim()) return bad(c, 'name required');
    return ok(c, await UserEntity.create(c.env, { id: crypto.randomUUID(), name: name.trim() }));
  });
  // CHATS
  app.get('/api/chats', async (c) => {
    await ChatBoardEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await ChatBoardEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  app.post('/api/chats', async (c) => {
    const { title } = (await c.req.json()) as { title?: string };
    if (!title?.trim()) return bad(c, 'title required');
    const created = await ChatBoardEntity.create(c.env, { id: crypto.randomUUID(), title: title.trim(), messages: [] });
    return ok(c, { id: created.id, title: created.title });
  });
  // MESSAGES
  app.get('/api/chats/:chatId/messages', async (c) => {
    const chat = new ChatBoardEntity(c.env, c.req.param('chatId'));
    if (!await chat.exists()) return notFound(c, 'chat not found');
    return ok(c, await chat.listMessages());
  });
  app.post('/api/chats/:chatId/messages', async (c) => {
    const chatId = c.req.param('chatId');
    const { userId, text } = (await c.req.json()) as { userId?: string; text?: string };
    if (!isStr(userId) || !text?.trim()) return bad(c, 'userId and text required');
    const chat = new ChatBoardEntity(c.env, chatId);
    if (!await chat.exists()) return notFound(c, 'chat not found');
    return ok(c, await chat.sendMessage(userId, text.trim()));
  });
  // DELETE: Users
  app.delete('/api/users/:id', async (c) => ok(c, { id: c.req.param('id'), deleted: await UserEntity.delete(c.env, c.req.param('id')) }));
  app.post('/api/users/deleteMany', async (c) => {
    const { ids } = (await c.req.json()) as { ids?: string[] };
    const list = ids?.filter(isStr) ?? [];
    if (list.length === 0) return bad(c, 'ids required');
    return ok(c, { deletedCount: await UserEntity.deleteMany(c.env, list), ids: list });
  });
  // DELETE: Chats
  app.delete('/api/chats/:id', async (c) => ok(c, { id: c.req.param('id'), deleted: await ChatBoardEntity.delete(c.env, c.req.param('id')) }));
  app.post('/api/chats/deleteMany', async (c) => {
    const { ids } = (await c.req.json()) as { ids?: string[] };
    const list = ids?.filter(isStr) ?? [];
    if (list.length === 0) return bad(c, 'ids required');
    return ok(c, { deletedCount: await ChatBoardEntity.deleteMany(c.env, list), ids: list });
  });
}
import request from 'supertest';
import { createApp } from '../frameworks/express/app';
process.env.DEMO_MODE = 'true';
import { initializeLogger } from '../shared/logger/Logger';
initializeLogger('./logs', 'error');

describe('keyless tutor API', () => {
  const app = createApp();
  it('reports scripted demo mode', async () => {
    const res = await request(app).get('/health').expect(200);
    expect(res.body.mode).toBe('demo');
  });
  it('returns both labelled agent responses', async () => {
    const res = await request(app).post('/api/chat').send({message: 'Explain fractions'}).expect(200);
    expect(res.body.responses.map((r: {agentPersona: string}) => r.agentPersona)).toEqual(['explainer', 'example_provider']);
    expect(res.body.responses.every((r: {message: string}) => r.message.startsWith('DEMO'))).toBe(true);
  });
  it('rejects invalid requests', async () => {
    await request(app).post('/api/chat').send({message: ''}).expect(400);
    await request(app).post('/api/chat').send({message: 123}).expect(400);
  });
});

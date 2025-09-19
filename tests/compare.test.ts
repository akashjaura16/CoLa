import request from 'supertest';
import app from '../src/index';

describe('compare', () => {
  it('compares cities', async () => {
    const res = await request(app).get('/compare?from=mel&to=syd&income=5000');
    expect(res.status).toBe(200);
    expect(res.body.monthlyTotals).toBeDefined();
  });
});

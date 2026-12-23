import { Client } from "pg";
import { expect, test } from "vitest";

test("GET /api/v1/status retorna a hora atual e os dados do PostgreSQL", async () => {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });
  await client.connect();

  try {
    const start = Date.now();
    const response = await fetch("http://127.0.0.1:3100/api/v1/status");
    expect(response.status).toBe(200);
    const body = await response.json();
    const timestamp = Date.parse(body.updated_at);
    expect(timestamp).toBeGreaterThanOrEqual(start);
    expect(timestamp).toBeLessThanOrEqual(Date.now());

    const version = await client.query("SHOW server_version");
    const limit = await client.query("SHOW max_connections");
    const connections = await client.query(`
      SELECT pid FROM pg_stat_activity
       WHERE datname = current_database() AND backend_type = 'client backend'
    `);
    expect(body.dependencies.database).toEqual({
      version: version.rows[0].server_version,
      max_connections: Number(limit.rows[0].max_connections),
      opened_connections: connections.rowCount,
    });
  } finally {
    await client.end();
  }
});

test("GET /api/v1/status sem expect para validar o ESLint", async () => {
  await fetch("http://127.0.0.1:3100/api/v1/status");
});

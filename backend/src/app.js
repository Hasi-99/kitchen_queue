import path from 'node:path';
import express from 'express';
import mongoose from 'mongoose';

export const app = express();

app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(import.meta.dirname, '../../frontend')));

app.get('/api/health', (req, res) => {
  const dbUp = mongoose.connection.readyState === 1;
  res.status(dbUp ? 200 : 503).json({ status: dbUp ? 'ok' : 'degraded' });
});

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: status < 500 ? err.message : 'Internal server error' });
});
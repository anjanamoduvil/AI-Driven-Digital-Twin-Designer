import express from 'express';
import cors from 'cors';
import { parseNarrative } from '../src/utils/nlParser';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/parse', (req, res) => {
  const { narrative } = req.body || {};
  const result = parseNarrative(typeof narrative === 'string' ? narrative : '');
  res.json(result);
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'ai-digital-twin-stub' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Stub AI backend listening on http://localhost:${port}`);
});

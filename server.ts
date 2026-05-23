import express from 'express';
import { spawn } from 'child_process';
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import crypto from 'crypto';

const app = express();
const PORT = 3000;
const ARTIFACT_DIR = path.join(process.cwd(), 'artifacts');
const UPLOAD_DIR = path.join(process.cwd(), 'uploads');

mkdirSync(ARTIFACT_DIR, { recursive: true });
mkdirSync(UPLOAD_DIR, { recursive: true });

app.use(express.json({ limit: '10mb' }));

function getPythonBin() {
  return process.env.PYTHON_BIN || 'python';
}

function runPython(args: string[]) {
  return new Promise<{ stdout: string; stderr: string; exitCode: number }>((resolve) => {
    const child = spawn(getPythonBin(), args, {
      cwd: process.cwd(),
      env: process.env,
    });

    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString();
    });

    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
    });

    child.on('close', (exitCode) => {
      resolve({ stdout, stderr, exitCode: exitCode ?? 1 });
    });
  });
}

function readJsonFile(filePath: string) {
  if (!existsSync(filePath)) {
    return null;
  }

  return JSON.parse(readFileSync(filePath, 'utf8'));
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.post('/api/train', async (req, res) => {
  const epochs = Number(req.body?.epochs || 6);

  const result = await runPython([
    'scripts/train_fashion_pipeline.py',
    '--artifact-dir', ARTIFACT_DIR,
    '--epochs', String(epochs),
  ]);

  if (result.exitCode !== 0) {
    return res.status(500).json({
      error: result.stderr || 'Training failed.',
      raw: result.stdout,
    });
  }

  try {
    const parsed = JSON.parse(result.stdout);
    return res.json(parsed);
  } catch (error) {
    return res.status(500).json({
      error: 'Training finished but the response could not be parsed.',
      raw: result.stdout,
      stderr: result.stderr,
      details: error instanceof Error ? error.message : String(error),
    });
  }
});

app.get('/api/model-metrics', (_req, res) => {
  const metrics = readJsonFile(path.join(ARTIFACT_DIR, 'metrics.json'));

  if (!metrics) {
    return res.status(404).json({
      error: 'No trained model found. Click Train Model to create the Fashion-MNIST report.',
    });
  }

  res.json(metrics);
});

app.post('/api/predict', async (req, res) => {
  const { imageBase64, model = 'cnn' } = req.body || {};

  if (!imageBase64) {
    return res.status(400).json({ error: 'imageBase64 is required.' });
  }

  const fileName = `${crypto.randomUUID()}.png`;
  const localPath = path.join(UPLOAD_DIR, fileName);

  try {
    const data = imageBase64.replace(/^data:image\/[a-z]+;base64,/, '');
    writeFileSync(localPath, Buffer.from(data, 'base64'));

    const result = await runPython([
      'scripts/predict_fashion_pipeline.py',
      '--artifact-dir', ARTIFACT_DIR,
      '--image-path', localPath,
      '--model', model,
    ]);

    if (result.exitCode !== 0) {
      return res.status(500).json({
        error: result.stderr || 'Prediction failed.',
        raw: result.stdout,
      });
    }

    try {
      const parsed = JSON.parse(result.stdout);
      return res.json(parsed);
    } catch (error) {
      return res.status(500).json({
        error: 'Prediction finished but the response could not be parsed.',
        raw: result.stdout,
        stderr: result.stderr,
        details: error instanceof Error ? error.message : String(error),
      });
    }
  } finally {
    if (existsSync(localPath)) {
      unlinkSync(localPath);
    }
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[FashionMNIST] Running on http://localhost:${PORT}`);
  });
}

startServer();

export default app;

import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Allowlisted n8n webhook endpoints (configured by the app owner)
const DEFAULT_PROD_WEBHOOK =
  'https://automation-n8n.rwsujf.easypanel.host/webhook/dcd2cbc5-b6f1-450c-9b55-de6ca4d6b234';
const DEFAULT_TEST_WEBHOOK =
  'https://automation-n8n.rwsujf.easypanel.host/webhook-test/dcd2cbc5-b6f1-450c-9b55-de6ca4d6b234';

type WebhookMode = 'production' | 'test';

function resolveAllowedWebhookUrl(mode: WebhookMode): string {
  const rawUrl =
    mode === 'test'
      ? process.env.N8N_WEBHOOK_TEST_URL || DEFAULT_TEST_WEBHOOK
      : process.env.N8N_WEBHOOK_PROD_URL || DEFAULT_PROD_WEBHOOK;

  const parsed = new URL(rawUrl);
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Konfigurasi protokol webhook tidak valid.');
  }
  return parsed.toString();
}

function extractWebhookReply(payload: unknown): {
  reply: string;
  assistantName?: string;
} {
  if (typeof payload === 'string') {
    return { reply: payload.trim() };
  }

  if (Array.isArray(payload) && payload.length > 0) {
    return extractWebhookReply(payload[0]);
  }

  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>;

    const nameCandidates = [
      record.webhookName,
      record.assistantName,
      record.botName,
      record.agentName,
      record.sender,
      record.name,
    ];
    const assistantName = nameCandidates.find(
      (value): value is string => typeof value === 'string' && value.trim().length > 0,
    );

    const textCandidates = [
      record.output,
      record.reply,
      record.response,
      record.message,
      record.text,
      record.answer,
      record.content,
      record.result,
    ];

    for (const candidate of textCandidates) {
      if (typeof candidate === 'string' && candidate.trim().length > 0) {
        return { reply: candidate.trim(), assistantName: assistantName?.trim() };
      }
      if (candidate && typeof candidate === 'object') {
        const nested = extractWebhookReply(candidate);
        if (nested.reply) {
          return {
            reply: nested.reply,
            assistantName: nested.assistantName || assistantName?.trim(),
          };
        }
      }
    }

    if (record.data !== undefined) {
      const nestedData = extractWebhookReply(record.data);
      if (nestedData.reply) {
        return {
          reply: nestedData.reply,
          assistantName: nestedData.assistantName || assistantName?.trim(),
        };
      }
    }

    // Fallback: format compact JSON if n8n returns custom object fields
    const serialized = JSON.stringify(record, null, 2);
    if (serialized && serialized !== '{}') {
      return { reply: serialized, assistantName: assistantName?.trim() };
    }
  }

  return { reply: '' };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  // Server-side proxy endpoint for n8n chat webhook (avoids browser CORS issues & validates inputs)
  app.post('/api/n8n-chat', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';
      const rawMode = body?.mode === 'test' ? 'test' : 'production';
      const rawSessionId =
        typeof body?.sessionId === 'string' && /^[a-zA-Z0-9_-]{4,128}$/.test(body.sessionId)
          ? body.sessionId
          : 'ecodaya-session';

      if (!rawMessage) {
        res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
        return;
      }

      if (rawMessage.length > 2000) {
        res.status(400).json({ error: 'Pesan terlalu panjang (maksimal 2.000 karakter).' });
        return;
      }

      const targetUrl = resolveAllowedWebhookUrl(rawMode);

      const n8nResponse = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain;q=0.9',
        },
        body: JSON.stringify({
          chatInput: rawMessage,
          message: rawMessage,
          sessionId: rawSessionId,
          mode: rawMode,
          source: 'ecodaya-web',
          timestamp: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(30000),
      });

      const contentType = n8nResponse.headers.get('content-type') || '';
      const rawText = await n8nResponse.text();

      if (!n8nResponse.ok) {
        let friendlyError = `Webhook n8n merespons dengan status ${n8nResponse.status}.`;
        if (n8nResponse.status === 404 && rawMode === 'test') {
          friendlyError =
            'Webhook Test belum mendengarkan di n8n. Klik "Execute workflow" di editor n8n lalu kirim pesan lagi, atau beralih ke mode Production.';
        } else if (n8nResponse.status === 404 && rawMode === 'production') {
          friendlyError =
            'Webhook Production tidak ditemukan (404). Pastikan workflow n8n sudah diaktifkan (Active) atau coba mode Test.';
        }
        res.status(n8nResponse.status >= 400 && n8nResponse.status < 600 ? n8nResponse.status : 502).json({
          error: friendlyError,
          mode: rawMode,
        });
        return;
      }

      let parsedPayload: unknown = rawText;
      if (contentType.includes('application/json') || rawText.trim().startsWith('{') || rawText.trim().startsWith('[')) {
        try {
          parsedPayload = JSON.parse(rawText);
        } catch {
          parsedPayload = rawText;
        }
      }

      const { reply, assistantName } = extractWebhookReply(parsedPayload);
      const finalReply =
        reply ||
        'Webhook n8n berhasil menerima pesan, namun node "Respond to Webhook" belum mengembalikan isi teks balasan.';

      res.json({
        reply: finalReply,
        assistantName,
        mode: rawMode,
      });
    } catch (error) {
      const isTimeout = error instanceof Error && error.name === 'TimeoutError';
      res.status(isTimeout ? 504 : 502).json({
        error: isTimeout
          ? 'Permintaan ke webhook n8n melewati batas waktu (30 detik). Silakan coba lagi.'
          : 'Gagal terhubung ke server webhook n8n. Periksa koneksi atau status workflow n8n Anda.',
      });
    }
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build belum tersedia. Jalankan npm run build terlebih dahulu.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EcoDaya server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

#!/usr/bin/env node
/**
 * Локальный мок HTTP для визуальной проверки экрана «Мои объявления».
 *
 * Запуск:
 *   cd satib && node dev/mock-ads-server.mjs
 *   # или: pnpm --dir satib run mock:ads-server
 *
 * В .env (или при старте Expo):
 *   EXPO_PUBLIC_SATIB_SERVER_API_URL=http://127.0.0.1:8787
 *
 * Хосты:
 *   - iOS Simulator / macOS: http://127.0.0.1:8787
 *   - Android emulator: http://10.0.2.2:8787
 *   - Физическое устройство: IP машины в LAN, порт 8787
 *
 * Клиент ходит на baseURL + /serverApi → здесь маршрут /serverApi/ads/my
 */

import http from 'node:http';
import { URL } from 'node:url';

const PORT = Number(process.env.MOCK_ADS_PORT || 8787);
class MockAdsLogger {
  constructor(prefix = '[mock-ads]') {
    this.prefix = prefix;
  }

  info(event, fields = undefined) {
    console.info(this.prefix, { event, ...(fields ?? {}) });
  }
}

const logger = new MockAdsLogger();

/** Тестовые объявления в формате, близком к AdListItemDto. */
function makeCatalog() {
  const statuses = ['ACTIVE', 'PENDING_MODERATION', 'ARCHIVED', 'DRAFT'];
  const out = [];
  for (let i = 1; i <= 25; i++) {
    const st = statuses[i % statuses.length];
    const withPhoto = i % 3 !== 0;
    out.push({
      id: `mock-ad-${String(i).padStart(3, '0')}`,
      title: `Тестовое объявление ${i} — поиск iphone-${i % 5}`,
      status: st,
      views: 10 + i,
      price: 100000 + i * 1000,
      currency: 'UZS',
      createdAt: new Date(Date.now() - i * 3600_000).toISOString(),
      addressRaw: `г. Ташкент, ул. Моковая, ${i}`,
      previewUrl: withPhoto ? `https://picsum.photos/seed/satib${i}/200/200` : null,
      photos: withPhoto
        ? [{ id: `ph-${i}`, position: 0, url: `https://picsum.photos/seed/satib${i}/400/400` }]
        : [],
      paidStatus:
        i % 4 === 0
          ? [
              {
                id: `ps-${i}`,
                code: 'TOP',
                activeFrom: new Date().toISOString(),
                activeUntil: new Date(Date.now() + 86400_000).toISOString(),
                autoRenew: false,
                status: 'ACTIVE',
              },
            ]
          : [],
    });
  }
  return out;
}

const CATALOG = makeCatalog();

function json(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
  });
  res.end(payload);
}

function filterCatalog({ searchQ, status }) {
  let rows = [...CATALOG];
  if (status) {
    rows = rows.filter((x) => String(x.status) === status);
  }
  if (searchQ) {
    rows = rows.filter((x) => String(x.title ?? '').toLowerCase().includes(searchQ));
  }
  return rows;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const path = url.pathname;

  logger.info('request', {
    method: req.method,
    path,
    search: url.search || '',
  });

  if (req.method === 'GET' && path === '/serverApi/ads/my') {
    const page = Math.max(1, Number(url.searchParams.get('page') || 1) || 1);
    const limit = Math.min(50, Math.max(1, Number(url.searchParams.get('limit') || 10) || 10));
    const searchQ = (url.searchParams.get('search') || '').trim().toLowerCase();
    const status = url.searchParams.get('status');
    const filtered = filterCatalog({ searchQ, status });
    const total = filtered.length;
    const start = (page - 1) * limit;
    const data = filtered.slice(start, start + limit);
    json(res, 200, { data, page, perPage: limit, total });
    return;
  }

  if (req.method === 'POST' && /^\/serverApi\/ads\/[^/]+\/promote$/.test(path)) {
    json(res, 200, { status: 'OK', redirectUrl: null });
    return;
  }
  if (req.method === 'POST' && /^\/serverApi\/ads\/[^/]+\/bump-free$/.test(path)) {
    json(res, 200, { id: 'bump', status: 'ACTIVE', autoBump: true });
    return;
  }
  if (req.method === 'PATCH' && /^\/serverApi\/ads\/[^/]+\/archive$/.test(path)) {
    json(res, 200, { status: 'ARCHIVED' });
    return;
  }

  json(res, 404, { message: 'mock: not found', path });
});

server.listen(PORT, '0.0.0.0', () => {
  logger.info('server.started', {
    url: `http://127.0.0.1:${PORT}`,
    route: 'serverApi/ads/my',
  });
});

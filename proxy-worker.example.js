/**
 * 面試防雷考官｜Stage 2 商業公開版 Cloudflare Worker 安全代理範本
 * ============================================================
 * 在 Cloudflare Workers 後台設定環境變數 `GEMINI_API_KEY`，
 * 再將 Worker URL 寫入或填入前端代理端點，即可讓所有買家免填 Key 直接使用，
 * 且你的 API Key 永遠藏在伺服器端不會外洩。
 */

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: { message: 'Method Not Allowed' } }), {
        status: 405,
        headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }
    if (!env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: { message: 'Missing GEMINI_API_KEY' } }), {
        status: 500,
        headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }

    const model = env.GEMINI_MODEL || 'gemini-flash-latest';
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: await request.text()
      }
    );
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: { ...cors, 'Content-Type': 'application/json' }
    });
  }
};

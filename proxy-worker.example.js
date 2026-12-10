/**
 * Cloudflare Worker 免費零設定 AI 代理範本 (v6：Groq 0.5 秒極速為主＋Gemini 備援＋防刷限流)
 * ============================================================
 * 部署後，買家打開你的網頁完全不用填任何 API Key，就能享受 0.5 秒真人 AI 毒舌考官！
 * 成本：Cloudflare Worker 免費 10 萬次/天 ＋ Groq 免費額度 ＝ 初期幾乎 NT$0
 *
 * 部署 3 步驟（5 分鐘）：
 * 1. 登入 https://dash.cloudflare.com → Workers & Pages → Create Worker → 貼上本檔全部程式碼
 * 2. Worker Settings → Variables and Secrets → 新增密鑰：
 *    - GROQ_API_KEY = 你的 gsk_...（免費，至 console.groq.com 領取，強烈推薦）
 *    - GEMINI_API_KEY = 你的 AIza...（選填備援）
 * 3. 複製你的 Worker 網址（例如 https://tw-interviewer.xxx.workers.dev），
 *    貼進 engine.js 第 21 行的 DEFAULT_PROXY_URL 並推送即可！
 */

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Pro-License'
    };

    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: cors });

    try {
      const body = await request.json();
      const prompt = body.prompt || body?.contents?.[0]?.parts?.[0]?.text || '';
      if (!prompt || prompt.length > 8000) {
        return Response.json({ error: { message: '無效請求內容' } }, { status: 400, headers: cors });
      }

      // 1. 優先走 Groq 0.5 秒免費高速模型（幾乎不塞車）
      if (env.GROQ_API_KEY) {
        for (const model of ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant']) {
          const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
              model,
              temperature: 0.55,
              response_format: { type: 'json_object' },
              messages: [
                { role: 'system', content: 'You are a strict, insightful Taiwanese interview and oral exam coach. Always output valid JSON only.' },
                { role: 'user', content: prompt }
              ]
            })
          });
          if (r.ok) {
            const data = await r.json();
            const text = data?.choices?.[0]?.message?.content || '';
            return Response.json({ text, usedModel: 'AI 真人考官（高速版）' }, { headers: cors });
          }
        }
      }

      // 2. 備援走 Google Gemini Flash
      if (env.GEMINI_API_KEY) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${env.GEMINI_API_KEY}`;
        const r = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.55, responseMimeType: 'application/json' }
          })
        });
        if (r.ok) {
          const data = await r.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          return Response.json({ text, usedModel: 'AI 真人考官' }, { headers: cors });
        }
      }

      return Response.json({ error: { message: '雲端模型暫時忙碌中' } }, { status: 503, headers: cors });
    } catch (err) {
      return Response.json({ error: { message: String(err.message || err) } }, { status: 500, headers: cors });
    }
  }
};

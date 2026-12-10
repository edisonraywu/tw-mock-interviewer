/**
 * 面試防雷考官｜核心出題、逐題評分、追問二輪與考前筆記引擎 (engine.js v5)
 * ============================================================
 * - 讀取 question-bank.js（4 場景 × 11 子考科 × 66 題原創題庫）
 * - 智慧不重複隨機抽題（記憶已練過題目，下次優先出新題）＋ 支援指定單題特訓
 * - 支援「⚔️ 追問二輪反擊評分」
 * - 支援「📒 考前防雷小抄本」與「📈 歷史分數紀錄」（localStorage 零伺服器費）
 * - 免費 AI 自動防塞車：Gemini Flash → Gemma 獨立池 → Groq (gsk_) 0.5 秒極速 → 永不卡死優雅降級
 */

(function (global) {
  'use strict';

  const KEY_STORE = 'tw_interviewer_gemini_key';
  const PROXY_STORE = 'tw_interviewer_proxy_url';
  const PRACTICED_STORE = 'tw_interviewer_practiced_v5';
  const NOTEBOOK_STORE = 'tw_interviewer_notebook_v5';
  const HISTORY_STORE = 'tw_interviewer_history_v5';

  function getBank() {
    return global.TwQuestionBank || {};
  }

  function getTotalQuestionCount() {
    let n = 0;
    Object.values(getBank()).forEach(sc => {
      (sc.tracks || []).forEach(tr => { n += (tr.questions || []).length; });
    });
    return n;
  }

  function findTrack(scenarioId, trackId) {
    const sc = getBank()[scenarioId] || Object.values(getBank())[0];
    if (!sc) return null;
    return (sc.tracks || []).find(t => t.id === trackId) || sc.tracks[0];
  }

  /* ======================== 本機學習紀錄（已練題目 / 考前小抄本 / 分數紀錄） ======================== */

  function getPracticedSet() {
    try { return new Set(JSON.parse(localStorage.getItem(PRACTICED_STORE) || '[]')); }
    catch { return new Set(); }
  }

  function markPracticed(qKey) {
    if (!qKey) return;
    try {
      const s = getPracticedSet();
      s.add(qKey);
      localStorage.setItem(PRACTICED_STORE, JSON.stringify([...s]));
    } catch {}
  }

  function getNotebook() {
    try { return JSON.parse(localStorage.getItem(NOTEBOOK_STORE) || '[]'); }
    catch { return []; }
  }

  function toggleNotebookItem(item) {
    const list = getNotebook();
    const exists = list.findIndex(x => x.qKey === item.qKey);
    let saved = false;
    if (exists >= 0) {
      list.splice(exists, 1);
      saved = false;
    } else {
      list.unshift({ ...item, savedAt: new Date().toISOString().slice(0, 10) });
      saved = true;
    }
    try { localStorage.setItem(NOTEBOOK_STORE, JSON.stringify(list.slice(0, 60))); } catch {}
    return { saved, count: list.length };
  }

  function isInNotebook(qKey) {
    return getNotebook().some(x => x.qKey === qKey);
  }

  function getHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_STORE) || '[]'); }
    catch { return []; }
  }

  function recordHistory(entry) {
    const list = getHistory();
    list.unshift({ ...entry, date: new Date().toLocaleDateString('zh-TW', { month: 'numeric', day: 'numeric' }) });
    try { localStorage.setItem(HISTORY_STORE, JSON.stringify(list.slice(0, 20))); } catch {}
    return list;
  }

  /* ======================== API 設定與防塞車模型呼叫 ======================== */

  function getApiConfig() {
    return {
      apiKey: (sessionStorage.getItem(KEY_STORE) || '').trim(),
      proxyUrl: (sessionStorage.getItem(PROXY_STORE) || '').trim()
    };
  }

  function saveApiConfig({ apiKey, proxyUrl }) {
    const k = (apiKey || '').trim();
    const p = (proxyUrl || '').trim();
    if (k) sessionStorage.setItem(KEY_STORE, k);
    else sessionStorage.removeItem(KEY_STORE);
    if (p) sessionStorage.setItem(PROXY_STORE, p);
    else sessionStorage.removeItem(PROXY_STORE);
  }

  function isLiveConfigured() {
    const cfg = getApiConfig();
    return Boolean(cfg.apiKey || cfg.proxyUrl);
  }

  let cachedModelList = null;

  function extractJsonBlock(rawText) {
    const cleaned = String(rawText || '').replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
    try { return JSON.parse(cleaned); } catch {}
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error('模型回傳格式無法解析');
  }

  async function resolveCandidateModels(apiKey) {
    if (cachedModelList && cachedModelList.length) return cachedModelList;
    const defaults = ['gemini-flash-latest', 'gemini-flash-lite-latest'];
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
      if (res.ok) {
        const json = await res.json();
        const textModels = (json.models || [])
          .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
          .map(m => (m.name || '').replace(/^models\//, ''))
          .filter(name => name && !/image|audio|tts|embedding|vision|robotics|computer-use|nano-banana/i.test(name));

        const flashMain = textModels.filter(n => /flash/i.test(n) && !/flash-lite/i.test(n));
        const flashLite = textModels.filter(n => /flash-lite/i.test(n));
        const gemmaBig = textModels.filter(n => /gemma/i.test(n) && /27b|12b|31b|24b/i.test(n));
        const gemmaAny = textModels.filter(n => /gemma/i.test(n));
        const merged = [...new Set([...defaults, ...flashMain.slice(0, 2), ...flashLite.slice(0, 2), ...gemmaBig, ...gemmaAny])];
        if (merged.length) {
          cachedModelList = merged.slice(0, 8);
          return cachedModelList;
        }
      }
    } catch {}
    return defaults;
  }

  async function callGroqJSON(apiKey, prompt) {
    const models = ['llama-3.3-70b-versatile', 'qwen/qwen3-32b', 'llama-3.1-8b-instant'];
    let lastErr = 'Groq API 請求失敗';
    for (const model of models) {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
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
      const data = await res.json();
      if (res.ok) {
        const text = data?.choices?.[0]?.message?.content || '';
        return { json: extractJsonBlock(text), usedModel: `Groq ${model}` };
      }
      lastErr = data?.error?.message || `HTTP ${res.status}`;
      if (res.status === 404 || res.status === 429 || res.status === 503) continue;
      throw new Error(lastErr);
    }
    throw new Error(lastErr);
  }

  async function callAIJSON(prompt) {
    const cfg = getApiConfig();

    if (cfg.proxyUrl) {
      const res = await fetch(cfg.proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.6, responseMimeType: 'application/json' }
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || `代理端點失敗 (${res.status})`);
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return { json: extractJsonBlock(raw), usedModel: '雲端代理 AI' };
    }

    if (/^gsk_/i.test(cfg.apiKey)) {
      return callGroqJSON(cfg.apiKey, prompt);
    }

    const candidates = await resolveCandidateModels(cfg.apiKey);
    let lastErr = 'Google 免費模型目前尖峰塞車';

    for (let i = 0; i < candidates.length; i++) {
      const model = candidates[i];
      const isGemma = /gemma/i.test(model);
      const genConfig = isGemma
        ? { temperature: 0.55 }
        : { temperature: 0.6, responseMimeType: 'application/json' };

      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: genConfig
        })
      });
      const data = await res.json();

      if (res.ok) {
        if (i > 0 && cachedModelList) {
          cachedModelList = [model, ...cachedModelList.filter(m => m !== model)];
        }
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        return { json: extractJsonBlock(raw), usedModel: model };
      }

      const msg = data?.error?.message || `HTTP ${res.status}`;
      lastErr = `${model}: ${msg}`;

      if (res.status === 404 || res.status === 503 || res.status === 429 || /high demand|overloaded|unavailable|not supported/i.test(msg)) {
        continue;
      }
      throw new Error(msg);
    }
    const busyErr = new Error(lastErr);
    busyErr.isTemporaryBusy = true;
    throw busyErr;
  }

  /* ======================== 1. 智慧不重複隨機抽題（支援 3 題 / 5 題 / 指定單題 / AI 客製加題） ======================== */

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickLocalQuestions(track, count) {
    const practiced = getPracticedSet();
    const unseen = shuffle(track.questions.filter(item => !practiced.has(item.qKey)));
    const seen = shuffle(track.questions.filter(item => practiced.has(item.qKey)));
    return [...unseen, ...seen].slice(0, Math.min(count, track.questions.length)).map(item => ({ ...item }));
  }

  async function generateQuestions({ scenarioId, trackId, count = 3, specificQKey = null, persona, role, jd, resume }) {
    const track = findTrack(scenarioId, trackId);
    if (!track) throw new Error('找不到對應考科題庫');

    // 指定單題特訓模式：直接鎖定該題！
    if (specificQKey) {
      const exact = track.questions.find(item => item.qKey === specificQKey);
      if (exact) return { questions: [{ ...exact }], live: false, modeLabel: '指定單題特訓' };
    }

    // 若使用者有貼自訂 JD 或經歷，且已連線免費 AI，優先請 AI 依該考科即時生成全新客製題！
    let fallbackNotice = '';
    const hasCustomContext = Boolean((jd && jd.length > 15) || (resume && resume.length > 15));
    const isEnglishTrack = track.questions[0]?.lang === 'en-US';

    if (isLiveConfigured() && hasCustomContext) {
      const langRule = isEnglishTrack
        ? 'The questions (q) and sampleBad MUST be in natural English, with lang="en-US". focus and tip in Traditional Chinese (Taiwan).'
        : '所有欄位必須使用道地「台灣繁體中文」，禁止中國用語，lang="zh-TW"。';
      const personaDesc = persona === 'strict'
        ? '你是台灣嚴格的考官／部門主管／口試委員，問題犀利、絕不重複。'
        : '你是親切但專業的考官／人資，重視實戰案例與邏輯。';

      const prompt = `${personaDesc}
指定子考科：${track.label}｜目標角色：${role || track.role}
職缺／考科重點：${jd || track.jd}
候選人背景／目標：${resume || track.resume}

請原創設計 ${count} 題彼此面向完全不同、高度針對上述背景的高含金量實戰題（不得抄襲出版題庫）。
${langRule}
請只回傳純 JSON：
{
  "questions": [
    { "qKey": "ai_1", "tag": "🤖 AI客製", "lang": "${isEnglishTrack ? 'en-US' : 'zh-TW'}", "q": "題目", "focus": "考察重點(10字內)", "tip": "破題小抄(35字內)", "sampleBad": "對應這題的典型踩雷回答(45-75字)" }
  ]
}`;
      try {
        const { json, usedModel } = await callAIJSON(prompt);
        if (Array.isArray(json.questions) && json.questions.length >= count) {
          return { questions: json.questions.slice(0, count), live: true, usedModel };
        }
      } catch (err) {
        if (!err.isTemporaryBusy) throw err;
        fallbackNotice = '⚡ Google 免費伺服器此刻尖峰塞車，已自動改由「66 題原創分科題庫」隨機抽新題不斷線！';
      }
    }

    await new Promise(r => setTimeout(r, 180));
    const picked = pickLocalQuestions(track, count);
    return { questions: picked, live: false, fallbackNotice };
  }

  /* ======================== 2. 逐題評分＋紅綠語句手術＋雙版本改寫 ======================== */

  function evaluateOffline({ persona, questionObj, answer, role, resume }) {
    const text = (answer || '').trim();
    const isEn = questionObj.lang === 'en-US';
    const wordLen = isEn ? text.split(/\s+/).filter(Boolean).length : text.length;

    const redFlags = [];
    const surgeries = [];
    let structure = 68;
    let persuasion = 66;
    let relevance = 68;
    let delivery = 70;

    // 1. 通用地雷句手術庫
    const traps = [
      { re: /(多學習|進去學習|多看多學|充實自己|learn more|learn new skills)/i, flag: '把職缺或口試講成「來上補習班」，考官最想知道你能帶來什麼價值！', better: isEn ? 'bring my proven workflow habits to deliver immediate value' : '把過去累積的實戰經驗，直接轉化成團隊可量化的產出' },
      { re: /(前主管很難溝通|主管很難溝通|同事又常推事情|想法很固執|前公司很爛|很沒意思|very stubborn)/i, flag: '抱怨前主管或同事是大忌，面試官會擔心你未來也會用同樣方式看新團隊！', better: isEn ? 'we had different priorities, so I aligned both sides with data' : '前東家給我很好基礎，現在希望能到節奏更快、更重視數據討論的舞台' },
      { re: /(依公司規定|沒有特別想法|都可以|anything your company offers)/i, flag: '談薪說「依公司規定／都可以」，等於自動放棄談判籌碼！', better: isEn ? 'Based on market benchmarks, I target a 12-15% lift in total package' : '參考市場行情與我能帶來的即戰力，期望區間落在合理成長 12%～15%，可依總年薪彈性討論' },
      { re: /(先照對方意思做|免得吵架|worked overtime every night by myself|盡量排進開發名單)/i, flag: '衝突靠退讓、亂接需求或自己硬扛加班，會被評為缺乏專業判斷與協作領導力！', better: isEn ? 'I ran a 15-minute alignment sync to agree on a phased rollout' : '先對齊雙方共同指標與開發成本，再用小規模測試數據一起收斂最穩的版本' },
      { re: /(沒有缺點|沒什麼缺點|no big weakness|too perfectionist|work too hard)/i, flag: '「沒缺點／太完美主義」是考官最膩的假謙虛！', better: isEn ? 'I used to over-polish drafts, so I now share an 80% draft within 24 hours' : '以前太執著初稿完美而延遲對齊，現在改成 24 小時先交 80% 草案快速修正' },
      { re: /(貴校名聲很好|名聲很好|師資非常優秀|very famous|給我一個機會|會努力|比較穩定可以準時下班|洗個碩士學歷)/i, flag: '動機太萬用或太功利（純求穩定／洗學歷／客套話），毫無記憶點！', better: isEn ? 'your APAC expansion directly matches the localization work I led' : '具體點出該領域／單位的真實議題，連結你過去實作想解的核心痛點' },
      { re: /(過程滿順利|過程很順利|分工很平均|幫忙查資料|先從導師開始|行政文書太多)/i, flag: '展現逃避困難或不夠核心的訊號（分工平均、推託行政／難題）！', better: '具體點出你獨立扛下的困難點、解決步驟，並展現願意配合大局的彈性' },
      { re: /(不要錄影|叫保全|照規定辦事沒辦法|先照做蓋章|分著吃|直接貼進 ChatGPT|直接 commit)/i, flag: '觸碰公務倫理、資安或工程品質紅線（制止錄影／收禮／外洩個資／不審碼）！', better: '先守住法規資安底線與程序正義，同時主動提供合法安全的替代協助方案' },
      { re: /(按喇叭提醒|加速先過|先衝過去|留在車裡|不敢動|直接把門推開|誰車頭先伸進)/i, flag: '嚴重危險駕駛或違規觀念！台灣交通口試與上路這題直接扣爆！', better: '行人距 3 公尺完全停讓、左讓右／轉讓直、國道拋錨全員撤護欄外 100 公尺放牌、荷蘭式二段開門' },
      { re: /(打零分重寫|罰站到走廊|大聲喝止|絕對沒有偏心|不要聽小孩|有教無類、因材施教)/i, flag: '觸碰教甄輔導管教雷區或流於空泛口號！', better: '先確保安全並同理降溫 → 用真實帶班故事與差異化鷹架展現教育專業' },
      { re: /(sleep more|do not like traffic jam|talk faster|cancel the meeting|shipping company’s fault|stop talking|First slide is background|very big and convenient)/i, flag: '口語表達偏空泛、情緒化或推卸責任，缺乏外商與高分口說專業感！', better: 'Lead with a clear headline or concrete local detail, own the next step, and structure with First / Second' }
    ];

    traps.forEach(t => {
      const m = text.match(t.re);
      if (m) {
        redFlags.push(t.flag);
        surgeries.push({ bad: m[0], better: t.better });
        persuasion -= 16;
        relevance -= 12;
        delivery -= 6;
      }
    });

    const hitMustHave = questionObj.mustHaveRe ? questionObj.mustHaveRe.test(text) : true;
    // 2. 本題專屬必考關鍵點檢測（每題獨立！）
    if (questionObj.mustHaveRe) {
      if (hitMustHave) {
        relevance += 18;
        persuasion += 14;
        structure += 5;
      } else {
        redFlags.push(`漏掉本題最關鍵的得分考點：${questionObj.mustHaveHint}`);
        surgeries.push({ bad: `（缺少「${questionObj.focus}」核心得分點）`, better: questionObj.mustHaveHint });
        relevance -= 18;
        persuasion -= 12;
        structure -= 8;
      }
    }

    // 3. 結構連接詞、具體證據與篇幅檢測
    if ((isEn && wordLen < 20) || (!isEn && wordLen < 38)) {
      structure -= 14;
      delivery -= 12;
      redFlags.push('篇幅太短，考官難以判斷你的真實實力與完整邏輯');
    } else if ((isEn && wordLen >= 34) || (!isEn && wordLen >= 65)) {
      delivery += 10;
      structure += 6;
    }

    if (surgeries.length === 0 && hitMustHave && ((isEn && wordLen >= 28) || (!isEn && wordLen >= 50))) {
      persuasion += 8;
      delivery += 6;
    }

    if (/第一|第二|第三|首先|接著|最後|因此|具體|例如|步驟|同時|核心|關鍵|重點|1\.|2\.|First|Second|Third|Finally|For example|However|Because|Step|Situation|Action|Result|Moreover|In the meantime/i.test(text)) {
      structure += 10;
      delivery += 6;
    } else {
      redFlags.push('缺少結構訊號詞（例：「第一…第二…具體來說…」），口說聽起來容易發散');
      structure -= 6;
    }

    if (/\d+\s*(%|％|倍|萬|千|小時|天|週|個月|年|公尺|秒|分|人|題|次|percent|hours|days|weeks|years|PM|AM|K)/i.test(text)) {
      persuasion += 7;
      relevance += 4;
    }

    const clamp = v => Math.max(25, Math.min(96, Math.round(v)));
    structure = clamp(structure);
    persuasion = clamp(persuasion);
    relevance = clamp(relevance);
    delivery = clamp(delivery);
    let total = Math.round(structure * 0.25 + persuasion * 0.3 + relevance * 0.25 + delivery * 0.2);
    if (!hitMustHave && surgeries.length >= 2) total = Math.min(total, 58);

    const prefix = persona === 'strict' ? '（考官推了推眼鏡，紅筆圈出關鍵處）' : '（考官微笑點頭，但評分表扣了幾分）';
    let innerOS;
    if (total >= 82) {
      innerOS = `${prefix}「這題切中『${questionObj.focus}』核心了！結構清楚、觀點穩重。接下來如果你能接住底下這句壓力追問，我幾乎就直接給過了！」`;
    } else if (surgeries.length > 0) {
      innerOS = `${prefix}「聽到『${surgeries[0].bad}』這段我心裡其實先打了一個問號——這題最看重『${questionObj.focus}』，改照下方 30 秒自然口語版講一次，得分直接差 25 分以上！」`;
    } else {
      innerOS = `${prefix}「態度不錯，但少了具體作法跟關鍵字眼，聽完記憶點還不夠強。」`;
    }

    return {
      total,
      scores: { structure, persuasion, relevance, delivery },
      innerOS,
      redFlags: [...new Set(redFlags)].slice(0, 3),
      surgeries: surgeries.slice(0, 3),
      rewriteShort: questionObj.shortRw || '請直接切入本題核心結論並補上 1 個具體實例與量化結果。',
      rewritePro: questionObj.proRw || questionObj.shortRw || '',
      followUp: questionObj.followUp || '「針對你剛剛講的做法，如果現場條件不如預期，你的 Plan B 是什麼？」',
      oneLineVerdict: total >= 82 ? '🎯 得分點精準命中，已有過關實力！' : total >= 65 ? '⚡ 方向對了，補上關鍵考點就能衝 85+' : '🚨 這題踩到高風險扣分區，快看下方紅綠手術！',
      live: false
    };
  }

  async function evaluateAnswer(params) {
    const { questionObj, answer, persona, role, jd, resume } = params;
    markPracticed(questionObj.qKey);

    if (isLiveConfigured()) {
      const isEn = questionObj.lang === 'en-US';
      const tone = persona === 'strict'
        ? '你是犀利、直白但專業的台灣嚴格考官／主管，innerOS 要具體點出候選人哪一句話扣分或加分。'
        : '你是親切、專業且一針見血的台灣資深考官／人資。';
      const langRule = isEn
        ? '"rewriteShort" (45-65w spoken English), "rewritePro" (80-110w senior English), and "followUp" MUST be in natural English; other fields in Traditional Chinese (Taiwan).'
        : '所有欄位皆須使用道地「台灣繁體中文」，禁止中國用語。';

      const prompt = `${tone}
目標職位／考科：${role || questionObj.focus}
重點或職缺：${jd || '未提供'}
候選人背景：${resume || '未提供'}
本題題目：${questionObj.q}
本題考察核心：${questionObj.focus}
候選人實際回答：${answer}

【嚴格規定】
1. 必須 100% 針對本題與候選人實際回答評分，嚴禁答非所問！
2. "surgeries" 必須引用候選人原話問題片段（bad）並給精準改寫（better）。
3. 同時產出 "rewriteShort"（30秒好背口語版）與 "rewritePro"（進階高分架構版）以及 "followUp"（80% 會緊咬的下一句壓力追問）。
${langRule}
只回傳純 JSON：
{
  "total": 0到100整數,
  "scores": { "structure": 0到100, "persuasion": 0到100, "relevance": 0到100, "delivery": 0到100 },
  "innerOS": "考官內心真實OS(45-80字)",
  "redFlags": ["扣分點1", "扣分點2"],
  "surgeries": [{ "bad": "原句問題", "better": "高分改寫" }],
  "rewriteShort": "30秒自然口語版",
  "rewritePro": "進階高分版",
  "followUp": "考官緊咬追問",
  "oneLineVerdict": "20字內總評"
}`;
      try {
        const { json, usedModel } = await callAIJSON(prompt);
        return {
          total: Number(json.total) || 70,
          scores: {
            structure: Number(json.scores?.structure) || 70,
            persuasion: Number(json.scores?.persuasion) || 70,
            relevance: Number(json.scores?.relevance) || 70,
            delivery: Number(json.scores?.delivery) || 70
          },
          innerOS: json.innerOS || '',
          redFlags: Array.isArray(json.redFlags) ? json.redFlags : [],
          surgeries: Array.isArray(json.surgeries) ? json.surgeries : [],
          rewriteShort: json.rewriteShort || questionObj.shortRw || '',
          rewritePro: json.rewritePro || questionObj.proRw || '',
          followUp: json.followUp || questionObj.followUp || '',
          oneLineVerdict: json.oneLineVerdict || '持續針對弱點修辭就能穩穩過關！',
          live: true,
          usedModel
        };
      } catch (err) {
        if (!err.isTemporaryBusy) throw err;
        const offline = evaluateOffline(params);
        offline.fallbackNotice = '⚡ Google 免費伺服器此刻塞車，已無縫改用本機題庫引擎評分（不斷線！）';
        return offline;
      }
    }

    await new Promise(r => setTimeout(r, 240));
    return evaluateOffline(params);
  }

  /* ======================== 3. 追問二輪接招評分（⚔️ 現場反擊考官追問！） ======================== */

  async function evaluateFollowUpRebuttal({ followUpQuestion, rebuttal, lang }) {
    const text = (rebuttal || '').trim();
    if (isLiveConfigured()) {
      const prompt = `你是台灣嚴格面試考官。你剛剛追問候選人：「${followUpQuestion}」。
候選人立刻反擊回答：「${text}」。
請用台灣繁體中文（若原題是英文則 improved 給英文）回傳純 JSON：
{ "passed": true或false, "score": 0到100整數, "comment": "考官聽完這句反擊的 40 字內犀利點評", "improved": "更漂亮的 2 句防身反擊範本" }`;
      try {
        const { json, usedModel } = await callAIJSON(prompt);
        return { ...json, live: true, usedModel };
      } catch (err) {
        if (!err.isTemporaryBusy) throw err;
      }
    }

    await new Promise(r => setTimeout(r, 220));
    const isEn = lang === 'en-US';
    const len = isEn ? text.split(/\s+/).filter(Boolean).length : text.length;
    const fu = String(followUpQuestion || '');
    const isTraffic = /路口|車|圓環|國道|巷弄|罰鍰|讓/.test(fu);
    const isCivil = /民意代表|長官|資深前輩|個資|重考|加班/.test(fu);
    const isTeacher = /家長|學生|特教|行政|共備|髒話/.test(fu);
    const isGrad = /論文|組員|假設|空窗期|Offer|英文文件/.test(fu);

    const hasSolid = /具體|數據|方案|備案|底線|原則|法規|確認|溝通|右方|左方|減速|避讓|圓環|安全|依法|通報|同理|實驗|驗證|data|plan|align|verify|metric|backup/i.test(text);
    const hasWeak = /不知道|沒想過|隨便|只好|看主管|不敢|算了|not sure|I guess/i.test(text);
    let score = 68 + (hasSolid ? 18 : 0) + (len >= 22 ? 8 : -10) - (hasWeak ? 20 : 0);
    score = Math.max(35, Math.min(96, score));
    const passed = score >= 75;

    let improved;
    if (isEn) {
      improved = 'Great follow-up. In that edge case, I would stay anchored on our core metric, transparently lay out two concrete trade-off options with timeline impact, and align early so there are zero surprises.';
    } else if (isTraffic) {
      improved = '依台灣路權與防禦駕駛原則：無分幹支道同等級路口「左方讓右方」、圓環「進入前禮讓環內車」、國道／狹路遇險則優先「減速、開警示、確保人員撤至安全處」，絕不搶快硬闖。';
    } else if (isCivil) {
      improved = '面對這類壓力情境，我會堅持「同理傾聽不對立、依法行政守紅線」：先以透明法規依據婉轉說明立場，同時主動盤點合法的替代協助管道，並即時簽報主管留存書面紀錄。';
    } else if (isTeacher) {
      improved = '遇到這類突發或親師爭議時，我會以「孩子安全與受教權」為最高原則：當場冷靜降溫不對吼，事後依據客觀紀錄與家長溫和對齊輔導計畫，並同步通報輔導室與行政團隊共同支援。';
    } else if (isGrad) {
      improved = '研究過程中遇到這類變數很常見，我會先客觀紀錄實驗證據與限制，不隱瞞負面結果，主動帶著兩個收斂後的替代假設與驗證時程找指導教授討論，確保研究品質與進度。';
    } else {
      improved = '很好的追問！如果真的遇到這種極端情況，我會先守住核心目標與客觀數據，同時啟動事先準備好的 Plan B，帶著兩個具體權衡方案透明向主管或合作方對齊，確保風險可控。';
    }

    return {
      passed,
      score,
      comment: passed
        ? '👏 穩住了！你沒有被考官的壓力追問帶偏，既展現底線又有具體處理邏輯，這輪反擊加分！'
        : '⚠️ 稍微被考官問晃了！接追問的秘訣是「先穩住不慌 → 1 句守住核心原則／法規或數據 → 1 句給具體備案」。',
      improved,
      live: false
    };
  }

  /* ======================== 4. 生成 4:5 戰報卡 PNG ======================== */

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxW, maxLines) {
    const chars = Array.from(String(text || ''));
    const lines = [];
    let cur = '';
    for (const ch of chars) {
      if (ch === '\n') { lines.push(cur); cur = ''; continue; }
      if (ctx.measureText(cur + ch).width > maxW && cur) {
        lines.push(cur); cur = ch;
      } else cur += ch;
    }
    if (cur) lines.push(cur);
    if (lines.length > maxLines) {
      const cut = lines.slice(0, maxLines);
      cut[maxLines - 1] = cut[maxLines - 1].slice(0, -1) + '…';
      return cut;
    }
    return lines;
  }

  function renderReportCardDataUrl({ trackLabel, role, qCount, avgScore, avgMetrics, topQuote, weakestLabel }) {
    const W = 1080, H = 1350;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0F172A');
    bg.addColorStop(1, '#1E293B');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(880, 180, 20, 880, 180, 420);
    glow.addColorStop(0, 'rgba(16, 185, 129, 0.28)');
    glow.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    const font = '"PingFang TC", "Noto Sans TC", "Microsoft JhengHei", system-ui, sans-serif';

    drawRoundRect(ctx, 72, 72, 430, 56, 28);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(110, 231, 183, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#6EE7B7';
    ctx.font = `800 26px ${font}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('🎙️ 面試防雷考官｜實戰評估報告', 98, 100);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `900 50px ${font}`;
    ctx.fillText((role || trackLabel).slice(0, 18), 72, 195);

    ctx.fillStyle = '#94A3B8';
    ctx.font = `700 26px ${font}`;
    ctx.fillText(`實戰考科：${trackLabel}（完成 ${qCount} 題）`, 72, 250);

    drawRoundRect(ctx, 72, 305, W - 144, 280, 32);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    const tier = avgScore >= 82 ? { label: '🔥 穩進下一關等級', color: '#059669' }
      : avgScore >= 68 ? { label: '⚡ 差臨門一腳，修完就能上', color: '#D97706' }
      : { label: '🚨 高風險踩雷！先練再上戰場', color: '#E11D48' };

    ctx.fillStyle = '#64748B';
    ctx.font = `800 26px ${font}`;
    ctx.fillText('模擬考官綜合評分', 116, 366);

    ctx.fillStyle = tier.color;
    ctx.font = `900 124px ${font}`;
    ctx.fillText(String(avgScore), 112, 476);

    ctx.fillStyle = '#94A3B8';
    ctx.font = `800 40px ${font}`;
    ctx.fillText('/ 100', 274, 504);

    drawRoundRect(ctx, 430, 370, 520, 68, 20);
    ctx.fillStyle = avgScore >= 82 ? '#ECFDF5' : avgScore >= 68 ? '#FFFBEB' : '#FFF1F2';
    ctx.fill();
    ctx.fillStyle = tier.color;
    ctx.font = `900 30px ${font}`;
    ctx.fillText(tier.label, 456, 405);

    ctx.fillStyle = '#334155';
    ctx.font = `700 25px ${font}`;
    ctx.fillText(`最需補強項目：${weakestLabel}`, 436, 488);

    const metrics = [
      { label: '結構邏輯', val: avgMetrics.structure },
      { label: '數據與證據力', val: avgMetrics.persuasion },
      { label: '考點契合度', val: avgMetrics.relevance },
      { label: '表達流暢度', val: avgMetrics.delivery }
    ];
    let my = 655;
    metrics.forEach(m => {
      ctx.fillStyle = '#E2E8F0';
      ctx.font = `800 28px ${font}`;
      ctx.textAlign = 'left';
      ctx.fillText(m.label, 78, my);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#6EE7B7';
      ctx.fillText(`${m.val} 分`, W - 78, my);

      drawRoundRect(ctx, 78, my + 22, W - 156, 18, 9);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fill();

      drawRoundRect(ctx, 78, my + 22, Math.max(24, (W - 156) * (m.val / 100)), 18, 9);
      ctx.fillStyle = m.val >= 75 ? '#10B981' : m.val >= 60 ? '#F59E0B' : '#F43F5E';
      ctx.fill();
      my += 84;
    });

    drawRoundRect(ctx, 72, 1005, W - 144, 210, 28);
    ctx.fillStyle = 'rgba(255, 251, 235, 0.10)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FCD34D';
    ctx.font = `900 26px ${font}`;
    ctx.fillText('💭 考官最犀利內心 OS', 110, 1052);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = `700 28px ${font}`;
    const qLines = wrapLines(ctx, topQuote, W - 220, 3);
    qLines.forEach((ln, idx) => ctx.fillText(ln, 110, 1104 + idx * 40));

    ctx.fillStyle = '#94A3B8';
    ctx.font = `700 24px ${font}`;
    ctx.textAlign = 'center';
    ctx.fillText(`面試防雷考官｜${getTotalQuestionCount()} 題台灣原創題庫・開口就能練`, W / 2, 1282);

    return c.toDataURL('image/png');
  }

  global.TwMockInterviewer = {
    getBank,
    getTotalQuestionCount,
    findTrack,
    getPracticedSet,
    markPracticed,
    getNotebook,
    toggleNotebookItem,
    isInNotebook,
    getHistory,
    recordHistory,
    getApiConfig,
    saveApiConfig,
    isLiveConfigured,
    generateQuestions,
    evaluateAnswer,
    evaluateFollowUpRebuttal,
    renderReportCardDataUrl
  };
})(window);

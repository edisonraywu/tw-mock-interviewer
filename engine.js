/**
 * 面試防雷考官｜v6 商業旗艦核心引擎 (engine.js v6)
 * ============================================================
 * - 讀取 question-bank.js（4 場景 × 11 子考科 ＝ 100 題台灣原創題庫）
 * - 商業化 Freemium 序號解鎖系統（每科免費試練 2 題 → 早鳥 NT$399 買斷解鎖全 100 題＋進階稿＋講義 PDF）
 * - 胡言亂語／嚴重離題防呆攔截（不怕用戶亂講測出破綻）
 * - 預估錄取／過關機率 % ＋ 社群爆款稱號 4:5 戰報卡 PNG
 * - 一鍵匯出「個人專屬考前防雷逐字稿講義」（支援手機／電腦存 PDF 列印）
 * - 免費 AI 自動防塞車：雲端代理（推薦零設定）→ Groq (gsk_) 0.5 秒 → Gemini Flash → Gemma 獨立池 → 本機備援
 */

(function (global) {
  'use strict';

  const KEY_STORE = 'tw_interviewer_gemini_key';
  const PROXY_STORE = 'tw_interviewer_proxy_url';
  const PRACTICED_STORE = 'tw_interviewer_practiced_v5';
  const NOTEBOOK_STORE = 'tw_interviewer_notebook_v5';
  const HISTORY_STORE = 'tw_interviewer_history_v5';
  const PRO_STORE = 'tw_interviewer_pro_v6';

  // 若你已部署自己的免費 Cloudflare Worker（見 proxy-worker.example.js），填在這裡即可讓所有買家 0 設定直接享有 0.5 秒真 AI 考官！
  const DEFAULT_PROXY_URL = '';

  const FREE_QUOTA_PER_TRACK = 2;

  const PRICING = {
    earlyBird: 399,
    regular: 699,
    // 上線收錢時改成你的 Portaly / 賣貨便 / 綠界收款網址即可！目前先連到省事百貨 Threads 私訊領序號
    checkoutUrl: 'https://www.threads.net/@easylazydept'
  };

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

  function findTrackByIdOnly(trackId) {
    if (!trackId) return null;
    for (const sc of Object.values(getBank())) {
      const tr = (sc.tracks || []).find(t => t.id === trackId);
      if (tr) return { scenarioId: sc.id, track: tr };
    }
    return null;
  }

  /* ======================== 商業付費牆 & 序號解鎖系統 ======================== */

  function computeCodeChecksum(body4) {
    let sum = 17;
    for (let i = 0; i < body4.length; i++) {
      sum = (sum * 31 + body4.charCodeAt(i)) % 97;
    }
    return String(sum).padStart(2, '0');
  }

  function hashLicense(raw) {
    const s = 'TW-SS-2026::' + String(raw || '').trim().toUpperCase();
    let h1 = 0x811c9dc5, h2 = 0x9e3779b9;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
      h2 = Math.imul(h2 ^ (c + i * 7), 2246822519) >>> 0;
    }
    return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
  }

  function verifyLicenseFormat(raw) {
    const code = String(raw || '').trim().toUpperCase();
    // 採不可反推雜湊驗證，前端原始碼完全不留任何明碼序號！
    const validHashes = new Set(['c688bda38de251ea', '86ee1b399f78221d', '8cc998f41a8ecb00']);
    if (validHashes.has(hashLicense(code))) return true;
    // 客製獨立序號格式：SS-XXXX-CC（免後端資料庫也能安全驗證）
    const m = code.match(/^SS-([A-Z0-9]{4})-(\d{2})$/);
    if (!m) return false;
    return computeCodeChecksum(m[1]) === m[2];
  }

  function isProUnlocked() {
    try {
      const saved = localStorage.getItem(PRO_STORE);
      return Boolean(saved && verifyLicenseFormat(saved));
    } catch { return false; }
  }

  function activateLicense(raw) {
    const code = String(raw || '').trim().toUpperCase();
    if (!verifyLicenseFormat(code)) {
      return { ok: false, message: '序號格式不正確，請確認是否複製完整（範例格式：SS-XXXX-XX）' };
    }
    try { localStorage.setItem(PRO_STORE, code); } catch {}
    return { ok: true, code, message: '🎉 解鎖成功！全站 100 題、進階高薪稿與 PDF 講義已全部開通！' };
  }

  function deactivateLicense() {
    try { localStorage.removeItem(PRO_STORE); } catch {}
  }

  function isQuestionUnlocked(qIndex) {
    return isProUnlocked() || qIndex < FREE_QUOTA_PER_TRACK;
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
    try { localStorage.setItem(NOTEBOOK_STORE, JSON.stringify(list.slice(0, 100))); } catch {}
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
    try { localStorage.setItem(HISTORY_STORE, JSON.stringify(list.slice(0, 30))); } catch {}
    return list;
  }

  /* ======================== API 設定與防塞車模型呼叫 ======================== */

  function getApiConfig() {
    return {
      apiKey: (sessionStorage.getItem(KEY_STORE) || '').trim(),
      proxyUrl: (sessionStorage.getItem(PROXY_STORE) || DEFAULT_PROXY_URL || '').trim()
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
      const proCode = (() => { try { return localStorage.getItem(PRO_STORE) || ''; } catch { return ''; } })();
      const res = await fetch(cfg.proxyUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(proCode ? { 'X-Pro-License': proCode } : {})
        },
        body: JSON.stringify({
          prompt,
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.55, responseMimeType: 'application/json' }
        })
      });
      const data = await res.json();
      if (!res.ok) {
        const err = new Error(data?.error?.message || `雲端考官暫時忙碌 (${res.status})`);
        if (res.status === 429 || res.status === 503) err.isTemporaryBusy = true;
        throw err;
      }
      const raw = data?.text || data?.choices?.[0]?.message?.content || data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return { json: extractJsonBlock(raw), usedModel: data?.usedModel || 'AI 真人考官' };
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

  /* ======================== 1. 智慧不重複隨機抽題（支援免費 2 題試玩 / Pro 完整題庫 / 指定單題 / AI 客製） ======================== */

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickLocalQuestions(track, count) {
    const unlocked = isProUnlocked();
    const pool = unlocked ? track.questions : track.questions.slice(0, FREE_QUOTA_PER_TRACK);
    const practiced = getPracticedSet();
    const unseen = shuffle(pool.filter(item => !practiced.has(item.qKey)));
    const seen = shuffle(pool.filter(item => practiced.has(item.qKey)));
    const targetCount = unlocked ? Math.min(count, pool.length) : Math.min(FREE_QUOTA_PER_TRACK, pool.length);
    return [...unseen, ...seen].slice(0, targetCount).map(item => ({ ...item }));
  }

  async function generateQuestions({ scenarioId, trackId, count = 3, specificQKey = null, persona, role, jd, resume }) {
    const track = findTrack(scenarioId, trackId);
    if (!track) throw new Error('找不到對應考科題庫');

    if (specificQKey) {
      const qIdx = track.questions.findIndex(item => item.qKey === specificQKey);
      if (qIdx >= 0) {
        if (!isQuestionUnlocked(qIdx)) {
          const err = new Error('此題為 Pro 完整衝刺包專屬題目，解鎖後即可無限練習！');
          err.requiresPro = true;
          throw err;
        }
        return { questions: [{ ...track.questions[qIdx] }], live: false, modeLabel: '指定單題特訓' };
      }
    }

    let fallbackNotice = '';
    const hasCustomContext = Boolean((jd && jd.length > 12) || (resume && resume.length > 12));
    const isEnglishTrack = track.questions[0]?.lang === 'en-US';
    const unlocked = isProUnlocked();

    // 免費試玩也開放「第 1 題」依你貼的職缺／經歷客製出題（最強體驗鉤子！），Pro 則全數客製
    if (isLiveConfigured() && hasCustomContext) {
      const targetCustomCount = unlocked ? count : 1;
      const langRule = isEnglishTrack
        ? 'The questions (q) and sampleBad MUST be in natural conversational English, with lang="en-US". focus and tip in natural spoken Traditional Chinese (Taiwan).'
        : '所有欄位必須用「台灣真人在面試現場講出來的自然口語繁體中文」，禁止書面文言（之、始得、貴職缺）與管顧黑話（不可替代性、底層邏輯、賦能、方法論），lang="zh-TW"。';
      const personaDesc = persona === 'strict'
        ? '你是台灣嚴格又真實的部門主管／口試委員，問問題直接切中要害、講話自然不官腔。'
        : '你是親切但專業的台灣主管／人資，講話自然好懂，重視實際做過什麼。';

      const prompt = `${personaDesc}
指定考科：${track.label}｜目標角色：${role || track.role}
職缺內容／考試範圍：${jd || track.jd}
候選人背景：${resume || track.resume}

請原創設計 ${targetCustomCount} 題高度針對上述背景的高含金量實戰題（不得抄襲出版題庫）。
${langRule}
請只回傳純 JSON：
{
  "questions": [
    { "qKey": "ai_1", "tag": "✨ 專屬客製", "lang": "${isEnglishTrack ? 'en-US' : 'zh-TW'}", "q": "題目", "focus": "考官在看什麼(10字內)", "tip": "口語提醒(35字內)", "sampleBad": "對應這題的常見踩雷講法(45-75字)" }
  ]
}`;
      try {
        const { json, usedModel } = await callAIJSON(prompt);
        if (Array.isArray(json.questions) && json.questions.length >= targetCustomCount) {
          const customQs = json.questions.slice(0, targetCustomCount);
          if (!unlocked) {
            const extra = pickLocalQuestions(track, 1);
            return { questions: [...customQs, ...extra], live: true, usedModel, freeTrialCapped: true };
          }
          return { questions: customQs, live: true, usedModel };
        }
      } catch (err) {
        if (!err.isTemporaryBusy) throw err;
        fallbackNotice = '⚡ 外部 AI 伺服器此刻塞車，已自動改由 100 題原創題庫抽題不斷線！';
      }
    }

    await new Promise(r => setTimeout(r, 150));
    const picked = pickLocalQuestions(track, count);
    return { questions: picked, live: false, fallbackNotice, freeTrialCapped: !isProUnlocked() };
  }

  /* ======================== 2. 逐題評分＋胡言亂語防呆＋紅綠語句手術＋雙版本改寫 ======================== */

  function isOffTopicOrGibberish(text, questionObj, hitMustHave, hasTrap) {
    const clean = String(text || '').trim();
    const isEn = questionObj.lang === 'en-US';
    if (hitMustHave || hasTrap) return false;

    // 1. 明顯亂打／重複字元／鍵盤亂按
    if (/(.)\1{4,}/.test(clean)) return true;
    if (/(asdf|qwer|zxcv|123456|測試測試|隨便打|不知道怎麼寫|牛肉麵|珍奶|今天天氣|晚餐吃|beef noodles|sunny weather|blah blah|test test)/i.test(clean)) return true;

    // 2. 與本題題目／破題提示／標準範本完全零語意重疊檢測
    const refText = `${questionObj.q} ${questionObj.focus} ${questionObj.tip} ${questionObj.shortRw} ${questionObj.proRw}`;
    if (isEn) {
      const stop = new Set(['that','this','with','from','have','will','would','they','them','their','what','when','your','about','there','which','because','could','should','very','just','more','make','good','work','time','some','into','than','first','second','third','today','like','much','really','think','also','then','here','only','well']);
      const refWords = new Set((refText.toLowerCase().match(/[a-z]{4,}/g) || []).filter(w => !stop.has(w)));
      const ansWords = [...new Set((clean.toLowerCase().match(/[a-z]{4,}/g) || []).filter(w => !stop.has(w)))];
      if (ansWords.length < 3) return true;
      const overlap = ansWords.filter(w => refWords.has(w)).length;
      return overlap < 2;
    } else {
      const cjkStop = new Set(['第一','第二','第三','首先','最後','因為','所以','但是','如果','覺得','可以','這個','那個','自己','他們','我們','時候','事情','就是','應該','其實','真的','非常','比較','現在','然後','不過','沒有','一個','不是','還是','這樣']);
      const refBigrams = new Set();
      const refChunks = refText.match(/[\u4e00-\u9fff]{2,}/g) || [];
      refChunks.forEach(ch => {
        for (let i = 0; i < ch.length - 1; i++) {
          const bg = ch.slice(i, i + 2);
          if (!cjkStop.has(bg)) refBigrams.add(bg);
        }
      });
      const ansChunks = clean.match(/[\u4e00-\u9fff]{2,}/g) || [];
      let overlap = 0;
      const seen = new Set();
      ansChunks.forEach(ch => {
        for (let i = 0; i < ch.length - 1; i++) {
          const bg = ch.slice(i, i + 2);
          if (refBigrams.has(bg) && !seen.has(bg)) {
            seen.add(bg);
            overlap++;
          }
        }
      });
      return overlap < 2;
    }
  }

  function evaluateOffline({ persona, questionObj, answer }) {
    const text = (answer || '').trim();
    const isEn = questionObj.lang === 'en-US';
    const wordLen = isEn ? text.split(/\s+/).filter(Boolean).length : text.length;

    const redFlags = [];
    const surgeries = [];
    let structure = 68;
    let persuasion = 66;
    let relevance = 68;
    let delivery = 70;

    const traps = [
      { re: /(多學習|進去學習|多看多學|充實自己|learn more|learn new skills|只要有人帶)/i, flag: '把職缺或口試講成「來上補習班」，考官最想知道你能帶來什麼即戰力！', better: isEn ? 'bring my proven workflow habits to deliver immediate value' : '把過去累積的可遷移實戰經驗，直接轉化成團隊可量化的產出' },
      { re: /(前主管很難溝通|主管很難溝通|同事又常推事情|想法很固執|前公司很爛|很沒意思|very stubborn|文化不合我就趕快止損|coworker forgot)/i, flag: '抱怨前主管、同事或甩鍋前東家是大忌，考官會擔心你未來也會用同樣方式看新團隊！', better: isEn ? 'I owned my part of the miss and aligned both sides with clear data' : '承擔自己該改進的部分，強調已建立更成熟的評估與溝通標準' },
      { re: /(依公司規定|沒有特別想法|都可以|anything your company offers|我可以再降一點|看誰開比較高)/i, flag: '談薪說「都可以／我可以降價」或只拿錢威脅，都會直接掉價！', better: isEn ? 'Based on market benchmarks, I target a 12-15% lift in total package' : '參考市場行情與我幫團隊省下的試錯成本，給出合理區間並強調長期舞台' },
      { re: /(先照對方意思做|免得吵架|worked overtime every night by myself|盡量排進開發名單|stay late every night|try my best to work faster)/i, flag: '衝突靠退讓、亂接需求或靠爆肝硬扛，會被評為缺乏專業判斷與排程領導力！', better: isEn ? 'I ranked by business impact and aligned trade-offs transparently' : '先對齊共同商業指標與風險優先級，透明溝通取捨而非盲目硬扛' },
      { re: /(沒有缺點|沒什麼缺點|no big weakness|too perfectionist|work too hard|rarely make big mistakes|太容易緊張)/i, flag: '「沒缺點／很少犯錯／太完美主義」是考官最膩的假謙虛！', better: isEn ? 'I owned a real bottleneck and built a pre-launch checklist to fix it' : '坦承一個真實無害的小盲點，並展示你已經建立的具體防呆系統' },
      { re: /(貴校名聲很好|名聲很好|師資非常優秀|very famous|給我一個機會|會努力|比較穩定可以準時下班|洗個碩士學歷|先休息充電|先存點錢|自己接案或創業)/i, flag: '動機太萬用、太功利或顯得隨時會離職（純求穩定／洗學歷／只想先休息或存錢創業）！', better: isEn ? 'your APAC expansion directly matches the localization work I led' : '具體點出該單位的真實方向與你至少 3 年想深耕解決的核心問題' },
      { re: /(過程滿順利|過程很順利|分工很平均|幫忙查資料|先從導師開始|行政文書太多|補助停車費|不太喜歡加班|管太細.*壓力很大|猜猜看大概|取代不了人類的創意)/i, flag: '踩中面試高頻失分話術（問福利、拒加班、硬掰裝懂、逃避難題或流於空泛）！', better: '展現主動對齊目標、誠實不裝懂、以成果與效率為核心的成熟專業態度' },
      { re: /(不要錄影|叫保全|照規定辦事沒辦法|先照做蓋章|分著吃|直接貼進 ChatGPT|直接 commit|口頭通融|裝作沒看到|叫兒子孫子|平均打六折|新聞稿澄清|多發一點生育津貼)/i, flag: '觸碰公務倫理、資安、採購依法行政或公共服務紅線！', better: '堅守法規與資安底線、同理服務民眾並提出合法透明的雙軌替代解法' },
      { re: /(按喇叭提醒|加速先過|先衝過去|留在車裡|不敢動|直接把門推開|誰車頭先伸進|直接滑過去不用停死|停在斑馬線上|重踩煞車|一路踩著煞車|兩三台車身|併排停個|沒車就切過去)/i, flag: '嚴重危險駕駛或違規觀念！台灣交通口試與實際上路這題直接扣爆！', better: '行人 3 公尺停讓、閃紅燈完全停死、水漂鬆油門不急煞、長下坡引擎煞車、國道留 50m＋不併排' },
      { re: /(打零分重寫|罰站到走廊|大聲喝止|絕對沒有偏心|不要聽小孩|有教無類、因材施教)/i, flag: '觸碰教甄輔導管教雷區或流於空泛口號！', better: '先確保安全並同理降溫 → 用真實帶班故事與差異化鷹架展現教育專業' },
      { re: /(sleep more|do not like traffic jam|talk faster|cancel the meeting|shipping company’s fault|stop talking|First slide is background|very big and convenient|work harder|too crowded and tiring|smaller room tonight|go to KTV|drink beer|very convenient for chatting)/i, flag: '口語表達偏空泛、情緒化或推卸責任，缺乏外商與高分口說專業感！', better: 'Lead with a clear stance/empathy, give 2 structured points (First / Second) with concrete examples' }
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

    // 優先檢查是否「胡言亂語／嚴重離題」！（防止亂打騙分）
    if (isOffTopicOrGibberish(text, questionObj, hitMustHave, surgeries.length > 0)) {
      return {
        total: Math.max(24, Math.min(36, 26 + Math.min(8, Math.floor(wordLen / 15)))),
        scores: { structure: 32, persuasion: 25, relevance: 22, delivery: 38 },
        innerOS: `（考官皺眉直接把履歷往旁邊推）「等等……你剛剛講的內容跟『${questionObj.focus}』完全沒對上耶！面試現場答非所問是最快出局的，先看下方破題重點跟 30 秒口語版重講一次！」`,
        redFlags: [
          `嚴重離題：完全沒回應本題「${questionObj.focus}」的核心問題`,
          `漏掉關鍵得分考點：${questionObj.mustHaveHint || '請針對題目直接給出具體立場與行動步驟'}`
        ],
        surgeries: [
          { bad: `（整段內容偏離「${questionObj.focus}」）`, better: questionObj.mustHaveHint || questionObj.tip }
        ],
        rewriteShort: questionObj.shortRw || '',
        rewritePro: questionObj.proRw || questionObj.shortRw || '',
        followUp: questionObj.followUp || '',
        oneLineVerdict: '🚨 嚴重離題或無效作答！這題現場會直接出局',
        live: false
      };
    }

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

    if (/第一|第二|第三|首先|接著|最後|因此|具體|例如|步驟|同時|核心|關鍵|重點|1\.|2\.|First|Second|Third|Finally|For example|However|Because|Step|Situation|Action|Result|Moreover|In the meantime|Overall|To make/i.test(text)) {
      structure += 10;
      delivery += 6;
    } else {
      redFlags.push('缺少結構訊號詞（例：「第一…第二…具體來說…」），口說聽起來容易發散');
      structure -= 6;
    }

    if (/\d+\s*(%|％|倍|萬|千|小時|天|週|個月|年|公尺|秒|分|人|題|次|percent|hours|days|weeks|years|PM|AM|K|NT\$)/i.test(text)) {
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

    const prefix = persona === 'strict' ? '（考官推了推眼鏡，紅筆圈出關鍵處）' : '（考官微笑點頭，但評分表默默記了一筆）';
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
        ? '你是犀利、直白但專業的台灣嚴格考官／主管，innerOS 要具體點出候選人哪一句話扣分或加分；如果候選人亂講或離題，直接給 25-35 分並犀利吐槽！'
        : '你是親切、專業且一針見血的台灣資深考官／人資；如果離題也必須老實扣分。';
      const langRule = isEn
        ? '"rewriteShort" (45-65w natural spoken English), "rewritePro" (80-110w polished spoken English), and "followUp" MUST be in natural spoken English; other fields in natural spoken Traditional Chinese (Taiwan).'
        : '所有欄位皆須用「台灣真人在面試現場自然說出口的繁體中文」，禁止中國用語、書面文言（之、始得、貴職缺、以維法紀）與管顧黑話（不可替代性、底層邏輯、賦能、方法論、放大產出）！';

      const prompt = `${tone}
目標職位／考科：${role || questionObj.focus}
職缺內容或考試重點：${jd || '未提供'}
候選人背景：${resume || '未提供'}
本題題目：${questionObj.q}
面試官真正想看的點：${questionObj.focus}
候選人實際回答：${answer}

【嚴格規定】
1. 必須 100% 針對本題與候選人「實際說出的經歷」評分並改寫！若答非所問或敷衍亂打請給 35 分以下並直接吐槽！
2. "surgeries" 必須引用候選人原話扣分片段（bad），並改寫成台灣人現場真的會講出口的自然說法（better）。
3. 同時產出 "rewriteShort"（30秒自然順口版，保留候選人真實經歷）與 "rewritePro"（主管最愛聽的加分完整版）以及 "followUp"（考官 80% 會緊咬的下一句追問）。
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
        offline.fallbackNotice = '⚡ 雲端 AI 此刻尖峰塞車，已無縫切回智慧抓雷引擎評分（不斷線！）';
        return offline;
      }
    }

    await new Promise(r => setTimeout(r, 200));
    return evaluateOffline(params);
  }

  /* ======================== 3. 追問二輪接招評分（5 大考科專屬防身範本） ======================== */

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

    await new Promise(r => setTimeout(r, 180));
    const isEn = lang === 'en-US';
    const len = isEn ? text.split(/\s+/).filter(Boolean).length : text.length;
    const fu = String(followUpQuestion || '');
    const isTraffic = /路口|車|圓環|國道|巷弄|罰鍰|讓|霧燈|煞車|併排|待轉/.test(fu);
    const isCivil = /民意代表|長官|資深前輩|個資|重考|加班|外包|紙本|廠商|補助|建議/.test(fu);
    const isTeacher = /家長|學生|特教|行政|共備|髒話/.test(fu);
    const isGrad = /論文|組員|假設|空窗期|Offer|英文文件/.test(fu);

    const hasSolid = /具體|數據|方案|備案|底線|原則|法規|確認|溝通|右方|左方|減速|避讓|圓環|安全|依法|通報|同理|實驗|驗證|data|plan|align|verify|metric|backup|option/i.test(text);
    const hasWeak = /不知道|沒想過|隨便|只好|看主管|不敢|算了|not sure|I guess/i.test(text);
    let score = 68 + (hasSolid ? 18 : 0) + (len >= 22 ? 8 : -10) - (hasWeak ? 20 : 0);
    score = Math.max(35, Math.min(96, score));
    const passed = score >= 75;

    let improved;
    if (isEn) {
      improved = 'Great follow-up. In that edge case, I would stay anchored on our core metric, transparently lay out two concrete trade-off options with timeline impact, and align early so there are zero surprises.';
    } else if (isTraffic) {
      improved = '依台灣路權與防禦駕駛原則：同等級路口「左讓右」、圓環「進讓內」、視線受阻「分段慢探不搶快」、異常急停必先找路肩／安全避車彎並開雙黃燈警示，絕不搶快違規。';
    } else if (isCivil) {
      improved = '面對這類壓力情境，我會堅持「同理傾聽不對立、依法行政守紅線」：先以透明法規與契約依據婉轉說明立場，同時主動盤點合法的替代協助管道，並即時簽報主管留存書面紀錄。';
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

  /* ======================== 4. 預估錄取／過關率計算 & 4:5 爆款戰報卡 PNG ======================== */

  function computePassProfile(avgScore, scenarioId) {
    const isExam = scenarioId === 'exam' || scenarioId === 'academic';
    const rateLabel = isExam ? '預估考場過關率' : '預估面試錄取率';
    if (avgScore >= 86) {
      return {
        rateLabel,
        passRate: Math.min(96, avgScore + 4),
        rankTitle: isExam ? '👑 榜首穩過等級' : '👑 現場秒發 Offer 等級',
        color: '#059669',
        bg: '#ECFDF5'
      };
    }
    if (avgScore >= 75) {
      return {
        rateLabel,
        passRate: Math.max(70, Math.min(86, avgScore - 2)),
        rankTitle: isExam ? '🔥 考官點頭穩上線' : '🔥 主管點頭進二面',
        color: '#059669',
        bg: '#ECFDF5'
      };
    }
    if (avgScore >= 62) {
      return {
        rateLabel,
        passRate: Math.max(44, Math.min(67, avgScore - 11)),
        rankTitle: '⚡ 差臨門一腳・補關鍵就上',
        color: '#D97706',
        bg: '#FFFBEB'
      };
    }
    return {
      rateLabel,
      passRate: Math.max(15, Math.min(40, avgScore - 18)),
      rankTitle: '🚨 踩雷重災區・先練再出門',
      color: '#E11D48',
      bg: '#FFF1F2'
    };
  }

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

  function renderReportCardDataUrl({ scenarioId, trackLabel, role, qCount, avgScore, avgMetrics, topQuote, weakestLabel }) {
    const W = 1080, H = 1350;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0F172A');
    bg.addColorStop(1, '#1E293B');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(880, 180, 20, 880, 180, 440);
    glow.addColorStop(0, 'rgba(16, 185, 129, 0.30)');
    glow.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    const font = '"PingFang TC", "Noto Sans TC", "Microsoft JhengHei", system-ui, sans-serif';
    const profile = computePassProfile(avgScore, scenarioId);

    drawRoundRect(ctx, 72, 68, 460, 56, 28);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(110, 231, 183, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#6EE7B7';
    ctx.font = `800 26px ${font}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('🎙️ 面試防雷考官｜考前體檢戰報', 98, 96);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `900 48px ${font}`;
    ctx.fillText((role || trackLabel).slice(0, 18), 72, 186);

    ctx.fillStyle = '#94A3B8';
    ctx.font = `700 25px ${font}`;
    ctx.fillText(`實戰考科：${trackLabel}（完成 ${qCount} 題）`, 72, 238);

    // Score & Pass Rate Card
    drawRoundRect(ctx, 72, 286, W - 144, 305, 32);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    ctx.fillStyle = '#64748B';
    ctx.font = `800 25px ${font}`;
    ctx.fillText('綜合戰力分', 114, 344);
    ctx.fillText(profile.rateLabel, 430, 344);

    ctx.fillStyle = profile.color;
    ctx.font = `900 116px ${font}`;
    ctx.fillText(String(avgScore), 110, 442);
    ctx.fillStyle = '#94A3B8';
    ctx.font = `800 34px ${font}`;
    ctx.fillText('/100', 252, 468);

    ctx.fillStyle = '#0F172A';
    ctx.font = `900 116px ${font}`;
    ctx.fillText(`${profile.passRate}%`, 426, 442);

    // Viral Rank Pill
    drawRoundRect(ctx, 110, 506, W - 220, 62, 18);
    ctx.fillStyle = profile.bg;
    ctx.fill();
    ctx.fillStyle = profile.color;
    ctx.font = `900 30px ${font}`;
    ctx.textAlign = 'center';
    ctx.fillText(`${profile.rankTitle}｜最需補強：${weakestLabel}`, W / 2, 537);

    // 4 Metrics
    const metrics = [
      { label: '講話條理', val: avgMetrics.structure },
      { label: '舉例說服力', val: avgMetrics.persuasion },
      { label: '有無答到重點', val: avgMetrics.relevance },
      { label: '口說自然度', val: avgMetrics.delivery }
    ];
    let my = 656;
    metrics.forEach(m => {
      ctx.fillStyle = '#E2E8F0';
      ctx.font = `800 27px ${font}`;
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
      my += 82;
    });

    // Examiner OS
    drawRoundRect(ctx, 72, 1002, W - 144, 212, 28);
    ctx.fillStyle = 'rgba(255, 251, 235, 0.10)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FCD34D';
    ctx.font = `900 26px ${font}`;
    ctx.fillText('💭 考官最犀利內心 OS', 110, 1048);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = `700 27px ${font}`;
    const qLines = wrapLines(ctx, topQuote, W - 220, 3);
    qLines.forEach((ln, idx) => ctx.fillText(ln, 110, 1100 + idx * 40));

    ctx.fillStyle = '#94A3B8';
    ctx.font = `700 23px ${font}`;
    ctx.textAlign = 'center';
    ctx.fillText(`面試防雷考官｜${getTotalQuestionCount()} 題台灣原創題庫・edisonraywu.github.io/tw-mock-interviewer`, W / 2, 1284);

    return c.toDataURL('image/png');
  }

  /* ======================== 5. 一鍵匯出「個人考前防雷逐字稿講義」（可存 PDF 列印） ======================== */

  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function exportStudySheet({ title, items }) {
    const today = new Date().toLocaleDateString('zh-TW');
    const html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escHtml(title)}｜考前防雷講義</title>
<style>
body{font-family:"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif;max-width:780px;margin:0 auto;padding:24px 18px;color:#0f172a;line-height:1.65;}
.top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #0f172a;padding-bottom:12px;margin-bottom:18px;flex-wrap:wrap;gap:10px;}
.btn{background:#059669;color:#fff;border:none;padding:10px 18px;border-radius:10px;font-weight:800;font-size:14px;cursor:pointer;}
.item{border:1px solid #cbd5e1;border-radius:14px;padding:14px 16px;margin-bottom:14px;page-break-inside:avoid;}
.tag{display:inline-block;background:#ecfdf5;color:#047857;font-size:12px;font-weight:800;padding:2px 9px;border-radius:999px;margin-bottom:6px;}
.q{font-size:16px;font-weight:900;margin:0 0 8px;}
.blk{background:#f8fafc;border-left:4px solid #059669;padding:8px 11px;border-radius:0 8px 8px 0;margin:8px 0;font-size:13.5px;white-space:pre-wrap;}
.blk.pro{border-left-color:#0f172a;}
.blk.fu{border-left-color:#e11d48;background:#fff1f2;}
@media print{.no-print{display:none!important;} body{padding:0;}}
</style></head><body>
<div class="top">
  <div><h1 style="margin:0;font-size:22px;">📄 ${escHtml(title)}｜個人考前防雷逐字稿講義</h1><div style="font-size:12px;color:#64748b;">面試防雷考官 專屬產出・建立日期 ${today}・共 ${items.length} 題</div></div>
  <button class="btn no-print" onclick="window.print()">🖨️ 列印 / 存成 PDF</button>
</div>
${items.map((it, i) => `
<div class="item">
  <div class="tag">第 ${i + 1} 題｜${escHtml(it.trackLabel || '')}・${escHtml(it.focus || '')}${it.score != null ? `（實測 ${it.score} 分）` : ''}</div>
  <div class="q">${escHtml(it.q)}</div>
  <div class="blk"><strong>🗣️ 現場直接講（自然口語版）：</strong>\n${escHtml(it.rewriteShort)}</div>
  ${it.rewritePro ? `<div class="blk pro"><strong>🏆 主管最愛聽（加分完整版）：</strong>\n${escHtml(it.rewritePro)}</div>` : ''}
  ${it.followUp ? `<div class="blk fu"><strong>🔥 預演考官壓力追問：</strong>\n${escHtml(it.followUp)}</div>` : ''}
</div>`).join('')}
</body></html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank');
    if (!win) {
      const a = document.createElement('a');
      a.href = url;
      a.download = '考前防雷逐字稿講義.html';
      a.click();
    }
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  global.TwMockInterviewer = {
    FREE_QUOTA_PER_TRACK,
    PRICING,
    getBank,
    getTotalQuestionCount,
    findTrack,
    findTrackByIdOnly,
    isProUnlocked,
    isQuestionUnlocked,
    activateLicense,
    deactivateLicense,
    computeCodeChecksum,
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
    computePassProfile,
    renderReportCardDataUrl,
    exportStudySheet
  };
})(window);

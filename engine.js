/**
 * 面試防雷考官｜核心出題、逐題精準診斷與修辭手術引擎 (engine.js v2)
 * ============================================================
 * v2 頂尖升級：
 * 1. 徹底消除重複罐頭稿：3 場景 × 3 題（共 9 題）各自獨立的評分維度、專屬踩雷範例、專屬高分結構
 * 2. 「紅綠語句手術對照」：直接抓取使用者回答裡的原句／踩雷詞，顯示 ❌ 原句 → ✅ 改這樣講
 * 3. 雙版本 90 分逐字稿：🎯 30 秒自然口語版（像真人說話）＋ 🏆 進階高薪／高分架構版
 * 4. 臨場「主管 80% 會緊咬你的下一句追問」壓力預警
 * 5. 免費 Gemini 文字模型自動偵測（免綁卡），直接對使用者逐字做深度客製診斷
 */

(function (global) {
  'use strict';

  const KEY_STORE = 'tw_interviewer_gemini_key';
  const PROXY_STORE = 'tw_interviewer_proxy_url';

  const SCENARIOS = {
    job104: {
      id: 'job104',
      icon: '💼',
      name: '台灣職場／104 轉職面試',
      shortName: '104 轉職面試',
      lang: 'zh-TW',
      badge: '支援貼職缺 JD',
      desc: '科技業、PM、行銷、工程師、業務適用；專抓履歷漏洞、離職地雷與談薪失誤',
      jdPlaceholder: '（選填）貼上 104 職缺說明，例如：負責產品規劃、跨部門溝通、改善轉換率...',
      resumePlaceholder: '（選填）寫 2～3 句你的真實經歷與數字，例如：2 年電商企劃，曾讓轉換率提升 18%...',
      presets: [
        {
          label: '🚀 科技業 PM',
          role: '產品經理 PM',
          jd: '負責 SaaS 產品規劃與需求拆解、跨工程與設計團隊協作、追蹤留存率與轉換率數據，需具備邏輯思維與壓力處理能力。',
          resume: '2 年電商專案企劃，熟悉用戶訪談與數據追蹤，曾主導結帳流程改版讓轉換率提升 18%。'
        },
        {
          label: '💻 軟體工程師',
          role: '全端／前端工程師',
          jd: '負責 Web 系統開發與效能優化、API 串接、Code Review、與 PM 討論規格落地。',
          resume: '3 年前端開發經驗，熟悉 React/TypeScript，曾把後台報表載入時間從 6 秒優化到 1.2 秒。'
        },
        {
          label: '📣 社群與數位行銷',
          role: '數位行銷專員',
          jd: '負責 Threads/IG 內容企劃、廣告投放 ROAS 優化、KOL 合作洽談與每週數據覆盤。',
          resume: '1.5 年品牌小編與投廣經驗，曾靠單支短影音帶來 12 萬自然觸及與 80 筆私訊詢問。'
        }
      ],
      defaultQuestions: [
        {
          qKey: 'job_intro',
          q: '請用 1 分鐘自我介紹，並直接告訴我：針對這個位置，為什麼我們應該錄取你，而不是其他年資差不多的候選人？',
          focus: '自我介紹與不可替代賣點',
          tip: '套用「現況定位 → 1 個量化代表作 → 為什麼貼合這職缺」，別從大學社團念起！',
          sampleBad: '嗯...我叫小明，畢業後做過兩年相關工作，我覺得我個性很好相處、責任感很強，也很願意多學習新東西。看到貴公司很有發展性，希望能給我一個機會進去學習，我一定會努力把事情做好！'
        },
        {
          qKey: 'job_conflict',
          q: '我看你前一份工作待得還行，為什麼想離開？如果進來後遇到工程師或主管完全不認同你的提案，你會怎麼處理？',
          focus: '離職動機與跨部門衝突化解',
          tip: '絕不抱怨前主管！離職轉成「尋求更大發揮舞台」，衝突要講「先對齊目標 → 拿數據測試」。',
          sampleBad: '其實前一份工作是因為前主管很難溝通、想法很固執，而且同事也很難搞常推事情，我覺得待在那裡很沒意思所以想換環境。遇到意見不合的話，如果對方太堅持，我大概就是先照對方意思做吧，免得吵架。'
        },
        {
          qKey: 'job_90d_salary',
          q: '如果今天錄取你，報到前 90 天你會先從哪裡下手做出成績？另外，你的期望薪資範圍是多少？',
          focus: '即戰力思維與談薪錨定',
          tip: '拆成「前 30 天盤點、60 天小勝、90 天放大」，談薪要報合理區間並用戰績撐腰，別說依公司規定！',
          sampleBad: '前 90 天我應該會先熟悉環境、多看多學，看看主管交辦什麼我就盡力完成，希望能趕快融入團隊。薪水的話我沒有特別想法，依公司規定都可以，只要有學習機會就好。'
        }
      ]
    },
    english: {
      id: 'english',
      icon: '🌐',
      name: '外商英文面試／商務口說',
      shortName: '外商英文口說',
      lang: 'en-US',
      badge: '英文語音辨識',
      desc: '專攻台灣人最怕的外商英文 Pitch、STAR 行為題、與自我缺點／抗壓追問',
      jdPlaceholder: '(Optional) Paste English JD, e.g., Cross-functional APAC collaboration, KPI reporting, stakeholder alignment...',
      resumePlaceholder: '(Optional) Your key impact, e.g., 3 years in Taipei e-commerce ops; cut order errors by 25%...',
      presets: [
        {
          label: '🏢 外商 Operations / PM',
          role: 'Global Operations Specialist',
          jd: 'Collaborate with APAC teams, streamline workflows, present weekly KPIs in English, and resolve escalated client issues.',
          resume: '3 years experience in e-commerce operations in Taiwan; reduced order processing errors by 25%.'
        },
        {
          label: '✈️ 商務英語／口說衝刺',
          role: 'Business English Speaking',
          jd: 'Express clear opinions under time pressure, structure answers concisely, and propose practical workplace solutions.',
          resume: 'Working professional in Taipei collaborating with overseas partners and managers.'
        }
      ],
      defaultQuestions: [
        {
          qKey: 'en_intro',
          q: 'Walk me through your background in 60 seconds, and tell me what makes you a strong fit for this role?',
          focus: '英文 60 秒定位與亮點',
          tip: '避開 "I want to learn more"！改講 "Core strength + 1 concrete metric + Why this team".',
          sampleBad: 'Hello, my name is Kevin from Taiwan. I want to join your company because your company is very famous and I want to learn more English and new skills. I work very hard and I am very friendly.'
        },
        {
          qKey: 'en_star',
          q: 'Tell me about a time you faced a tight deadline or disagreed with a teammate. How did you handle it?',
          focus: '英文 STAR 衝突與抗壓題',
          tip: '用 STAR：1 句背景 → 強調「你」採取的具體行動 → 給出結果數字！',
          sampleBad: 'Last year we had a tight project and my teammate was very stubborn. Everything was stressful and messy, so I just worked overtime every night by myself to finish it on time.'
        },
        {
          qKey: 'en_weakness',
          q: 'What is one professional weakness you are actively improving, and how do you handle tough feedback?',
          focus: '英文缺點題與成長心態',
          tip: '千萬別說 "I have no weakness" 或 "I work too hard"！挑一個真實小缺點＋你已建立的修正系統。',
          sampleBad: 'Actually I think I have no big weakness, maybe sometimes I am too perfectionist and I work too hard. When my manager gives me negative feedback, I usually feel bad first and try harder next time.'
        }
      ]
    },
    academic: {
      id: 'academic',
      icon: '🎓',
      name: '研究所推甄／教甄／公職口試',
      shortName: '推甄・教甄口試',
      lang: 'zh-TW',
      badge: '教授壓力追問',
      desc: '原創教授口試與評審實境追問：報考動機、專題真實貢獻、突發危機應變',
      jdPlaceholder: '（選填）報考系所／類科名稱，例如：台大資管所推甄、國小英語教甄、高普考...',
      resumePlaceholder: '（選填）你的專題／教學／實習亮點，例如：畢業專題做醫療影像辨識，擔任兩學期助教...',
      presets: [
        {
          label: '📚 研究所推甄口試',
          role: '研究所推甄考生',
          jd: '審查重點：研究潛力、專題實作真實貢獻、為什麼選擇本所與特定指導教授、未來研究方向。',
          resume: '大學主修資管，畢業專題負責後端與資料分析，GPA 3.9，有半年新創實習經驗。'
        },
        {
          label: '🧑‍🏫 教師甄試口試',
          role: '正式教師甄試考生',
          jd: '審查重點：班級經營、親師溝通危機處理、差異化教學與素養導向課程設計。',
          resume: '代理教師 2 年，帶過高年級導師班，擅長結合數位互動工具提升學生課堂參與度。'
        }
      ],
      defaultQuestions: [
        {
          qKey: 'ac_motivation',
          q: '請簡短自我介紹，並說明：相關系所／學校這麼多，為什麼非我們這裡不可？你具體想解決什麼問題？',
          focus: '報考動機與明確問題意識',
          tip: '別只說「貴校名聲好、師資強」！點出你觀察到的具體現象＋為什麼這裡的資源最對口。',
          sampleBad: '各位教授好，我報考貴所是因為貴校名聲很好、師資非常優秀，而且我覺得這個領域未來很有發展性，所以想進來多學習充實自己，希望教授給我一個機會。'
        },
        {
          qKey: 'ac_project',
          q: '你備審裡提到的專題（或教學實務），如果是團隊合作，最難卡關的地方是哪裡？你個人做了什麼關鍵決定？',
          focus: '個人真實貢獻度與除錯反思',
          tip: '千萬別說「過程很順利」！具體講一個失敗或瓶頸、你怎麼查資料驗證修正，教授最愛這段。',
          sampleBad: '我的專題是跟四個組員一起做的，大家分工很平均，我主要負責幫忙整理資料跟做簡報，整個過程其實很順利沒有遇到太大問題，最後報告也有拿到不錯的分數。'
        },
        {
          qKey: 'ac_crisis',
          q: '如果進來後發現研究實驗一直失敗（或在教學／實務現場遇到情緒激動的家長投訴），你的第一步跟備案是什麼？',
          focus: '臨場危機處理與抗壓成熟度',
          tip: '遵循「先穩住事實與情緒 → 結構化拆解原因／溝通 → 提出備案與防再發機制」。',
          sampleBad: '如果遇到失敗或家長生氣，我會先道歉然後自己想辦法撐過去，如果真的解決不了就趕快找指導教授或主任幫忙處理，盡量不要把事情鬧大。'
        }
      ]
    },
    exam: {
      id: 'exam',
      icon: '📝',
      name: '台灣證照／國考／英語口說題庫',
      shortName: '考試證照衝刺',
      lang: 'zh-TW',
      badge: '原創無版權爭議',
      desc: '含多益／雅思風格英語口說、公職國營口試申論、台灣駕照路權法規情境（原創＋公開題型）',
      jdPlaceholder: '（選填）想加強的考試科目或弱項，例如：商務英語口說表達意見、公職行政申論、金融證照...',
      resumePlaceholder: '（選填）你的目標分數或距離考試天數，例如：距離考試剩 14 天，想衝口試 85 分以上...',
      presets: [
        {
          label: '🗣️ 英語口說模擬（原創）',
          role: '商務英語口說衝刺（原創模擬）',
          jd: '原創模擬多益／雅思口說風格：限時 60 秒清楚表達立場、提出兩個理由與具體實例。',
          resume: '目標 1 個月內提升英文口說流暢度與結構邏輯，減少卡詞。'
        },
        {
          label: '🏛️ 公職／國營口試',
          role: '台灣公職／國營事業複試口試',
          jd: '考察依法行政、危機溝通、行政中立與為民服務同理心（原創公務情境題）。',
          resume: '筆試已過關，準備複試口試衝刺 85 分以上。'
        },
        {
          label: '🚗 台灣駕照路權法規',
          role: '台灣汽機車法規情境口試',
          jd: '依台灣交通法規方向出原創情境題：無號誌路口路權、行人優先停讓、防禦駕駛處置。',
          resume: '準備考汽機車駕照，常搞混路權優先順序與法規重點。'
        }
      ],
      defaultQuestions: [
        {
          qKey: 'ex_english_opinion',
          q: '【原創英語口說模擬】Do you agree or disagree that companies should allow employees to work remotely at least two days a week? Give two clear reasons. (可用英文或中文練習結構！)',
          focus: '立場明確＋雙論點展開（限時 60 秒）',
          tip: '套用 PREP 結構：Point（立場）→ Reason 1（省通勤提效率）→ Reason 2（留才）→ Example（實例）！',
          sampleBad: 'I think remote work is good because I do not like traffic jam. Also I can sleep more at home. So I agree with this idea, thank you.'
        },
        {
          qKey: 'ex_civil_service',
          q: '【台灣公職／國營實戰題】如果你在第一線櫃檯服務，有民眾因資格不符申請補助被拒，當場拍桌大罵並拿出手機錄影揚言投訴媒體，你會怎麼一步步處理？',
          focus: '依法行政＋情緒降溫＋危機通報',
          tip: '掌握 4 步：安撫不對嗆 → 移至獨立空間 → 說明法規依據與「替代協助方案」→ 回報主管留紀錄！',
          sampleBad: '我會先跟他說我們都是照規定辦事沒辦法通融，請他不要錄影也不要大聲吵鬧影響別人，如果他一直罵我就叫保全或請主管出來解決。'
        },
        {
          qKey: 'ex_traffic_law',
          q: '【台灣駕照路權防禦駕駛題】你開車經過「無號誌」的十字路口，你是支道車、對方是幹道車，而且右側斑馬線剛好有行人準備過馬路。請說出正確的停讓順序與防禦駕駛動作！',
          focus: '台灣行人優先＋支道讓幹道法規',
          tip: '鐵則：1. 行人最優先（距 3 公尺以上完全停讓）→ 2. 支道車須停讓幹道車 → 3. 擺頭確認死角再起步！',
          sampleBad: '我會先按喇叭提醒行人跟旁邊的車，如果看對方車還有一點距離我就趕快加速先過路口，免得塞在中間更危險。'
        }
      ]
    }
  };

  /* ======================== API 設定管理 ======================== */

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

  /* ======================== 免費 AI 呼叫（自動識別 Gemini / Gemma 獨立池 / Groq 0.5秒極速） ======================== */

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
        // Gemma 系列走獨立運算池，Gemini 尖峰 503 時通常仍然暢通！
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
            { role: 'system', content: 'You are a strict, insightful Taiwanese interview coach. Always output valid JSON only.' },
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

  async function callGeminiJSON(prompt) {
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

    // 自動偵測 Groq 免費金鑰 (gsk_...)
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

  /* ======================== 1. 生成 3 題客製面試題 ======================== */

  async function generateQuestions({ scenarioId, persona, role, jd, resume }) {
    const sc = SCENARIOS[scenarioId] || SCENARIOS.job104;

    if (isLiveConfigured()) {
      const langRule = sc.lang === 'en-US'
        ? 'The questions (q) and sampleBad MUST be in natural English. focus and tip should be in Traditional Chinese (Taiwan).'
        : '所有欄位必須使用道地「台灣繁體中文」，禁止中國用語。';
      const personaDesc = persona === 'strict'
        ? '你是台灣嚴格的部門主管／口試委員，專門抓履歷空洞、邏輯漏洞與壓力追問。'
        : '你是親切但專業的人資／考官，重視真實案例與邏輯。';

      const prompt = `${personaDesc}
場景：${sc.name}｜職位／報考項目：${role || sc.shortName}
職缺或審查重點：${jd || '該領域核心能力'}
候選人經歷背景：${resume || '未提供'}

請設計 3 題「面向完全不同」的原創面試題（第1題定位與代表作、第2題衝突/挫折/實作細節、第3題未來計畫/談薪或危機應變），不得抄襲出版題庫。
${langRule}
請只回傳純 JSON：
{
  "questions": [
    { "qKey": "live_1", "q": "第1題", "focus": "考察重點(10字內)", "tip": "破題提示(35字內)", "sampleBad": "對應這題的1段典型踩雷示範回答(50-80字)" },
    { "qKey": "live_2", "q": "第2題", "focus": "...", "tip": "...", "sampleBad": "..." },
    { "qKey": "live_3", "q": "第3題", "focus": "...", "tip": "...", "sampleBad": "..." }
  ]
}`;
      try {
        const { json, usedModel } = await callGeminiJSON(prompt);
        if (Array.isArray(json.questions) && json.questions.length >= 3) {
          return { questions: json.questions.slice(0, 3), live: true, usedModel };
        }
      } catch (err) {
        if (!err.isTemporaryBusy) throw err;
        return {
          questions: sc.defaultQuestions.map(item => ({ ...item })),
          live: false,
          fallbackNotice: '⚡ Google 免費伺服器此刻全線尖峰塞車，已自動切換本機客製題庫不斷線練習！（改貼免費 Groq 金鑰 gsk_ 可 0.5 秒極速不塞車）'
        };
      }
    }

    await new Promise(r => setTimeout(r, 220));
    const roleLabel = (role || '').trim();
    const qs = sc.defaultQuestions.map((item, idx) => {
      if (idx === 0 && roleLabel && sc.lang === 'zh-TW' && scenarioId !== 'exam') {
        return {
          ...item,
          q: `請用 1 分鐘自我介紹，並直接告訴我：針對「${roleLabel}」這個位置，為什麼我們應該選你，而不是其他背景相似的候選人？`
        };
      }
      if (idx === 0 && roleLabel && sc.lang === 'en-US') {
        return {
          ...item,
          q: `Walk me through your background in 60 seconds, and explain why you are the right fit for "${roleLabel}".`
        };
      }
      return { ...item };
    });
    return { questions: qs, live: false };
  }

  /* ======================== 2. 逐題獨立的「修辭手術＋雙版本改寫＋主管追問」引擎 ======================== */

  function extractUserMetricSnippet(text, resume) {
    const src = (text || '') + '\n' + (resume || '');
    const m = src.match(/[^，,。.\n！!？?]{0,16}\d+\s*(?:%|％|倍|萬|千|小時|天|週|個月|年|人|筆|件|位|秒)[^，,。.\n！!？?]{0,14}/);
    return m ? m[0].trim() : '';
  }

  function buildPerQuestionRewrites({ qKey, scenarioId, role, resume, answer, metricSnippet }) {
    const target = role || (SCENARIOS[scenarioId]?.shortName || '這個職位');
    const proof = metricSnippet || (resume ? resume.slice(0, 46) : '過去主導關鍵專案並優化流程');

    const map = {
      job_intro: {
        shortSpoken: `您好，我目前有相關實務經驗，最擅長把需求快速落地成可量化的結果。像我之前${proof}，這讓我很熟悉「${target}」最核心的跨部門推進與數據追蹤。我研究過貴團隊近期的方向，相信進來能直接幫上忙，不只是來學，而是來一起把目標做起來。`,
        proVersion: `您好！針對「${target}」我用三個重點介紹自己：第一是定位，我專注在從問題拆解到結果交付；第二是代表作，先前我曾${proof}，證明我能在資源有限下交出實際產出；第三是契合度，貴職缺看重的能力正好是我過去兩年反覆驗證的強項，我有把握快速進入狀況、直接貢獻團隊 KPI。`,
        followUp: `「你剛剛提到『${proof.slice(0, 22)}』，如果當時沒有團隊其他人的資源，你一個人最關鍵的決策是什麼？」`
      },
      job_conflict: {
        shortSpoken: `上一份工作給了我很紮實的基礎，也完成了階段性專案，現在想找舞台更大、更重視數據討論的環境，所以才看「${target}」。至於遇到意見不合，我不會硬碰硬也不會盲從，而是先跟對方確認「我們共同要達成的指標是什麼」，再拿出使用者回饋或小規模測試數據，讓結果說話。`,
        proVersion: `先說轉職動機：我在前東家已經把現有負責的模組跑順（例如${proof}），接下來希望能進到產品節奏更快的團隊擴大影響力，因此主動鎖定貴公司。面對跨部門或主管的意見分歧，我習慣用三步驟處理：先重述對方最在意的風險、把兩邊的假設拆成可驗證的小指標、再約定一個一週的 A/B 測試或 MVP 實驗。這套做法過去幫我化解過多次卡關，最後雙方都服氣。`,
        followUp: `「說一個真的吵到快翻臉、但最後你還是照對方版本做卻出包的例子——你當時怎麼收尾？」`
      },
      job_90d_salary: {
        shortSpoken: `如果順利報到，前 30 天我會先盤點現有流程跟核心痛點，把大家最卡的 1 件小事修好建立信任；60 天內主導上線一個有感優化；90 天拉出可追蹤的成果數據。薪資部分，參考我過去的實務產出與市場行情，我期望年薪或月薪落在合理成長 10%～15% 的區間，當然也很願意依職責範圍一起討論！`,
        proVersion: `我會用 30-60-90 天推進：前 30 天做「深度診斷」，訪談上下游同事並盤點現有數據漏斗，交出一份優先順序清單；第 60 天交付「第一個快速勝利（Quick Win）」，優先改善投入小、成效明確的瓶頸；第 90 天建立可複製的追蹤機制，確保成果穩定放大。至於期望薪資，考量我過去曾${proof}、進來即可減少團隊摸索成本，我的期望區間是市場中上水準（例如現薪 +12%～18%），若貴公司獎金結構不同，我都可以看總年薪彈性討論。`,
        followUp: `「如果公司給的核薪比你期望低 15%，但承諾半年後看表現調薪，你會接嗎？為什麼？」`
      },
      en_intro: {
        shortSpoken: `Hi! I'm a hands-on specialist focused on ${target}. In my last role, ${metricSnippet ? `I delivered strong impact (${metricSnippet})` : 'I streamlined core workflows and improved execution speed by over 20%'}. What excites me about your team is how directly my background matches your APAC goals—I'm ready to contribute from week one.`,
        proVersion: `Thanks for having me. I'd sum up my fit for ${target} in three points: First, I specialize in turning ambiguous operational problems into measurable results. Second, my proudest track record was ${resume ? resume.slice(0, 80) : 'reducing recurring workflow errors by 25% across regional teams'}. Third, I've been following your team's expansion, and I'm excited to bring that exact execution discipline to help hit your upcoming quarterly KPIs.`,
        followUp: `"That's a clean pitch—can you walk me through the exact metric you personally owned versus your team's?"`
      },
      en_star: {
        shortSpoken: `Sure—on a recent tight-deadline launch, a teammate and I disagreed on scope. Instead of working silently in silos, I scheduled a 15-minute alignment call, listed the top two customer risks, and proposed cutting non-essential items for phase two. We shipped on time with zero critical bugs, and our collaboration actually got stronger afterward.`,
        proVersion: `Situation: Two weeks before a major release, a key stakeholder pushed for extra features that risked missing our deadline. Task: As the owner of delivery quality, I needed to protect the launch date without damaging trust. Action: I mapped out the trade-offs in a one-page data brief showing timeline impact, proposed a phased rollout, and got quick sign-off from both sides. Result: We hit 100% of our launch KPIs on schedule and delivered the phase-two requests smoothly ten days later.`,
        followUp: `"What if that teammate still refused your phased rollout—how would you escalate without sounding defensive?"`
      },
      en_weakness: {
        shortSpoken: `Earlier in my career, I tended to spend too much time polishing details before sharing drafts. I realized that slowed down team feedback. Now I use a strict "80% draft rule"—I share rough outlines within 24 hours to align early. When I receive tough feedback, I treat it as free data: clarify the expectation, adjust fast, and follow up to confirm.`,
        proVersion: `One real growth area I've worked hard on is delegating early instead of jumping in to fix bottlenecks myself. A year ago, that habit made me a single point of failure during peak weeks. To solve it, I built lightweight SOP checklists and weekly handoff reviews—which cut my ad-hoc fire-fighting time by roughly 30%. On tough feedback: I pause any emotional reaction, ask one clarifying question to make sure I understood the root issue, and turn it into a concrete action item by the next check-in.`,
        followUp: `"Give me a specific time your '80% draft' backfired with a senior leader—what did you learn?"`
      },
      ac_motivation: {
        shortSpoken: `各位老師好，我鎖定貴所／本校的「${target}」，不是只看名聲，而是我在過去專題與實務中（${proof}），發現了一個現場很常卡關的具體問題。我看過貴所幾位老師近期的研究與課程架構，剛好是我最想深入驗證的方向，所以我已經整理好初步構想，希望能進來紮實做出成果。`,
        proVersion: `各位評審老師好！我選擇「${target}」源於一個很明確的問題意識：過去我在${proof}的過程中，觀察到實務現場常因方法不夠系統化而效率打折。比對過幾個系所／單位後，發現貴單位在跨領域實作與理論基礎上的訓練最貼近我想解的題目。我這半年已主動先讀完相關文獻並做了小規模原型測試，期待進來後能把這份觀察轉化為有價值的論文／教學成果。`,
        followUp: `「你說看過我們老師的研究——那你具體舉出最近一篇你讀過、而且覺得有可以延伸改進的地方？」`
      },
      ac_project: {
        shortSpoken: `我們專題確實是團隊合作，但我個人主責的是最核心的資料清理與架構驗證這一段。中途我們其實卡關了整整兩週，準確率一直拉不上去；後來我把錯誤樣本一筆筆抓出來重看，發現是資料標註規則不一致，重新整理後成效才明顯跳升，這讓我學到「先驗證假設再寫程式／改設計」的重要性。`,
        proVersion: `這個專案雖然是多人協作，但我的個人關鍵貢獻在「系統瓶頸排除」。專案中期我們遇到真實瓶頸：原先照教科書套用的方法在實測資料上完全失準。當時我主動跳出來設計了三組對照實驗，逐層排查後才定位出關鍵變因，最終讓整體表現大幅改善（${proof}）。如果重來一次，我會在第一週就先建立自動化驗證指標，避免後期返工。`,
        followUp: `「如果當時組員不同意你花時間重標資料、只想趕快交差拿分數，你怎麼說服他們？」`
      },
      ac_crisis: {
        shortSpoken: `遇到實驗卡關或家長情緒激動時，我的第一步絕對不是急著辯解，而是「先承接情緒、再盤點事實」。如果是家長投訴，我會先同理對方擔心孩子的出發點，把客觀紀錄整理清楚約時間面對面溝通，同時提出具體改善方案與追蹤時間點；遇到超出權責的狀況也會帶著「已經整理好的兩個備案」請主管或老師指導，而不是只丟問題。`,
        proVersion: `我會用「穩、拆、備」三步驟面對危機：第一步「穩」——先冷靜傾聽並記錄客觀事實，避免在情緒高點下做錯誤承諾；第二步「拆」——把問題拆成「馬上能止血的短期處置」與「根因修正」，例如親師衝突先還原現場並約定雙週回報，研究失敗先拆變因做最小對照測試；第三步「備」——永遠先準備 Plan B 並主動向指導教授／主任匯報進度，讓團隊放心我是能扛事的人。`,
        followUp: `「如果對方還是不領情、堅持要求你立刻照他不合理的要求改，你底線會畫在哪裡？」`
      },
      ex_english_opinion: {
        shortSpoken: `I strongly agree that companies should offer at least two remote workdays a week. First, it cuts daily commuting stress and gives employees deeper focus time for complex tasks. Second, flexible hybrid policies help companies retain top talent. In my experience, working remotely twice a week actually improved my weekly output while keeping team meetings efficient on office days.`,
        proVersion: `I firmly support a hybrid model with at least two remote days per week, for two key reasons. First, productivity: eliminating two hours of commuting frees up uninterrupted focus blocks for deep analytical work. Second, talent competitiveness: hybrid flexibility significantly lowers turnover without raising payroll costs. With clear KPIs and core collaboration hours, hybrid work creates a clear win-win.`,
        followUp: `"What if a junior teammate struggles to stay productive at home—how would you balance flexibility with accountability?"`
      },
      ex_civil_service: {
        shortSpoken: `面對民眾拍桌錄影時，我會照四步冷靜處理：第一，語氣放慢先同理對方的急迫情緒，絕不制止錄影或硬碰硬；第二，主動邀請他到旁邊獨立洽談區坐下喝口水，降低衝突感；第三，把補助資格的法規條文白話說明清楚，同時主動幫他查有沒有其他「替代社會資源或補件管道」；第四，事後完整留存紀錄並向主管回報。`,
        proVersion: `這類高張力現場我會堅守「先處理情緒、再依法協助」原則：首先以開放傾聽姿態承接民眾焦慮，展現公開透明不怕被錄影的專業度；接著透過空間轉換避免圍觀升溫；再來逐條白話說明客觀法規依據，並主動盤點是否符合其他替代補助或急難救助資格；最後完成事件通報與書面紀錄，兼顧依法行政與機關形象。`,
        followUp: `「如果這位民眾事後真的找民意代表施壓要求破例通融，你怎麼回覆才不得罪人又能守住法規紅線？」`
      },
      ex_traffic_law: {
        shortSpoken: `這個情境有明確的「絕對優先順序」：第一優先永遠是斑馬線上的行人，必須在距離行人穿越道 3 公尺以上完全煞停禮讓通過；第二，身為無號誌路口的支道車，必須在停止線前停車再開，確實禮讓幹道車先行；最後起步前要左右擺頭確認 A 柱死角沒有機車或二次過馬路的行人，再緩慢通過，絕對不能按喇叭催促或搶快！`,
        proVersion: `依台灣《道路交通管理處罰條例》與防禦駕駛原則分三層：第一，行人絕對優先——遇行人穿越道有行人準備通過，無論有無號誌皆須保持 3 公尺以上距離完全停讓（未停讓最高可罰 NT$6,000 並記點）；第二，車道優先權——無號誌路口「支道車須停讓幹道車」，應完全停車確認左右無來車；第三，防禦駕駛細節——起步前擺頭避開 A 柱盲區、留意後方機車鑽縫，絕不搶快逼讓。`,
        followUp: `「法規追問：如果這是兩條同等級、都沒有劃分幹支道的無號誌路口，左方車跟右方車誰要先讓誰？」`
      }
    };

    return map[qKey] || map.job_intro;
  }

  function evaluateOffline({ scenarioId, persona, questionObj, answer, role, jd, resume }) {
    const sc = SCENARIOS[scenarioId] || SCENARIOS.job104;
    const text = (answer || '').trim();
    const isEn = sc.lang === 'en-US';
    const wordLen = isEn ? text.split(/\s+/).filter(Boolean).length : text.length;
    const qKey = questionObj.qKey || 'job_intro';

    const redFlags = [];
    const surgeries = []; // { bad, better, why }
    let structure = 64;
    let persuasion = 56;
    let relevance = 62;
    let delivery = 66;

    // 1. 通用地雷句捕捉＋直接產生「紅綠手術對照」
    const surgicalTraps = [
      {
        re: /(多學習|學東西|進去學習|充實自己|多看多學|learn more|learn new skills)/i,
        flag: '把公司／研究所講成「補習班」，考官最想知道你能貢獻什麼，而不是只想來學！',
        better: isEn ? 'apply my past track record to deliver measurable results fast' : '把過去累積的實戰能力，直接轉化成團隊可量化的產出'
      },
      {
        re: /(前主管很難溝通|主管很難溝通|同事也很難搞|想法很固執|前公司很爛|很沒意思|very stubborn|stressful and messy)/i,
        flag: '公開抱怨前主管或同事，考官會立刻懷疑你的合作度與抗壓性！',
        better: isEn ? 'we had different priorities on scope, so I aligned both sides with data' : '過去累積了紮實經驗，現在想找更重視數據討論與快速迭代的團隊舞台'
      },
      {
        re: /(依公司規定|沒有特別想法|都可以|隨便)/i,
        flag: '談薪說「依公司規定都可以」，等於放棄談判權、容易被壓低底薪！',
        better: '參考市場行情與我過往能帶來的產值，期望落在合理成長 10%～15% 的區間，也願意依職責討論'
      },
      {
        re: /(先照對方意思做|免得吵架|照對方意思|worked overtime every night by myself)/i,
        flag: '衝突只靠「吞忍／自己硬扛加班」，主管會覺得你缺乏向上溝通與協作能力！',
        better: isEn ? 'I proposed a 15-min alignment call to agree on priorities and a phased rollout' : '我先對齊雙方共同目標，再用小規模測試數據一起決定最穩的版本'
      },
      {
        re: /(沒有缺點|沒什麼缺點|no big weakness|too perfectionist|work too hard)/i,
        flag: '「沒缺點／太完美主義」是面試官最討厭的假謙虛，顯得缺乏真實反思！',
        better: isEn ? 'I used to over-polish early drafts, so I built an 80% early-review habit' : '我以前太追求初稿完美而延後對齊，現在改成 24 小時內先交 80% 草案快速修正'
      },
      {
        re: /(貴校名聲很好|名聲很好|師資非常優秀|very famous|給我一個機會|會努力)/i,
        flag: '客套話太通用，套在任何公司／學校都成立，完全沒有記憶點！',
        better: isEn ? 'your team’s recent APAC expansion directly matches the workflows I improved' : '貴單位在特定實作領域的方向，正好對口我過去專題觀察到的核心痛點'
      },
      {
        re: /(過程其實很順利|過程很順利|沒有遇到太大問題|幫忙整理資料跟做簡報)/i,
        flag: '說「過程很順利／只負責整理資料」，教授會懷疑你根本不是專題核心成員！',
        better: '中期曾遇到準確率停滯的瓶頸，我親自排查錯誤樣本並重整規則，最後成功拉升成效'
      },
      {
        re: /(自己想辦法撐過去|找指導教授或主任幫忙|不要把事情鬧大)/i,
        flag: '危機處理只說「自己撐／丟給長官」，少了結構化止血步驟與備案！',
        better: '先冷靜承接情緒與盤點事實，提出短期止血方案，並帶著兩個可行備案向主管／老師匯報'
      },
      {
        re: /(按喇叭提醒|加速先過|先過路口)/i,
        flag: '嚴重違規與危險駕駛觀念！遇行人與幹道車必須完全停讓，搶快極易肇事且重罰！',
        better: '距離斑馬線 3 公尺以上完全停讓行人，且支道車須停讓幹道車完全通過後，確認 A 柱死角再緩慢起步'
      },
      {
        re: /(不要錄影|叫保全|照規定辦事沒辦法)/i,
        flag: '第一線公務現場「制止錄影／生硬回絕」最容易引爆炎上公關危機！',
        better: '語氣放緩先同理情緒、邀至獨立會談室，用白話說明法規依據並主動查詢替代補助方案'
      },
      {
        re: /(sleep more|do not like traffic jam)/i,
        flag: '口說理由偏個人偷懶感，商務英語口試應從「工作效率／專注度／團隊留才」切入才拿高分！',
        better: 'eliminates commuting fatigue and creates uninterrupted focus blocks for high-value tasks'
      }
    ];

    surgicalTraps.forEach(t => {
      const m = text.match(t.re);
      if (m) {
        redFlags.push(t.flag);
        surgeries.push({ bad: m[0], better: t.better });
        persuasion -= 11;
        relevance -= 8;
      }
    });

    // 2. 針對「每一題專屬必考要素」做精準檢查（不會 3 題檢查一樣的東西！）
    const hasNumbers = /\d+\s*(%|％|倍|萬|千|小時|天|週|個月|年|人|筆|件|位|k|K|M|\$)/.test(text);
    if (qKey === 'job_intro' || qKey === 'en_intro' || qKey === 'ac_motivation') {
      if (!hasNumbers) {
        redFlags.push('自我介紹／動機題缺少「1 個量化戰績數字」（例：提升 18%、省下 4 小時），很難壓過其他候選人');
        surgeries.push({ bad: '（缺少量化成果）', better: isEn ? 'Add 1 concrete metric (e.g., cut errors by 25% / boosted conversion 18%)' : '補進 1 句具體數字戰績（例：「曾讓轉換率提升 18%」或「省下每週 5 小時人力」）' });
        persuasion -= 8;
      } else {
        persuasion += 18;
      }
    } else if (qKey === 'job_conflict' || qKey === 'en_star' || qKey === 'ac_project') {
      if (!/溝通|數據|測試|實驗|排查|對齊|驗證|align|data|test|result|outcome/i.test(text)) {
        redFlags.push('這題考的是「解決衝突／排錯的具體方法」，你缺少「對齊目標 → 數據／實驗驗證」的步驟');
        surgeries.push({ bad: '（缺少拆解步驟）', better: isEn ? 'State 1 concrete alignment action + measurable result' : '補上「先對齊共同 KPI → 做小規模數據驗證 → 最後達成的結果」' });
        structure -= 10;
      } else {
        structure += 14;
        persuasion += 12;
      }
    } else if (qKey === 'job_90d_salary') {
      if (!/30|60|90|第一個月|盤點|短期/i.test(text)) {
        redFlags.push('沒有拆出「30 / 60 / 90 天」具體落地節奏，聽起來像進來要等主管餵指令');
        surgeries.push({ bad: '（缺少階段目標）', better: '拆成「前 30 天盤點痛點 → 60 天交付第一個小成果 → 90 天放大指標」' });
        structure -= 12;
      } else {
        structure += 16;
      }
      if (!/\d+\s*(k|K|萬|千|%|％)|區間|市場行情/.test(text)) {
        redFlags.push('沒有報出「具體期望薪資區間」，談薪容易被動！');
        persuasion -= 8;
      } else {
        persuasion += 14;
      }
    } else if (qKey === 'en_weakness' || qKey === 'ac_crisis') {
      if (!/系統|機制|規則|備案|步驟|流程|habit|checklist|system|plan/i.test(text)) {
        redFlags.push('這題高分關鍵是提出「具體修正系統／Plan B 備案」，而不只是口頭說會改進');
        surgeries.push({ bad: '（只說會努力改進）', better: isEn ? 'Name the exact habit/checklist you built and the result it produced' : '明確說出你建立的檢查流程／Plan B 備案，證明可複製而非碰運氣' });
        structure -= 10;
      } else {
        structure += 14;
        relevance += 12;
      }
    }

    // 長度與結構檢查
    if ((isEn && wordLen < 18) || (!isEn && wordLen < 35)) {
      structure -= 12;
      delivery -= 10;
      redFlags.push('回答過短，考官難以評估你的真實思考深度');
    } else if ((isEn && wordLen >= 35) || (!isEn && wordLen >= 68)) {
      delivery += 10;
    }

    if (/首先|第一|第二|最後|結果|因此|針對|具體|First|Second|Action|Result|Specifically/i.test(text)) {
      structure += 10;
      delivery += 6;
    }

    if (hasNumbers) persuasion += 8;

    const clamp = v => Math.max(30, Math.min(95, Math.round(v)));
    structure = clamp(structure);
    persuasion = clamp(persuasion);
    relevance = clamp(relevance);
    delivery = clamp(delivery);
    const total = Math.round(structure * 0.25 + persuasion * 0.3 + relevance * 0.25 + delivery * 0.2);

    const metricSnippet = extractUserMetricSnippet(text, resume);
    const rewrites = buildPerQuestionRewrites({ qKey, scenarioId, role, resume, answer: text, metricSnippet });

    const strictPrefix = persona === 'strict' ? '（眉頭一皺，在評分表畫紅線）' : '（禮貌微笑，但心裡幫你扣了幾分）';
    let innerOS;
    if (total >= 80) {
      innerOS = `${strictPrefix}「這題答得很穩、結構跟邏輯都在線！只要把後面我預告的那句追問也先準備好，基本上就穩過這一關了。」`;
    } else if (surgeries.length > 0) {
      innerOS = `${strictPrefix}「你剛剛講出『${surgeries[0].bad}』的時候我其實就先扣分了——${redFlags[0].split('，')[0]}。這題改照下面 30 秒口語版重講一次，體感會差超多！」`;
    } else {
      innerOS = `${strictPrefix}「方向沒錯，但聽完沒有記憶點跟具體證據，我很難在面試後跟大主管強力推薦你。」`;
    }

    return {
      total,
      scores: { structure, persuasion, relevance, delivery },
      innerOS,
      redFlags: [...new Set(redFlags)].slice(0, 3),
      surgeries: surgeries.slice(0, 3),
      rewriteShort: rewrites.shortSpoken,
      rewritePro: rewrites.proVersion,
      followUp: rewrites.followUp,
      oneLineVerdict: total >= 80 ? '表現有即戰力，已達進複試水準！' : total >= 65 ? '底子不錯，改掉關鍵扣分句就能衝 85+' : '這題踩到經典地雷，看下方「紅綠語句手術」馬上補救！',
      live: false
    };
  }

  async function evaluateAnswer(params) {
    const { scenarioId, persona, questionObj, answer, role, jd, resume } = params;
    const sc = SCENARIOS[scenarioId] || SCENARIOS.job104;

    if (isLiveConfigured()) {
      const tone = persona === 'strict'
        ? '你是犀利、直白但專業的台灣嚴格主管／口試委員，innerOS 要具體點出候選人剛剛哪一句話讓你扣分或加分。'
        : '你是親切、專業且一針見血的台灣資深人資／考官。';
      const rewriteLang = sc.lang === 'en-US'
        ? '"rewriteShort" (45-65 words natural spoken English) and "rewritePro" (80-115 words senior STAR English) and "followUp" MUST be in natural English; other explanations in Traditional Chinese (Taiwan).'
        : '所有欄位皆須使用道地「台灣繁體中文」，禁止中國用語。';

      const prompt = `${tone}
場景：${sc.name}｜職位／項目：${role || sc.shortName}
職缺或審查重點：${jd || '未提供'}
候選人背景：${resume || '未提供'}
本題題目：${questionObj.q}
本題考察重點：${questionObj.focus}
候選人剛剛的實際回答：${answer}

【重要要求】
1. 必須「100% 針對本題題目」與「候選人剛剛這段實際回答」評分與改寫，嚴禁答非所問或套用別題的自我介紹罐頭稿！
2. "surgeries" 必須直接引用候選人原話中空泛或踩雷的片段（bad），並給出精準替換講法（better）。
3. 提供兩種改寫："rewriteShort"（30秒自然口語好背版，像真人講話）與 "rewritePro"（進階高薪／高分架構版）。
4. "followUp" 寫出面試官聽完這段回答後，80% 會緊咬著問的下一句壓力追問。
${rewriteLang}

請只回傳純 JSON：
{
  "total": 0到100整數,
  "scores": { "structure": 0到100, "persuasion": 0到100, "relevance": 0到100, "delivery": 0到100 },
  "innerOS": "面試官聽完這題心裡最真實的 OS（45～80字，引用候選人內容）",
  "redFlags": ["抓出的第1個踩雷點", "第2個可優化處"],
  "surgeries": [{ "bad": "候選人原句片段", "better": "高情商精準改講法" }],
  "rewriteShort": "30 秒自然口語高分版",
  "rewritePro": "進階高薪／高分架構版",
  "followUp": "面試官接下來最可能緊咬追問的一句話",
  "oneLineVerdict": "20字內精準總評"
}`;
      try {
        const { json, usedModel } = await callGeminiJSON(prompt);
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
          rewriteShort: json.rewriteShort || json.rewrite || '',
          rewritePro: json.rewritePro || json.rewrite || '',
          followUp: json.followUp || '',
          oneLineVerdict: json.oneLineVerdict || '持續針對弱點修辭就能穩穩過關！',
          live: true,
          usedModel
        };
      } catch (err) {
        if (!err.isTemporaryBusy) throw err;
        const offline = evaluateOffline(params);
        offline.fallbackNotice = '⚡ Google 免費伺服器此刻全線塞車，本題已自動無縫改由 v2 智慧抓雷引擎評分（不斷線！）';
        return offline;
      }
    }

    await new Promise(r => setTimeout(r, 300));
    return evaluateOffline(params);
  }

  /* ======================== 3. 生成 4:5「面試防雷戰報卡 PNG」 ======================== */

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

  function renderReportCardDataUrl({ scenarioName, role, avgScore, avgMetrics, topQuote, weakestLabel }) {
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

    drawRoundRect(ctx, 72, 72, 420, 56, 28);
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
    ctx.font = `900 54px ${font}`;
    ctx.fillText(role || scenarioName, 72, 195);

    ctx.fillStyle = '#94A3B8';
    ctx.font = `700 28px ${font}`;
    ctx.fillText(`模擬場景：${scenarioName}（3 題語音實戰）`, 72, 250);

    drawRoundRect(ctx, 72, 305, W - 144, 280, 32);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    const tier = avgScore >= 82 ? { label: '🔥 穩進下一關等級', color: '#059669' }
      : avgScore >= 68 ? { label: '⚡ 差臨門一腳，修完就能上', color: '#D97706' }
      : { label: '🚨 高風險踩雷！先練再上戰場', color: '#E11D48' };

    ctx.fillStyle = '#64748B';
    ctx.font = `800 26px ${font}`;
    ctx.fillText('模擬面試綜合評分', 116, 366);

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
      { label: '數據說服力', val: avgMetrics.persuasion },
      { label: '職位契合度', val: avgMetrics.relevance },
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
    ctx.fillText('面試防雷考官｜省事百貨台灣 AI 模擬面試（原創題庫・開口就能練）', W / 2, 1282);

    return c.toDataURL('image/png');
  }

  global.TwMockInterviewer = {
    SCENARIOS,
    getApiConfig,
    saveApiConfig,
    isLiveConfigured,
    generateQuestions,
    evaluateAnswer,
    renderReportCardDataUrl
  };
})(window);

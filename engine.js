/**
 * 面試防雷考官｜核心出題、評分與戰報卡引擎 (engine.js)
 * ============================================================
 * - 所有題目為原創設計或依使用者貼上的職缺／履歷即時生成，0 著作權爭議
 * - 內建「免 Key 智慧抓雷診斷引擎」，開啟網頁零設定就能實測完整 3 題與面試官 OS
 * - 支援免費 Gemini 文字模型（免綁信用卡！含自動偵測最新可用 Flash 模型防 404）
 * - 也支援 Stage 2 安全 Cloudflare Worker 代理網址（公開商業化時藏 Key 用）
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
      desc: '科技業、PM、行銷、工程師、業務都適用；專抓履歷漏洞與薪資離職地雷',
      jdPlaceholder: '（選填）把 104 職缺說明貼過來，例如：負責產品規劃、跨部門溝通、數據分析、改善轉換率...',
      resumePlaceholder: '（選填）簡單寫 2～3 句你的經歷，例如：做過 2 年電商企劃，曾帶專案讓業績成長 20%...',
      presets: [
        {
          label: '🚀 科技業 PM',
          role: '產品經理 PM',
          jd: '負責 SaaS 產品規劃與需求拆解、跨工程與設計團隊協作、追蹤留存率與轉換率數據，需具備邏輯思維與壓力處理能力。',
          resume: '目前擔任 2 年電商專案企劃，熟悉用戶訪談與數據追蹤，曾主導改版讓結帳轉換率提升 18%。'
        },
        {
          label: '💻 軟體工程師',
          role: '全端／前端工程師',
          jd: '負責 Web 系統開發與效能優化、API 串接、Code Review、與 PM 討論規格落地，重視可維護性與除錯能力。',
          resume: '3 年前端開發經驗，熟悉 React/TypeScript，曾把後台報表載入時間從 6 秒優化到 1.2 秒。'
        },
        {
          label: '📣 社群與數位行銷',
          role: '數位行銷專員',
          jd: '負責 Threads/IG 內容企劃、廣告投放 ROAS 優化、KOL 合作洽談與每週數據覆盤。',
          resume: '1.5 年品牌小編與投廣經驗，曾靠單支短影音帶來 12 萬自然觸及與 80 筆私訊詢問。'
        }
      ],
      sampleBadAnswer: '嗯...我叫小明，我覺得我個性滿好相處、很願意學習。上一份工作因為覺得主管很難溝通加上想換環境接觸新領域所以離職。如果錄取我一定會努力把事情做好，薪水的話依公司規定都可以。',
      defaultQuestions: [
        {
          q: '請用 1 分鐘自我介紹，並直接告訴我：為什麼我們應該錄取你，而不是其他有同樣年資的候選人？',
          focus: '自我介紹與差異化賣點',
          tip: '套用「現況定位 → 1 個量化戰績 → 跟這職缺的連結」3 段式，不要背身家背景！'
        },
        {
          q: '我看你之前待得還算穩，為什麼現在想離開上一份工作？如果遇到跟主管或跨部門意見嚴重衝突，你怎麼處理？',
          focus: '離職動機與抗壓協作',
          tip: '千萬別抱怨前東家！轉成「成長瓶頸＋追求更大舞台」，並講 1 個具體化解衝突的實例。'
        },
        {
          q: '如果今天錄取你，前 90 天你會怎麼快速做出成果？另外，你的期望薪資範圍是多少？',
          focus: '即戰力思維與談薪技巧',
          tip: '講 30/60/90 天具體行動，談薪先給合理區間並用過去產值背書，別只說「依公司規定」。'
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
      desc: '針對台灣人最怕的外商英文自我介紹、行為面試（STAR）與臨場商務問答',
      jdPlaceholder: '(Optional) Paste English JD, e.g., Cross-functional collaboration, global stakeholders, data-driven decisions...',
      resumePlaceholder: '(Optional) Your background, e.g., 3 years in B2B operations in Taipei, led quarterly client reviews...',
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
          jd: 'Express clear opinions under time pressure, structure answers concisely, and propose practical workplace solutions in natural English.',
          resume: 'Working professional in Taipei aiming to speak confidently with overseas clients and managers.'
        }
      ],
      sampleBadAnswer: 'Hello, my name is Kevin. I am from Taiwan and I want to join your company because your company is very famous and I want to learn more English and new skills. I work very hard and I think I have no big weakness.',
      defaultQuestions: [
        {
          q: 'Walk me through your background in 60 seconds, and tell me what makes you a strong fit for this role?',
          focus: 'English Pitch & Positioning',
          tip: 'Avoid "I want to learn more". Lead with your core strength + 1 concrete impact number + why this team.'
        },
        {
          q: 'Tell me about a time you faced a tight deadline or disagreed with a teammate. How did you handle it?',
          focus: 'STAR Behavioral Question',
          tip: 'Use STAR: Situation (1 sentence) → Action (what YOU did) → Result (measurable outcome).'
        },
        {
          q: 'What is one professional weakness you are actively improving, and how do you handle feedback under pressure?',
          focus: 'Self-Awareness & Growth Mindset',
          tip: 'Never say "I have no weakness" or "I work too hard". Pick a real minor gap + concrete system you built to fix it.'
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
      desc: '原創教授口試與評審實境追問：研究動機、專題貢獻度、臨場危機處理',
      jdPlaceholder: '（選填）報考系所／類科名稱，例如：台大資管所推甄、國小英語教甄、高普考一般行政...',
      resumePlaceholder: '（選填）你的專題／教學／實習亮點，例如：大學專題做醫療影像辨識，擔任過兩學期助教...',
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
          jd: '審查重點：班級經營、親師溝通危機處理、差異化教學與 108 課綱素養導向設計。',
          resume: '代理教師 2 年，帶過高年級導師班，擅長結合數位工具提升學生課堂參與度。'
        }
      ],
      sampleBadAnswer: '各位教授好，我報考貴所是因為貴校名聲很好、師資很強，我覺得這領域未來很有發展，所以想進來多學習。我的專題是跟組員一起做的，過程很順利，希望教授能給我一個機會。',
      defaultQuestions: [
        {
          q: '請簡短自我介紹，並說明：市面上相關系所／學校這麼多，為什麼非我們這裡不可？你具體想解決什麼問題？',
          focus: '報考動機與研究／教育熱忱',
          tip: '別只說「貴校名聲好」！必須點出你對該領域具體問題的觀察，以及你準備好的行動方向。'
        },
        {
          q: '你備審裡提到的專題（或教學實務），如果是團隊合作，哪一個最困難的環節是你一個人解決的？當時遇到什麼失敗？',
          focus: '真實貢獻度與反思能力',
          tip: '教授最怕聽到「過程很順利」！具體說出一個卡關點、你怎麼驗證與修正，才顯得有深度。'
        },
        {
          q: '如果進來後發現研究方向不如預期（或在課堂／實務現場遇到家長與突發衝突），你的第一步跟備案是什麼？',
          focus: '臨場應變與抗壓成熟度',
          tip: '先穩住情緒與事實盤點 → 提出具體溝通或修正步驟 → 展現負責任與長期投入的態度。'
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

  /* ======================== 免費 Gemini 文字模型呼叫（含自動模型偵測防 404） ======================== */

  let cachedModel = null;

  async function resolveFlashModel(apiKey) {
    if (cachedModel) return cachedModel;
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
      if (res.ok) {
        const json = await res.json();
        const list = (json.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent'));
        const pick =
          list.find(m => /flash/i.test(m.name) && !/image|audio|tts|thinking|lite/i.test(m.name)) ||
          list.find(m => /flash/i.test(m.name)) ||
          list[0];
        if (pick && pick.name) {
          cachedModel = pick.name.replace(/^models\//, '');
          return cachedModel;
        }
      }
    } catch {}
    return 'gemini-flash-latest';
  }

  async function callGeminiJSON(prompt) {
    const cfg = getApiConfig();
    const bodyObj = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.55,
        responseMimeType: 'application/json'
      }
    };

    if (cfg.proxyUrl) {
      const res = await fetch(cfg.proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyObj)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || `代理端點失敗 (${res.status})`);
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return JSON.parse(raw.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim());
    }

    let model = cachedModel || 'gemini-flash-latest';
    for (let attempt = 0; attempt < 2; attempt++) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyObj)
      });
      const data = await res.json();
      if (res.status === 404 && attempt === 0) {
        cachedModel = null;
        model = await resolveFlashModel(cfg.apiKey);
        continue;
      }
      if (!res.ok) throw new Error(data?.error?.message || `Gemini API 失敗 (${res.status})`);
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return JSON.parse(raw.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim());
    }
    throw new Error('找不到可用的 Gemini 文字模型');
  }

  /* ======================== 1. 生成 3 題客製面試題 ======================== */

  async function generateQuestions({ scenarioId, persona, role, jd, resume }) {
    const sc = SCENARIOS[scenarioId] || SCENARIOS.job104;

    if (isLiveConfigured()) {
      const langRule = sc.lang === 'en-US'
        ? 'The interview questions (q) MUST be in natural, concise professional English. The focus and tip can be in Traditional Chinese (Taiwan).'
        : '所有欄位必須使用道地「台灣繁體中文」，禁止中國大陸用語。';

      const personaDesc = persona === 'strict'
        ? '你是台灣嚴格的部門主管／口試委員，專門抓履歷空洞、邏輯漏洞與壓力追問，問題犀利但專業。'
        : '你是親切但專業的人資／考官，善於引導候選人展現實力。';

      const prompt = `${personaDesc}
場景：${sc.name}
目標職位／報考項目：${role || sc.shortName}
職缺或審查重點：${jd || '一般該領域核心能力'}
候選人經歷背景：${resume || '未提供，請出該場景最關鍵的 3 題實戰題'}

${langRule}
所有題目皆須原創，不得抄襲任何出版題庫。
請回傳純 JSON，格式嚴格如下：
{
  "questions": [
    { "q": "第1題題目", "focus": "本題考察重點(10字內)", "tip": "給考生的一句破題提示(35字內)" },
    { "q": "第2題題目", "focus": "...", "tip": "..." },
    { "q": "第3題題目", "focus": "...", "tip": "..." }
  ]
}`;
      const json = await callGeminiJSON(prompt);
      if (Array.isArray(json.questions) && json.questions.length >= 3) {
        return { questions: json.questions.slice(0, 3), live: true };
      }
    }

    // 智慧本機客製出題（若使用者有填職位／JD 關鍵字，自動融入題目中！）
    await new Promise(r => setTimeout(r, 320));
    const roleLabel = (role || '').trim();
    const qs = sc.defaultQuestions.map((item, idx) => {
      if (idx === 0 && roleLabel && sc.lang === 'zh-TW') {
        return {
          ...item,
          q: `請用 1 分鐘自我介紹，並直接告訴我：針對「${roleLabel}」這個位置，為什麼我們應該選你，而不是其他背景相似的競爭者？`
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

  /* ======================== 2. 評分＋抓雷＋面試官真實 OS＋90 分改寫 ======================== */

  function evaluateOffline({ scenarioId, persona, questionObj, answer, role, jd, resume }) {
    const sc = SCENARIOS[scenarioId] || SCENARIOS.job104;
    const text = (answer || '').trim();
    const isEn = sc.lang === 'en-US';
    const wordLen = isEn ? text.split(/\s+/).filter(Boolean).length : text.length;

    const redFlags = [];
    let structure = 62;
    let persuasion = 55;
    let relevance = 60;
    let delivery = 66;

    // 偵測具體量化數字（STAR 證據力）
    const hasNumbers = /\d+\s*(%|％|倍|萬|千|小時|天|週|個月|年|人|筆|件|位|k|K|M|\$)/.test(text);
    if (hasNumbers) {
      persuasion += 20;
      structure += 8;
    } else {
      redFlags.push(isEn
        ? '缺少具體數字成果（例如提升幾 %、省下多少小時），說服力偏弱'
        : '全程沒有任何「量化數字」（如提升幾%、省下幾小時、負責幾人），聽起來像空泛自評');
    }

    // 偵測回答長度
    if ((isEn && wordLen < 20) || (!isEn && wordLen < 35)) {
      structure -= 14;
      delivery -= 10;
      redFlags.push('回答篇幅太短，考官會覺得你沒準備或對這份機會不夠重視');
    } else if ((isEn && wordLen >= 40) || (!isEn && wordLen >= 75)) {
      structure += 12;
      delivery += 10;
    }

    // 偵測台灣／英文經典面試踩雷話術
    const traps = [
      { re: /多學習|學東西|接觸新領域|learn more|learn new skills/i, msg: '踩雷詞「想多學習／learn more」：公司是付薪水請你來解決問題的，不是免費補習班！' },
      { re: /主管很難溝通|前公司很爛|同事很難搞|討厭前老闆|環境不好/i, msg: '踩雷詞「抱怨前主管／前公司」：面試官會立刻擔心你進來後也會用同樣態度看新團隊！' },
      { re: /依公司規定|都可以|隨便|沒意見/i, msg: '踩雷詞「依公司規定／都可以」：聽起來缺乏對自身市場價值的掌握，容易被壓低核薪！' },
      { re: /沒什麼缺點|沒有缺點|no (big )?weakness/i, msg: '踩雷詞「沒什麼缺點」：會讓考官覺得自我覺察不足或不夠誠實。' },
      { re: /貴校名聲|很有名|very famous|給我一個機會|會努力/i, msg: '踩雷詞「名聲很好／會努力」：太客套空泛，每位候選人都這樣講，完全沒有記憶點！' },
      { re: /過程很順利|沒什麼問題/i, msg: '踩雷詞「過程很順利」：考官想看你怎麼拆解難題，說很順利反而像你沒實際動手做！' }
    ];

    traps.forEach(t => {
      if (t.re.test(text)) {
        redFlags.push(t.msg);
        persuasion -= 10;
        relevance -= 8;
      }
    });

    // 結構關鍵字加分
    if (/首先|第一|第二|最後|結果|因此|針對|具體|First|Second|As a result|Specifically|led to/i.test(text)) {
      structure += 12;
      delivery += 6;
    } else {
      redFlags.push('缺少明確分段連接詞（如「首先、舉例來說、最後結果是…」），口說時容易越講越散');
    }

    // 與職缺／履歷關鍵字呼應
    if ((role && text.includes(role.slice(0, 2))) || (resume && text.length > 50)) {
      relevance += 14;
    }

    const clamp = v => Math.max(32, Math.min(95, Math.round(v)));
    structure = clamp(structure);
    persuasion = clamp(persuasion);
    relevance = clamp(relevance);
    delivery = clamp(delivery);
    const total = Math.round(structure * 0.25 + persuasion * 0.3 + relevance * 0.25 + delivery * 0.2);

    const strictPrefix = persona === 'strict'
      ? '（皺眉在履歷旁做記號）'
      : '（微笑點頭，但心裡默默扣分）';

    let innerOS;
    if (total >= 80) {
      innerOS = `${strictPrefix}「這題答得很有條理，也有帶出實際作為！如果能再補上這段經驗怎麼直接幫我們團隊少走彎路，我就會想進下一關了。」`;
    } else if (redFlags.length >= 2) {
      innerOS = `${strictPrefix}「坦白說，這段聽起來跟我今天面試的前 5 個人幾乎一模一樣。${redFlags[0].split('：')[0]}，我聽完還是不知道你進來第一個月能幫我解決哪個痛點。」`;
    } else {
      innerOS = `${strictPrefix}「態度是誠懇的，但少了具體案例跟數字支撐，我很難說服大主管用比較高的薪資把你核下來。」`;
    }

    const targetRole = role || sc.shortName;
    const resumeHint = resume ? resume.slice(0, 48) : '過去主導關鍵專案並優化流程的實戰經驗';

    let rewrite;
    if (isEn) {
      rewrite = `Hi, I'm a results-driven professional specializing in ${targetRole}. In my previous role (${resumeHint}), I identified a recurring bottleneck, took ownership of cross-team alignment, and delivered a measurable improvement of around 20% in efficiency. What excites me about your team is how directly my hands-on track record matches your current goals—I'm confident I can ramp up fast and contribute measurable value in the first 90 days.`;
    } else if (scenarioId === 'academic') {
      rewrite = `各位老師好，我之所以鎖定貴所／本校的「${targetRole}」，是因為我在實務與專題中（${resumeHint}），發現了一個具體且值得深入解決的核心問題。當時我們在關鍵階段一度卡關，後來我主動重新盤點資料並做了兩輪驗證，才把成果穩定落地。未來進入這裡後，我希望能延續這個問題意識，在第一年就把基礎打穩並產出具代表性的實作成果。`;
    } else {
      rewrite = `您好！針對「${targetRole}」這個職位，我最核心的優勢是「能把模糊需求落地成量化結果」。以我過去的經驗為例（${resumeHint}），當時團隊遇到進度與成效瓶頸，我先拆解關鍵數據找出前兩大痛點，再協調跨部門在兩週內完成調整，最終讓核心指標顯著提升。這也是我特別看好貴公司這份職缺的原因——我能帶著這套經驗快速上手，前 90 天先幫團隊穩住最急迫的產出。`;
    }

    return {
      total,
      scores: { structure, persuasion, relevance, delivery },
      innerOS,
      redFlags: redFlags.slice(0, 3),
      rewrite,
      oneLineVerdict: total >= 80 ? '表現穩健，已有進複試水準！' : total >= 65 ? '觀念正確，補上數字戰績就能大加分' : '踩到常見面試地雷，建議直接背下 90 分改寫稿！',
      live: false
    };
  }

  async function evaluateAnswer(params) {
    const { scenarioId, persona, questionObj, answer, role, jd, resume } = params;
    const sc = SCENARIOS[scenarioId] || SCENARIOS.job104;

    if (isLiveConfigured()) {
      const tone = persona === 'strict'
        ? '你是犀利、直白但專業的台灣嚴格主管／口試委員，innerOS 要寫出面試官聽完內心最真實的 OS（微毒舌但超中肯）。'
        : '你是親切、專業且一針見血的台灣資深人資／考官。';
      const rewriteLang = sc.lang === 'en-US'
        ? '"rewrite" 必須用道地自然的高分商務英文撰寫（約 70–110 字），其餘評語與 innerOS 用台灣繁體中文。'
        : '所有欄位皆須使用道地「台灣繁體中文」，禁止中國用語。';

      const prompt = `${tone}
場景：${sc.name}｜職位／項目：${role || sc.shortName}
職缺或審查重點：${jd || '未提供'}
候選人背景：${resume || '未提供'}
本題題目：${questionObj.q}
候選人回答：${answer}

${rewriteLang}
請嚴格依據候選人實際回答內容打分（不要亂灌水），回傳純 JSON：
{
  "total": 0到100整數,
  "scores": { "structure": 0到100, "persuasion": 0到100, "relevance": 0到100, "delivery": 0到100 },
  "innerOS": "面試官聽完這段回答心裡最真實的 OS（40～75字，有畫面感）",
  "redFlags": ["抓出的第1個踩雷點或空泛處", "第2個可優化處"],
  "rewrite": "直接幫候選人改寫成 90 分、自然好背的逐字稿",
  "oneLineVerdict": "一句 20 字內的毒舌／精準總評"
}`;
      const json = await callGeminiJSON(prompt);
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
        rewrite: json.rewrite || '',
        oneLineVerdict: json.oneLineVerdict || '持續練習就能穩穩拿下錄取！',
        live: true
      };
    }

    await new Promise(r => setTimeout(r, 420));
    return evaluateOffline(params);
  }

  /* ======================== 3. 生成 4:5「面試防雷戰報卡 PNG」（適合發 Threads / Dcard） ======================== */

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
      if (ch === '\n') {
        lines.push(cur);
        cur = '';
        continue;
      }
      if (ctx.measureText(cur + ch).width > maxW && cur) {
        lines.push(cur);
        cur = ch;
      } else {
        cur += ch;
      }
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

    // Deep slate editorial background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0F172A');
    bg.addColorStop(1, '#1E293B');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle accent glow
    const glow = ctx.createRadialGradient(880, 180, 20, 880, 180, 420);
    glow.addColorStop(0, 'rgba(16, 185, 129, 0.28)');
    glow.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    const font = '"PingFang TC", "Noto Sans TC", "Microsoft JhengHei", system-ui, sans-serif';

    // Top badge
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

    // Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `900 54px ${font}`;
    ctx.fillText(role || scenarioName, 72, 195);

    ctx.fillStyle = '#94A3B8';
    ctx.font = `700 28px ${font}`;
    ctx.fillText(`模擬場景：${scenarioName}（3 題語音實戰）`, 72, 250);

    // Big Score Card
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

    // 4 Metrics Bars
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

    // Interviewer OS quote box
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

    // Footer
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

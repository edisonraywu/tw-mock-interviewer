/**
 * 面試防雷考官｜66 題台灣原創高頻題庫模組 (question-bank.js)
 * ============================================================
 * - 4 大場景 × 11 個獨立子考科 × 每科 6 題 ＝ 共 66 題（100% 原創無版權爭議）
 * - 每題獨立配置：語言 (zh-TW / en-US)、難度、考察重點、破題提示、踩雷範例、
 *   專屬關鍵字檢測、30 秒自然口語版、進階高薪／高分版、以及 80% 會被緊咬的壓力追問！
 * - 日後擴充到 200+ 題只需編輯此檔，無需更動主程式。
 */

(function (global) {
  'use strict';

  function q(id, tag, focus, lang, question, tip, sampleBad, mustHaveRe, mustHaveHint, shortRw, proRw, followUp) {
    return {
      qKey: id,
      tag,
      focus,
      lang,
      q: question,
      tip,
      sampleBad,
      mustHaveRe,
      mustHaveHint,
      shortRw,
      proRw,
      followUp
    };
  }

  const BANK = {
    job104: {
      id: 'job104',
      icon: '💼',
      name: '台灣職場／104 轉職面試',
      shortName: '104 轉職面試',
      badge: '4 大職位・24 題',
      desc: '拆成「通用必考／科技業 PM／軟體工程師／行銷業務」4 套獨立題庫，不混題！',
      jdPlaceholder: '（選填）貼上 104 職缺說明，接免費 AI 後考官會依職缺再出客製追問...',
      resumePlaceholder: '（選填）寫 2 句你的量化戰績，例：2 年電商企劃，讓結帳轉換率提升 18%...',
      tracks: [
        {
          id: 'job_general',
          label: '🔥 通用轉職必考 (6題)',
          role: '台灣職場轉職候選人',
          jd: '評估核心即戰力、離職動機真實性、跨部門協作與談薪談判能力。',
          resume: '具備 2–3 年相關專案執行經驗，擅長流程優化與跨團隊溝通。',
          questions: [
            q(
              'jg1', '🔥 必考', '自我介紹與差異化', 'zh-TW',
              '請用 1 分鐘自我介紹，直接告訴我：年資差不多的求職者很多，為什麼我們要錄取你？',
              '套用「定位 → 1 個量化代表作 → 與本職缺的連結」，不要從大學念起！',
              '嗯...我叫小明，個性好相處也很願意多學習新東西，看到貴公司很有發展性，希望能給我一個機會進去學習！',
              /\d+\s*(%|％|倍|萬|千|小時|天|週|個月|年|人|筆|件)/,
              '補上 1 個具體量化數字戰績（例：省下每週 5 小時、讓轉換率提升 18%）',
              '您好，我最擅長把模糊需求快速落地成可量化的產出。像我在前一份工作透過流程重整讓團隊效率提升 20%，這正好對口貴職缺最看重的執行力。我已經研究過團隊近期目標，進來能直接上手分擔產出。',
              '您好！針對這個位置我用三個重點說明我的不可替代性：第一，我有扎實的一線實戰經驗，進來無需漫長磨合期；第二，過去曾主導專案讓核心指標成長近兩成，習慣用數據驗證成果；第三，我對貴公司業務模式做過功課，清楚前 90 天能從哪裡切入幫團隊放大產出。',
              '「你說效率提升 20%，這數字怎麼算出來的？如果沒有主管幫忙，你自己獨立負責了哪一段？」'
            ),
            q(
              'jg2', '💀 魔王題', '真實離職原因', 'zh-TW',
              '我看你上一份工作待得還算穩，老實說，真正想離開的原因是什麼？',
              '絕不抱怨前主管或前公司！轉化為「階段性目標已完成＋尋求更大成長空間」。',
              '其實是因為前主管很難溝通、想法很固執，同事又常推事情，我覺得待在那裡很沒意思所以想換環境。',
              /成長|舞台|目標|挑戰|影響力|空間|規模|方向|規劃|節奏/,
              '把抱怨改成「已完成階段性成果，現在追求更大舞台或更聚焦的專業挑戰」',
              '在前東家這段時間收穫很多，也順利把負責的業務跑穩了。不過現階段公司的編制比較固定，我希望能進到節奏更快、能接觸更完整專案的團隊繼續往上打，而貴職缺的發展方向剛好跟我規劃一致。',
              '我非常感謝前一份工作讓我完整歷練從 0 到 1 的執行，目前原本負責的模組已穩定運作並交接明確。接下來 2–3 年，我希望在更具規模與數據導向的團隊放大影響力，深入參與核心專案，這是我主動應徵貴公司最主要的原因。',
              '「聽起來很官方耶——那如果前公司現在加薪 15% 挽留你，你會留下來嗎？」'
            ),
            q(
              'jg3', '🔥 必考', '跨部門衝突化解', 'zh-TW',
              '當其他部門的同事或主管完全不認同你的提案，甚至卡住你的進度時，你怎麼處理？',
              '別說「照對方意思做」或「找大主管告狀」！強調：對齊共同目標 → 拿數據驗證。',
              '如果對方太堅持，我大概就先照對方意思做吧，免得吵架傷和氣；真的不行再請主管去跟他們講。',
              /目標|數據|測試|實驗|對齊|風險|溝通/,
              '補上具體化解三步：「重述對方擔心的風險 → 對齊共同指標 → 做小規模數據測試」',
              '我不會硬碰硬也不會直接妥協，而是先問對方「你最擔心哪個風險？」通常衝突只是立場不同。把雙方共識目標對齊後，我會提議先做一個最小範圍的測試，用實際數據決定版本，大家就會服氣。',
              '遇到跨部門僵局時，我習慣三步驟拆解：第一，先私下 15 分鐘傾聽對方背後背的 KPI 與風險顧慮；第二，把分歧點轉成雙方都認可的驗證指標；第三，提出低成本的兩週試跑方案，用客觀數據取代情緒爭論。過去這套方法幫我化解過多次專案卡關。',
              '「講一個具體案例：如果最後數據出來證明你是錯的、對方是對的，你當時怎麼收尾？」'
            ),
            q(
              'jg4', '💀 魔王題', '談期望薪資', 'zh-TW',
              '如果我們決定錄取你，你的期望薪資範圍是多少？為什麼值這個數字？',
              '千萬別說「依公司規定」！先給合理區間，再用你能幫公司省下的成本或產值背書。',
              '薪水的話我沒有特別想法，依公司規定都可以，只要有學習機會就好。',
              /\d+\s*(k|K|萬|千|%|％)|區間|年薪|市場/,
              '給出明確區間（例：月薪 55K–62K 或現薪 +12%～15%）並附上 1 句產值理由',
              '參考目前市場行情以及我過往的實務產出，我的期望月薪落在現薪成長約 12%～15% 的區間；當然我也會綜合評估貴公司的年終與獎金結構，整體總年薪合適都可以彈性討論。',
              '我綜合評估了市場行情與我進來即可上手的即戰力——過去我曾透過專案優化替團隊省下大量時間成本，能大幅縮短新人的磨合期。因此期望薪資區間落在市場中上水準（以總年薪換算成長約 15%），若職責範圍涵蓋更大目標，也很歡迎一起討論合適的敘薪結構。',
              '「如果我們核薪只能開到你期望下限再少 5,000 元，你還會考慮報到嗎？」'
            ),
            q(
              'jg5', '⭐ 熱門', '前 90 天落地計畫', 'zh-TW',
              '如果下個月報到，前 90 天你會怎麼安排，最快讓團隊感受到你的價值？',
              '拆成「前 30 天盤點 → 60 天交付小勝 → 90 天建立制度並放大指標」。',
              '前 90 天我會先熟悉環境、多看多學，看看主管交辦什麼我就盡力準時完成。',
              /30|60|盤點|第一個月|小勝|優化|Quick Win|訪談/,
              '明確切分 30/60/90 天行動節奏，展現主動發現問題而非等指令的成熟度',
              '前 30 天我會先快速訪談合作同事、盤點現有流程最卡的地方；60 天內挑一個影響明顯的痛點交出第一個有感優化；90 天時把有效做法文件化並拉出數據報表，讓主管看到實質進度。',
              '我會採 30-60-90 天節奏推進：前 30 天「全面盤點」，搞懂上下游交接與核心數據指標，交出一份痛點診斷清單；第 60 天「搶下 Quick Win」，優先解決投入小、回報高的瓶頸建立團隊信任；第 90 天「系統複製」，建立可追蹤的指標機制，確保成效可長期放大。',
              '「如果你第 30 天發現原本前任留下的流程一團亂、而且大家都不想改，你怎麼推動？」'
            ),
            q(
              'jg6', '⭐ 熱門', '最大失敗與復盤', 'zh-TW',
              '分享一個你過去在工作中搞砸最慘、或沒達標的失敗經驗，你當時怎麼善後？',
              '別講假失敗（「我太認真」），選真實失誤但重點放 70% 在「止血＋建立防呆機制」！',
              '我覺得我工作滿謹慎的，好像沒有什麼大失敗，頂多就是有一次進度稍微晚了一天，後來熬夜趕完就沒事了。',
              /原因|檢討|防呆|機制|修正|流程|提前|檢核表|確認清單|復盤/,
              '講清「具體出包 → 立刻止血不隱瞞 → 建立什麼防呆機制讓後來再也沒發生」',
              '我之前曾因沒跟上下游再次確認規格，導致上線前一天發現資料格式不合。當時我第一時間主動通報主管不隱瞞，連夜提出替代方案準時止血；事後我直接做了一份上線前檢核表，之後經手的十幾個專案再也沒踩過同個坑。',
              '確實有過一次讓我印象深刻的失誤：前期我太依賴口頭確認，造成專案中期需求認知落差、差點延誤時程。我當下立刻盤點影響範圍，帶著兩個止血方案向主管與合作方透明同步，將延誤壓到最低；復盤後我建立了「關鍵節點書面確認清單」，讓團隊後續返工率直接下降一半。',
              '「當時主管聽到你出包時很生氣吧？你第一句話是怎麼跟主管開口的？」'
            )
          ]
        },
        {
          id: 'job_pm',
          label: '🚀 科技業 PM (6題)',
          role: '科技業產品經理 PM',
          jd: '產品路線圖、需求優先級排程、數據漏斗診斷、跨工程與設計團隊落地。',
          resume: '2 年電商／SaaS 專案經驗，主導改版讓結帳轉換率提升 18%。',
          questions: [
            q(
              'pm1', '🔥 必考', '需求排程優先級', 'zh-TW',
              '老闆、業務部跟大客戶同時丟出三個「都很急」的新功能需求，但工程師人力只夠做一個，你怎麼排優先順序？',
              '用 RICE / Impact-Effort 框架＋拉回「本季北極星指標」，不要誰大聲就先做誰！',
              '我會先看老闆急不急，老闆要的應該最重要，其他兩個就請業務先安撫客戶等下一季再做。',
              /指標|RICE|影響|成本|數據|目標|ROI|營收/,
              '說明評估標準（影響人數 × 商業價值 ÷ 開發成本），並提供未排入者的替代解法',
              '我不會看誰聲音大就先做，而是把三個需求放進同一張評估表：比對「對本季核心指標的影響、影響用戶數、以及工程成本」。選完第一順位後，我會把評估依據透明分享給另外兩方，同時提供暫時性的手動替代方案，讓大家都知道為什麼這樣排。',
              '我會用「北極星指標＋RICE 矩陣」收斂：第一，先把三個需求對齊到本季最重要的商業目標（例如留存或營收）；第二，請工程團隊粗估開發天數，算出投入產出比最高的項目優先排進 Sprint；第三，對另外兩個暫緩需求，主動找出 20% 工時就能先解燃眉之急的 workaround，並給出明確的下次檢視日期。',
              '「如果老闆聽完你的 RICE 分析，還是堅持要插隊做一個你認為沒價值的個人點子，你怎麼辦？」'
            ),
            q(
              'pm2', '💀 魔王題', '核心指標突跌診斷', 'zh-TW',
              '假設明天早上你打開後台，發現產品的付費轉換率突然暴跌 30%，你進辦公室第一小時會做哪幾件事？',
              '依「資料埋點異常 → 外部環境／版本發布 → 漏斗分層定位」由快到慢排查！',
              '我會趕快問行銷是不是廣告停了，然後開會討論是不是要辦個促銷打折把業績拉回來。',
              /埋點|漏斗|版本|上線|分層|iOS|Android|金流|報錯/,
              '先排錯再做決策：查埋點是否壞掉 → 查昨晚有無發版／金流掛點 → 拆漏斗看哪一步驟斷崖',
              '第一時間絕不急著下促銷，而是按順序排查：先確認是不是數據埋點壞掉（假警報）；接著檢查昨晚有沒有發新版或金流 API 報錯；如果系統正常，就拆漏斗看是流量來源變了，還是卡在結帳哪一頁，並依裝置（iOS／Android）分層鎖定主因。',
              '第一小時我會照「先排除假異常、再切漏斗定位」執行：前 15 分鐘核對 GA／資料庫原始訂單與埋點，排除統計異常；接著查昨夜部署紀錄、伺服器錯誤率與金流回調狀態；確認技術正常後，把轉換漏斗按管道、新舊客、裝置拆開，找出斷崖驟降的那一環，再決定是緊急回滾版本還是發修復補丁。',
              '「如果排查完技術跟埋點都完全正常，結果是最大競品昨晚推了免費殺價版，你怎麼向老闆提案？」'
            ),
            q(
              'pm3', '🔥 必考', '說服工程師落地', 'zh-TW',
              '工程師嫌你寫的 PRD 需求一直改、覺得這功能沒價值不想做，甚至在會議上直接嗆你，你怎麼應對？',
              '把工程師當夥伴不是外包！帶他看「真實用戶痛點與商業目標」，不要只丟功能清單。',
              '我會跟工程師說這也是上頭決定要做的，請他配合一下，如果還不配合就只好找他主管協調。',
              /痛點|用戶|Why|目標|MVP|縮小|共創/,
              '強調「先講清楚 Why（用戶痛點與商業數據）→ 邀請工程師一起討論最小可行做法（MVP）」',
              '當場不回嗆，先承認如果前期需求沒說清楚是我的疏忽。會後我會帶著真實客訴截圖與數據找他聊，先對齊「為什麼要解這題」，再請他從技術角度建議有沒有更省工的 MVP 切法，讓工程師有參與感而非單純接單。',
              '工程師反彈通常有兩個根源：一是不知道這功能為什麼值得花時間，二是範圍太大技術債重。我會先把「解決什麼痛點、預期拉升多少轉換」用 1 頁數據講透，接著請工程師一起盤點哪 20% 核心改動能拿到 80% 效果，先做最小版本驗證；同時我也會自我檢討需求凍結節奏，減少開發中途改規格。',
              '「那如果這功能真的很急、完全沒時間做 MVP 討論，但工程師還是評估要多花兩週，你怎麼取捨？」'
            ),
            q(
              'pm4', '⭐ 熱門', '最自豪的產品改版', 'zh-TW',
              '介紹一個你主導過最滿意的產品功能或專案改版：當初怎麼發現問題、最後數據怎麼變？',
              '講清楚「舊問題數據 → 你做了什麼取捨 → 上線後指標變化 → 如果重做會改哪裡」。',
              '我之前幫公司改版過商品頁，把版面設計得比較漂亮、按鈕放大，改完之後大家覺得看起來順眼很多，業績也有慢慢變好。',
              /\d+\s*(%|％|倍|秒|萬|人)/,
              '必須補進具體前後對比數字（例：跳出率從 65% 降到 48%、結帳轉換率 +18%）',
              '先前發現用戶在結帳頁流失高達四成，訪談 8 位買家後發現是必填欄位太多又看不到運費。我砍掉 4 個非必要欄位並前置運費試算，兩週上線後結帳完成率提升 18%，客服問運費的私訊也少了一半。',
              '以我主導的結帳優化為例：透過漏斗數據發現「加入購物車到付款」流失率最高，進一步看錄影與訪談 10 位用戶，定位出核心阻力是註冊牆與運費不透明。我主張改為免註冊快速結帳並即時顯示免運差額；上線後轉換率提升 18%、平均結帳時間縮短 40 秒。事後復盤，如果重做我會先做 A/B Test 更嚴謹切分自然波動。',
              '「轉換率提升 18% 聽起來很漂亮，那你怎麼確定這不是剛好撞到月底發薪日或行銷投廣的效果？」'
            ),
            q(
              'pm5', '⭐ 熱門', '怎麼跟 AI 協作做產品', 'zh-TW',
              '現在 AI 工具這麼多，你平常身為 PM 都怎麼把 AI 放進你的日常工作流？有實際幫團隊省下時間嗎？',
              '別只講「用 ChatGPT 寫寫文案」！舉一個「訪談整理／快速原型／PRD 檢查」的真實案例。',
              '我平常會用 ChatGPT 幫我潤飾信件跟翻譯英文資料，偶爾問它一些行銷點子，覺得滿方便的。',
              /原型|訪談|PRD|數據|自動化|省下|小時|工時/,
              '舉出具體提效場景＋省下幾小時（例：用 AI 10 分鐘生互動原型提前跟老闆對齊，省下 3 天返工）',
              '我最常用 AI 做兩件事：第一是把 1 小時用戶訪談逐字稿丟進去快速歸納前三大痛點；第二是在寫 PRD 前先用 AI 刻一個可點擊的互動原型，直接拿去跟老闆和設計對齊，避免文字理解落差，平均每個專案少走 2～3 天返工。',
              '我把 AI 放進三個高耗時環節：探索期用來彙整上百則客訴與 App Store 負評做主題聚類；規劃期直接用 AI 生成高保真互動原型，讓跨部門在寫第一行正式碼前就看見流程死角；驗收期請 AI 針對 PRD 反向生成邊界測資（Edge Cases）。這套做法讓我每週省下約 6 小時文書時間，能專注在關鍵商業判斷。',
              '「用 AI 快速出原型很棒，但你遇過 AI 產出看來合理卻漏掉關鍵系統邊界條件的坑嗎？」'
            ),
            q(
              'pm6', '💀 魔王題', '砍功能與說不', 'zh-TW',
              '說一次你決定「砍掉某個大家花了很多心血的功能」或「拒絕重要利害關係人需求」的經驗。',
              '展現產品判斷力與勇氣：用長期留存／維護成本證明「不做」比「硬做」更賺！',
              '其實我很少拒絕大家的需求，因為覺得同事都很辛苦，通常都會盡量排進開發名單裡大家一起想辦法做。',
              /維護|數據|使用率|留存|成本|聚焦|下線|說不|工時/,
              '舉出具體判斷依據（例：使用率不到 2% 卻吃掉 20% 維運時間，用數據說服下線）',
              '先前有一個舊報表功能，維護成本很高但後台看只有不到 3% 的客戶用過。我整理出維運工時與使用率對比，先跟那 3% 客戶確認可以用 CSV 匯出替代後，成功說服主管把該功能下線，把工程人力釋放給更有價值的新模組。',
              'PM 的核心價值之一就是幫團隊對低價值需求說不。過去業務團隊極力要求為單一客戶做高度客製的審批流，但我盤點後發現該功能會讓後續每次版本更新多花 30% 測試工時，且無法複用給其他客戶。我拿這份成本試算與業務溝通，改用現有 Webhook 串接外部表單在兩天內滿足該客戶，既保住訂單又守住產品架構乾淨度。',
              '「如果那個單一客製客戶佔了公司整年營收的 25%，你還會堅持拒絕嗎？」'
            )
          ]
        },
        {
          id: 'job_eng',
          label: '💻 軟體工程師 (6題)',
          role: '軟體／前後端工程師',
          jd: '系統效能優化、除錯能力、技術債權衡、Code Review 與跨職能協作。',
          resume: '3 年 Web 開發經驗，曾將核心頁面載入從 6 秒壓到 1.2 秒。',
          questions: [
            q(
              'en1', '🔥 必考', '最棘手的線上除錯', 'zh-TW',
              '講一個你遇過最難查的線上 Bug（Production Incident）：當時怎麼定位根因、多久止血、後來怎麼防再發？',
              '照「影響範圍 → 止血優先 → Log／監控縮小範圍 → 根因修復＋自動化測試」講！',
              '有一次網站突然變很慢，我重開伺服器就先恢復了，後來檢查程式碼發現有個迴圈寫得不好，改完就沒事了。',
              /Log|監控|回滾|止血|根因|測試|指標|告警/,
              '補上「怎麼觀察指標縮小範圍、先止血還是先修、事後加了什麼測試或告警」',
              '先前某次上線後高峰期出現記憶體緩慢飆升導致服務重啟。我先回滾版本 5 分鐘止血，接著比對 Heap Snapshot 抓到一個未清除的事件監聽器造成 Memory Leak；修完後補上自動化壓測與記憶體告警線，後續穩定運行半年零重啟。',
              '最棘手的一次是大促活動尖峰時結帳偶發超時。我先看 APM 追蹤排除前端問題，鎖定在資料庫特定查詢出現 Lock Contention；第一步先加索引並對非即時統計改非同步佇列止血，把 P95 延遲從 8 秒拉回 300 毫秒。事後復盤補上了慢查詢自動告警與上線前壓測門檻，避免同類問題重演。',
              '「如果當下完全沒有 APM 或完整 Log，而且無法直接回滾版本，你的第一步排查會看什麼？」'
            ),
            q(
              'en2', '🔥 必考', '效能優化量化實戰', 'zh-TW',
              '你履歷上寫過效能優化，具體是用什麼工具量測瓶頸？最後把時間或成本降了多少？',
              '點出具體量測工具（Lighthouse / DevTools / EXPLAIN）與前後數字，不要憑感覺說變快！',
              '我把一些圖片壓縮然後把 API 寫乾淨一點，打開網頁體感順暢很多，同事也都說有變快。',
              /\d+\s*(秒|ms|%|％|倍)|Lighthouse|Profiler|EXPLAIN|快取|Cache|索引/,
              '說出「用什麼工具定位瓶頸 → 做了哪 2 個關鍵改動 → 指標從多少降到多少」',
              '我們後台報表原本要等 6 秒。我先用 Chrome DevTools 跟 SQL EXPLAIN 量測，發現 70% 時間卡在 N+1 查詢與未分頁的一次性載入。改成批次 Join 查詢加上前端虛擬滾動後，載入時間直接降到 1.2 秒，伺服器 CPU 也降了四成。',
              '我習慣先量化再動手：當時透過 Lighthouse 與資料庫 Slow Query Log 發現兩大瓶頸——前端 Bundle 過大與後端重複查詢相同權限表。我分兩階段優化：前端做路由 Lazy Loading 與圖片 WebP 化，後端導入 Redis 短效快取並補齊複合索引，讓 LCP 從 5.4 秒降到 1.3 秒、API 平均回應壓進 120ms 內。',
              '「加了 Redis 快取之後，你是怎麼處理快取過期與資料不一致（Cache Invalidation）的？」'
            ),
            q(
              'en3', '💀 魔王題', '技術債與趕時程權衡', 'zh-TW',
              'PM 說明天活動就要上線，根本沒時間寫乾淨架構跟完整測試，你要硬著頭皮寫髒碼還是堅持延期？',
              '展現資深工程師的商業思維：區分「可逆的局部妥協」vs「不可逆的資料／資安紅線」！',
              '我會堅持品質不能妥協，沒寫完測試絕對不能上線；不然就是硬加班把所有程式碼隨便寫完先上再說。',
              /底線|資安|交易|隔離|還債|重構|風險|範圍/,
              '說明怎麼劃分紅線（金流資安絕不妥協）＋把髒碼隔離成可替換模組＋排進下個 Sprint 還債',
              '我會先區分風險等級：涉及金流、資安與核心資料結構的部分絕不妥協；但如果是短期活動頁 UI，我可以先做最小可用版本準時上線，並把暫時寫法隔離成獨立檔案、同步開好重構 Ticket 約定活動結束後一週清理。',
              '我把這看成商業與風險的取捨而非二分法：第一，先盤點「不能壞的底線」（交易一致性與權限安全），這塊必保測試覆蓋；第二，與 PM 協商先砍非關鍵動效把工時留給核心穩定度；第三，若有短期權宜寫法，必加 Feature Flag 隔離並在下個迭代明列還債工時，避免技術債無限擴散。',
              '「但如果下個 Sprint 老闆又塞了新的緊急活動，你的技術債重構 Ticket 永遠被往後推怎麼辦？」'
            ),
            q(
              'en4', '⭐ 熱門', 'Code Review 意見不合', 'zh-TW',
              'Code Review 時你認為同事的寫法可讀性差、容易出 Bug，但他堅持「能跑就好」不想改，你怎麼處理？',
              '對事不對人、區分「個人風格偏好」vs「實質風險」，最好用團隊 Lint 規則收斂！',
              '如果他很堅持我通常就按 Approve 算了，免得同事之間氣氛不好，反正出事他自己負責。',
              /風險|邊界|規則|Lint|標準|測試|情境/,
              '區分「必改風險（空值／效能／安全）」與「可討論建議」，用具體出錯情境說服而非主觀好惡',
              '我會先把意見分成「必改（會造成 Bug 或資安問題）」跟「建議（命名或風格）」。對風格我願意讓步；對實質風險我會直接寫出一個會讓程式崩潰的具體輸入案例給他看，而不是只說「我覺得這樣寫不好」。',
              '我會把 Review 聚焦在「可維護性與出錯成本」而非個人品味：首先肯定這支 PR 解掉的問題，接著針對關鍵風險附上具體邊界測試案例說明為何會踩雷；若屬程式碼風格爭議，我會提議團隊統一放進 ESLint／Prettier 自動格式化，把人際摩擦交給工具處理。',
              '「反過來，如果資深同事在 Review 時要求你改一種你覺得反而更難維護的寫法，你會直接照改嗎？」'
            ),
            q(
              'en5', '⭐ 熱門', 'AI 寫程式的真實用法與把關', 'zh-TW',
              '現在大家都用 AI 輔助寫程式，你怎麼避免 AI 寫出隱藏資安漏洞或讓你看不懂的程式碼？',
              '強調「人掌握架構與驗證，AI 負責樣板與初稿」，絕不盲目貼上不理解的碼！',
              '我覺得 AI 寫得都蠻準的，跑起來沒報錯通常就可以直接 commit，真的省很多時間。',
              /審查|測試|邊界|資安|架構|驗證|讀懂/,
              '點出具體把關 SOP（逐行 Review、補單元測試、檢查權限與注入漏洞、不丟敏感金鑰）',
              '我把 AI 當成很快的初級工程師：架構拆解與資料模型一定自己定，AI 產出的程式碼我只接受「我每一行都看得懂」的部分，並且一定會補寫單元測試與檢查權限驗證，絕不只看沒報錯就直接合併。',
              '我的原則是「AI 加速產出、工程師負全責」：第一，給 AI 明確的規格與既有慣例，縮小它亂發明的空間；第二，產出後逐行審查例外處理、SQL／XSS 資安邊界與效能複雜度；第三，要求 AI 同步產出邊界測試案例並實際跑過 CI，確保加速的同時不把技術債與漏洞帶進主幹。',
              '「說一次你抓到 AI 寫出看似正常、但實際上會釀大禍的程式碼經驗？」'
            ),
            q(
              'en6', '⭐ 熱門', '技術選型與學習新技術', 'zh-TW',
              '如果需要從零開一個新服務，你會怎麼挑選技術棧？會選最新最紅的框架，還是團隊最熟的？',
              '工程成熟度體現在「依業務生命週期與團隊維護成本做取捨」，不是追流行！',
              '我會選現在網路上最紅的新框架，因為效能最好而且自己也可以趁這個機會學新技術。',
              /團隊|維護|生態|招募|成熟|風險|業務/,
              '考量「團隊熟悉度、社群生態成熟度、後續招募與長期維護成本」而非個人練手',
              '核心系統我會優先選團隊熟悉且生態穩定的成熟技術，降低上線風險與後續交接成本；只有在明確痛點真的靠舊工具解不掉、且做過小規模 PoC 驗證後，才會局部導入新技術。',
              '技術選型我會看四個維度：業務時程緊迫度、團隊現有技能分布、開源社群與長期維護生態、以及未來招募難易度。主幹系統採「無聊但可靠」的成熟棧確保交付；新技術則限定在低風險邊緣模組做小規模 PoC，確認有明確效益才逐步推廣。',
              '「那如果團隊現有技術棧已經老舊到連新人都招不進來，你怎麼規劃漸進式遷移而不停機？」'
            )
          ]
        },
        {
          id: 'job_mkt',
          label: '📣 行銷／業務 (6題)',
          role: '數位行銷／業務開發',
          jd: '社群爆文與轉換漏斗、廣告 ROAS 優化、客戶異議處理與業績達標策略。',
          resume: '1.5 年品牌行銷經驗，曾靠單支短影音帶來 12 萬自然觸及與 80 筆私訊詢問。',
          questions: [
            q(
              'mk1', '🔥 必考', '曝光高但沒轉換怎麼救', 'zh-TW',
              '你拍了一支短影音衝到 10 萬觀看，結果私訊跟成交卻掛零，你會怎麼診斷跟調整？',
              '拆開「受眾跑偏 vs 鉤子無關商品 vs CTA 與承接頁斷裂」，別只說繼續多拍！',
              '可能是演算法這次推錯人了，下次我會多拍幾支不同主題、再多放一點商品優惠看會不會賣比較好。',
              /受眾|鉤子|CTA|落地頁|痛點|留言|私訊|轉換/,
              '拆解漏斗三段：前 3 秒是否吸到錯的泛流量 → 內容有無帶到痛點 → 結尾有無明確單一行動指令',
              '10 萬觀看 0 成交通常是「娛樂流量跑偏」或「少了明確導流鉤子」。我會先看留言區受眾是不是目標買家；如果是對的人，就檢查結尾有沒有清楚的下一步（例如留言關鍵字領試用），以及點進主頁後的銷售頁是不是太複雜讓人跳出。',
              '我會把短影音轉換拆成四層診斷：第一看互動輪廓，判斷是否前 3 秒靠娛樂梗吸到非目標受眾；第二看完播率與商品切入點，確認痛點與產品有無強連結；第三看 CTA 是否單一明確（如「留言 +1 領清單」）；第四查承接頁載入速度與價格信任證據。下一支立刻鎖定痛點切角重測，追求精準詢問而非虛榮瀏覽數。',
              '「如果老闆只盯著觀看數要求你繼續拍搞笑迷因，但又怪你業績沒達標，你怎麼用數據說服老闆？」'
            ),
            q(
              'mk2', '💀 魔王題', '廣告 ROAS 下跌排查', 'zh-TW',
              '投了 3 萬塊廣告預算，這週 ROAS 從 4 掉到 1.5，老闆要你今天給解法，你怎麼查？',
              '依「素材疲乏（CTR/頻率）→ 競價成本（CPM）→ 網站轉換率（CVR）」逐層抓兇手！',
              '可能最近大環境景氣不好大家比較省，我會先把廣告關掉或降預算，等節日再重新開。',
              /CTR|CPM|CVR|素材|頻率|受眾|着陸頁|結帳/,
              '用具體指標抓問題：頻率過高＋CTR 掉＝換素材；CTR 正常但 CVR 掉＝修商品頁或價格方案',
              '我會立刻拆開三個指標看問題出在哪一段：如果頻率變高、點擊率 CTR 掉了，代表素材看膩要馬上換 3 組新鉤子；如果點擊正常但進站不買（CVR 掉），就檢查商品頁是不是缺貨、載入變慢或競品正在促銷。',
              '絕不盲目全關廣告，我會用漏斗公式（ROAS 受 CPM、CTR、CVR、客單價影響）定位：先查廣告頻率是否破 3 且 CTR 下滑（典型素材疲乏，24 小時內上新痛點開頭）；次查 CPM 是否因檔期競價暴漲（調整受眾與版位）；再查進站後加購率與結帳率，排除頁面 Bug 或優惠誘因不足，當天先關掉燒錢的低效組、把預算集中回穩。',
              '「如果要你用 0 預算在一週內幫新品拿到前 20 筆真實訂單，你會怎麼設計冷啟動？」'
            ),
            q(
              'mk3', '🔥 必考', '客戶嫌太貴的異議處理', 'zh-TW',
              '客人直接說「你們家比別家貴 30%，算便宜一點我就買」，你怎麼回才不降價又成交？',
              '千萬別直接道歉降價！先肯定他比價很精明 → 把焦點從「單價」拉到「省下的成本與風險保障」。',
              '我會先跟客人說不好意思我們成本比較高，不然我幫你問問主管看能不能特別折個 9 折給你。',
              /價值|售後|保固|風險|總成本|差異|贈品/,
              '跳出價格戰：凸顯「品質／售後／省時間」的總成本優勢，或用加贈低成本高價值配件取代砍價',
              '我不會一被殺價就退讓，而是先認同對方比價很仔細，接著反問「您最在意的是耐用度還是售後服務？」再點出我們貴的 30% 是差在現貨速度與完整保固，幫他算一次買到雷貨重買反而更貴的帳，通常就能守住價格成交。',
              '面對價格異議我會用「認同 → 探需求 → 算總成本 → 給價值不降價」四步：先肯定客戶精明，接著點出表面差價背後隱含的良率、交期與售後風險成本；若客戶真的需要下單理由，我寧可用「加贈高感知配件或優先服務」來成交，絕不輕易破壞定價體系。',
              '「如果客人回你『我不管保固，我就是預算不夠、你折價我才刷』，這單你放掉還是接？」'
            ),
            q(
              'mk4', '⭐ 熱門', '零預算冷啟動策略', 'zh-TW',
              '給你一個完全沒有粉絲、沒有廣告費的新品牌，你要怎麼在 14 天內拿到第一批真實客戶？',
              '聚焦「精準魚塘（社團／Threads）＋真實前後對比畫面＋前 5 位免費／早鳥換口碑截圖」。',
              '我會先每天發品牌介紹文、辦抽獎送小禮物叫大家按讚追蹤分享，把粉絲數先衝起來再來賣東西。',
              /社團|對比|試用|見證|痛點|私訊|名單/,
              '跳過無效抽獎泛粉！直接進目標客群聚集地，用實測對比＋限量試用換真實好評轉單',
              '0 預算絕對不辦無效抽獎吸殭屍粉。前 3 天我會直接去精準社團與 Threads 找痛點用戶，先找 5 位免費試用換真實回饋截圖；第 4 天開始用「10 秒解決痛點前後對比」發單則實測文，用早鳥限量價收第一批鐵粉訂單。',
              '14 天零預算冷啟動我分三波：Day 1–3「魚塘破冰」——直接進 FB 垂直社團與相關貼文留言區提供免費解法，招募 5–10 位種子試用者拿真實好評；Day 4–8「視覺證據爆發」——把前後對比拍成 10 秒短片發 Threads 與 Reels，用低門檻早鳥價促單；Day 9–14「名單裂變」——請首批滿意買家分享截圖換贈品，滾出第二波自然成交。',
              '「如果前 3 篇實測貼文發出去都完全沒人留言，你第 4 天會改哪三件事？」'
            ),
            q(
              'mk5', '⭐ 熱門', '從陌生到成交的案例', 'zh-TW',
              '分享一個你最拿手的代表作：怎麼把一個原本沒興趣或冷冰冰的潛在客戶，一步步做到買單？',
              '強調「傾聽挖出真正痛點 → 客製一個小體驗（Demo）建立信任 → 順理成章締約」。',
              '我就一直很勤勞傳優惠訊息給他、三節問候，後來剛好有特價他就跟我買了。',
              /痛點|需求|傾聽|體驗|示範|信任|小樣本|價值|省下/,
              '不要靠煩人推銷！講清楚你發現他哪個沒說出口的痛點、用什麼小證明讓他主動點頭',
              '有個客戶一開始直接說沒預算。我沒有硬推方案，而是花 10 分鐘問他目前最花時間的流程，隔天免費做了一個小樣本傳給他看，他發現真的能每天省下兩小時後，反而主動問我完整方案怎麼報價。',
              '我做過最有效的一單是「先給價值再報價」：對方原本已讀不回，於是我研究他公開粉專的痛點，花 15 分鐘做了一個專屬 30 秒改善示範傳過去，不推銷只問「這方向對你有幫助嗎？」對方當天就約通話，最後不但成交還介紹了兩位同行朋友。',
              '「如果對方拿了你的免費小樣本就已讀不回甚至拿去抄，你怎麼避免做白工？」'
            ),
            q(
              'mk6', '⭐ 熱門', '面對業績未達標的抗壓', 'zh-TW',
              '如果到月底還差 30% 業績目標，你這最後一週會怎麼排優先順序衝刺？',
              '優先打「溫熱名單（舊客回購＋問過未結單）」勝過盲目開發冷名單！',
              '我會每天多加班兩小時多打陌生電話、多發幾篇限動，盡力衝看看能拉多少算多少。',
              /舊客|回購|名單|漏斗|成交率|客單|組合/,
              '講出精準槓桿：先撈「問過未結單」＋「高信任舊客加購／轉介紹」，算清楚還差幾張單！',
              '最後一週絕不把時間全花在冷開發，我會先算清楚「還差幾筆單」，馬上盤點三張牌：第一，回訪這兩個月詢問過但還沒下單的溫名單；第二，推舊客限時加購組合拉高客單；第三，請最滿意的老客戶幫忙轉介紹。',
              '月底衝刺關鍵在「縮短成交週期」：首先把缺口拆成明確件數與客單目標；接著 70% 精力打高轉換池——針對「已報價猶豫客」給出有截止日的加值誘因促決策，並向高信任舊客推升單／續約；剩下 30% 才補新名單，同時每日晚上覆盤進度即時調配策略。',
              '「如果衝到最後還是只達標 85%，月底檢討會上你會怎麼向老闆報告？」'
            )
          ]
        }
      ]
    },

    english: {
      id: 'english',
      icon: '🌐',
      name: '外商英文面試／商務口說',
      shortName: '外商英文口說',
      badge: '2 大情境・12 題',
      desc: '全英文考官語音＋英文麥克風辨識！練外商行為面試（STAR）與職場英文臨場表達',
      jdPlaceholder: '(Optional) Paste English JD, e.g., APAC cross-functional teamwork, KPI presentations...',
      resumePlaceholder: '(Optional) Your achievements, e.g., 3 years in e-commerce ops; cut errors by 25%...',
      tracks: [
        {
          id: 'en_behavior',
          label: '🏢 外商面試 STAR (6題)',
          role: 'Global Operations / PM',
          jd: 'Cross-functional APAC collaboration, ownership under ambiguity, clear English communication.',
          resume: '3 years in Taiwan e-commerce operations; reduced fulfillment errors by 25%.',
          questions: [
            q(
              'eb1', '🔥 必考', '60 秒英文 Pitch', 'en-US',
              'Walk me through your background in 60 seconds, and explain why you are a strong fit for this role.',
              '避開 "I want to learn more"！套用 Present strength → 1 metric impact → Why this team.',
              'Hello, my name is Kevin from Taiwan. I want to join your company because it is very famous and I want to learn more English and new skills.',
              /\d+\s*(%|percent|years|hours|k|x)/i,
              'Add 1 measurable number (e.g., cut errors by 25%, saved 5 hours/week) to sound senior',
              'Hi! I specialize in turning messy workflows into reliable systems. Over the past three years in Taipei, I cut recurring operational errors by 25% while collaborating across regional teams. Your APAC expansion directly matches what I love building, and I am ready to contribute from week one.',
              'Thanks for having me. I would summarize my fit in three points: First, I bring three years of hands-on operational ownership in fast-paced teams. Second, my proudest win was redesigning an order workflow that cut error rates by 25% and saved 6 hours weekly. Third, I admire your regional growth strategy and want to bring that exact execution rigor to help hit your upcoming quarterly targets.',
              '"Great overview—which part of that 25% improvement did you personally drive versus your teammates?"'
            ),
            q(
              'eb2', '💀 魔王題', 'STAR 衝突與趕工', 'en-US',
              'Tell me about a time you disagreed with a teammate under a tight deadline. How did you resolve it?',
              '用 STAR：1 句背景 → 強調「你」如何用數據對齊 → 說出最終準時交付成果！',
              'Last year my teammate was very stubborn and stressful, so I just worked overtime every night by myself to finish the project.',
              /align|data|priorit|result|deliver|schedule|compromise|phased/i,
              'Replace solo overtime with clear alignment action + measurable delivery outcome',
              'Before a tight product launch, a teammate pushed to add extra features that risked our deadline. I set up a 15-minute alignment call, listed the top two launch risks, and proposed moving nice-to-have items to phase two. We shipped on schedule with zero critical bugs, and our teamwork actually grew stronger.',
              'Situation: Two weeks before launch, a key stakeholder insisted on expanding scope. Task: Protect our launch date without damaging trust. Action: I drafted a one-page impact brief comparing timeline trade-offs and proposed a phased rollout with clear dates. Result: Both sides signed off within an hour, we hit 100% of our launch KPIs on time, and delivered phase two smoothly ten days later.',
              '"What if that teammate still refused your phased plan—how would you escalate without burning bridges?"'
            ),
            q(
              'eb3', '💀 魔王題', '英文缺點與負面回饋', 'en-US',
              'What is a real professional weakness you are improving, and how do you react to tough feedback?',
              '絕不說 "I have no weakness" 或 "I work too hard"！講 1 個真實小盲點＋你建立的修正系統。',
              'I think I have no big weakness, maybe sometimes I am too perfectionist and work too hard. Negative feedback makes me feel sad first.',
              /system|habit|checklist|rule|review|clarif|action/i,
              'Name a concrete system/habit you built to fix the gap, and show calm curiosity toward feedback',
              'Earlier in my career, I spent too long polishing drafts before sharing them, which slowed team feedback. Now I follow an "80% draft rule" and share outlines within 24 hours. When I get tough feedback, I treat it as free data—clarify the expectation, adjust quickly, and follow up.',
              'A real growth area for me was jumping in to solve bottlenecks myself instead of delegating early. To fix that, I built lightweight SOP checklists and weekly handoff syncs, cutting my ad-hoc fire-fighting time by roughly 30%. For tough feedback, I pause any defensive instinct, ask one clarifying question to confirm the root issue, and turn it into a measurable action item by the next check-in.',
              '"Tell me about a specific time that 80% draft rule backfired with an executive—what did you adjust?"'
            ),
            q(
              'eb4', '🔥 必考', '為什麼想進我們公司', 'en-US',
              'Why do you want to join our company specifically, instead of staying in a local firm or joining a competitor?',
              '點出對該公司產品／市場動態的具體觀察，並連結到你能幫他們解的痛點！',
              'Because your company has a great brand, good benefits, and international culture, so I really want to work here.',
              /product|market|APAC|customer|scale|scaling|impact|mission|growth|bottleneck/i,
              'Mention 1 specific product/market angle of the company + how your skills help them win',
              'Two reasons stand out: First, I genuinely use your product and noticed how fast you are scaling across APAC—that localization challenge excites me. Second, my bilingual background and hands-on workflow experience let me bridge Taipei market insights directly with regional teams.',
              'I am selective about my next step, and your team checks two rare boxes: First, you are solving a real regional scaling bottleneck rather than just maintaining legacy systems. Second, my experience optimizing cross-border operations in Taiwan lets me bring immediate local execution insight while growing in a high-bar global environment.',
              '"If you joined next month, what is one thing about our current product you think we should improve first?"'
            ),
            q(
              'eb5', '⭐ 熱門', '英文談薪資期望', 'en-US',
              'What are your salary expectations for this role?',
              '用市場行情＋價值錨定給區間，保持專業與彈性，別說 "anything is fine"！',
              'I am okay with anything your company offers, salary is not my first priority as long as I can learn.',
              /range|market|package|compensation|flexible|value|\d/i,
              'Anchor to market rate + total compensation range while staying collaborative',
              'Based on market benchmarks in Taipei and the scope of this role, I am targeting a total package roughly 12 to 15 percent above my current compensation. That said, I am happy to stay flexible once we align on the full responsibilities and bonus structure.',
              'I benchmarked similar APAC roles and factored in the immediate operational impact I can bring from day one. My target range sits around the upper-mid market band—roughly a 15% lift in total annual compensation—and I am open to discussing base versus bonus mix as we finalize the scope.',
              '"What if our approved budget band tops out 10% below your target—would equity or sign-on bonus bridge it?"'
            ),
            q(
              'eb6', '⭐ 熱門', '反問英文面試官', 'en-US',
              'We have a few minutes left—what questions do you have for me about the team or role?',
              '絕不說 "No questions"! 問「成功定義（前 90 天怎麼算成功）」或「團隊目前最大瓶頸」。',
              'No, I think you already explained everything very clearly. Maybe just asking when I will get the result?',
              /90 days|success|challenge|priority|bottleneck|metric|team/i,
              'Ask 1 sharp strategic question about first-90-day success metrics or the team’s top bottleneck',
              'Thank you! I have two quick questions: First, looking 90 days ahead, what concrete outcome would make you feel hiring me was a clear home run? Second, what is the biggest operational bottleneck your team is trying to solve this quarter?',
              'Yes, I would love to ask two things: First, if I step into this role next month, what specific metric or project milestone in the first 90 days would define top-tier performance? Second, how does this team typically collaborate with regional stakeholders when priorities shift mid-quarter?',
              '"Good question—and based on what I just shared about our bottleneck, how would you tackle week one?"'
            )
          ]
        },
        {
          id: 'en_business',
          label: '✈️ 商務英語口說 (6題)',
          role: 'Business English Speaking',
          jd: 'Clear workplace communication: status updates, pushing back politely, handling client escalations.',
          resume: 'Taiwan professional communicating daily with global clients and managers in English.',
          questions: [
            q(
              'ec1', '🔥 必考', '英文禮貌拒絕插單', 'en-US',
              'An overseas client emails asking for an urgent custom report by tonight, which is impossible. Record a 45-second spoken reply to push back politely while offering an alternative.',
              '套用「Acknowledge（理解急迫）→ Constraint（誠實說限制）→ Alternative（給具體替代時間與先給摘要）」！',
              'Sorry, tonight is impossible because I am very busy with other work. Please wait until next week.',
              /understand|alternative|tomorrow|summary|snapshot|option|priorit|accurate/i,
              'Never just say "impossible"! Offer a quick partial summary tonight + exact delivery time tomorrow',
              'Hi Alex, I completely understand you need numbers for tonight’s meeting. Because pulling the full dataset takes thorough verification, I cannot deliver the complete report tonight—however, I can send you the top three headline metrics by 6 PM today, and follow up with the full deck by noon tomorrow. Would that work for you?',
              'Thanks for flagging this urgency, Alex. To make sure the figures are 100% accurate for your leadership review, I will need until 11 AM tomorrow for the full breakdown. In the meantime, I can pull a one-page executive snapshot with the core KPIs by 5:30 PM today so you are covered for tonight. Let me know if that plan works.',
              '"What if the client replies: No, my VP needs the full deck tonight no matter what?"'
            ),
            q(
              'ec2', '🔥 必考', '英文 30 秒進度報告', 'en-US',
              'Your global manager asks in standup: "Give me a crisp 30-second update on your project—are we on track?"',
              '先講結論（Green / Yellow / Red）→ 1 件剛完成的事 → 1 個卡點與你要的支援！',
              'Um, everything is going okay, we did a lot of meetings this week and we are still working on the files, maybe it will finish soon.',
              /track|green|yellow|blocker|milestone|Friday|next step|need/i,
              'Start with status ("We are on track / slightly at risk"), 1 milestone done, and 1 clear next date',
              'Quick update: We are overall on track for Friday’s launch. We completed user testing yesterday with a 92% pass rate. One minor blocker is final legal sign-off on copy—I have already followed up and expect approval by 3 PM today. No escalation needed yet.',
              'Status is Yellow—still targeting Friday launch, with one item to watch. Completed: all core QA tests passed yesterday. At risk: vendor API credentials are delayed by 24 hours. Mitigation: I prepared a fallback config and will flag you by 2 PM tomorrow if we need leadership escalation.',
              '"If it is Yellow right now, what is your exact cutoff time to decide whether to delay Friday’s launch?"'
            ),
            q(
              'ec3', '⭐ 熱門', '英文安撫生氣客戶', 'en-US',
              'A key client calls upset because their shipment arrived two days late. Calm them down and present a concrete fix in English.',
              '先道歉承擔（不推給物流！）→ 說明現在已經做了什麼補救 → 給明確追蹤時間點。',
              'Sorry about that, actually it was the shipping company’s fault, not ours. Next time we will try to be faster.',
              /apolog|ownership|track|compensat|prevent|update|check/i,
              'Own the delay without blaming vendors, state the immediate fix, and promise a concrete follow-up time',
              'I sincerely apologize for the two-day delay—I know how disruptive that is to your schedule. I have already confirmed the package is on-site and inspected, and I am applying a shipping credit to your next invoice. I will also review our buffer timeline with logistics so this does not happen again.',
              'I completely understand your frustration, and I take full ownership of this delay. Here is what I have already put in motion: First, I verified full delivery quality with your warehouse team this morning; second, we are waiving this shipment’s express fee; third, we added a 48-hour early-warning check on your account. I will email you a written summary by 4 PM today.',
              '"The client asks: How do I know this will not happen again right before our biggest Q4 holiday rush?"'
            ),
            q(
              'ec4', '⭐ 熱門', '英文會議中禮貌插話', 'en-US',
              'In a fast-paced English meeting, two colleagues are going off-topic for 10 minutes. Politely jump in and steer everyone back to a decision.',
              '用自然過渡句："Sorry to jump in—both points are great. To stay on time, could we decide X first?"',
              'Excuse me, please stop talking about this, we do not have time and we need to finish the meeting.',
              /jump in|goal|decide|parking lot|offline|focus|clock|mindful/i,
              'Validate both speakers first, then suggest parking side details offline to land the key decision',
              'Sorry to jump in—those are both really helpful points. Just mindful of our last 10 minutes: could we park the technical details for a quick follow-up chat and align on our core Q1 deadline right now?',
              'Jumping in briefly to watch the clock—I love the depth here, and both perspectives matter. Since our main goal today is locking the launch scope, let us put the edge cases in the parking lot for an offline thread and spend the remaining eight minutes finalizing our top two deliverables.',
              '"What if a senior director keeps talking off-topic even after you politely try to steer back?"'
            ),
            q(
              'ec5', '⭐ 熱門', '英文提出反對意見', 'en-US',
              'Your manager proposes cutting QA testing time in half to launch earlier. Politely disagree with data and propose a safer middle ground.',
              '用 "Yes, and / I see the goal, my concern is..." 取代直接說 "I disagree / That is a bad idea"！',
              'I disagree with that idea because cutting QA will cause many bugs and customers will be very angry.',
              /goal|risk|middle ground|core|automate|critical|compromise/i,
              'Align with the manager’s speed goal first, quantify risk, then propose testing critical paths only',
              'I totally support launching faster to capture early demand. My main concern with halving all QA is risking checkout bugs, which cost us 15% of conversions last quarter. As a middle ground, what if we keep full testing on checkout and payment flows, and run a lighter smoke test on secondary pages?',
              'I love the urgency to ship earlier—I want to hit that window too. Looking at our last release, skipping regression checks caused three hotfixes that actually cost us two extra days post-launch. Could we protect the critical revenue paths with full QA while deferring non-critical polish tests to a fast-follow patch on Monday?',
              '"If the manager insists on shipping everything tomorrow with minimal QA anyway, how do you document the risk?"'
            ),
            q(
              'ec6', '⭐ 熱門', '英文簡報開場鉤子', 'en-US',
              'You have 30 seconds to open a quarterly business presentation in English for busy executives. Hook them immediately!',
              '絕不說 "Today I will talk about..."！先拋出 1 個驚人數字或核心結論（BLUF 原則）。',
              'Good morning everyone, today I am very happy to present our Q3 report. First slide is background, second slide is data...',
              /bottom line|headline|increase|grew|save|decision|incremental|revenue|\d+%/i,
              'Lead with the headline number + the exact decision you want from executives today',
              'Good morning everyone. Here is the headline upfront: we grew active retention by 18% this quarter while cutting support volume in half. Over the next ten minutes, I will share the two drivers behind that win and one decision I need from you to double it in Q4.',
              'Let me start with the bottom line: a single onboarding tweak unlocked $120K in incremental quarterly revenue with zero extra ad spend. Today I will walk you through what worked, one bottleneck holding us back, and a clear proposal for your green light at the end.',
              '"An executive interrupts on slide 1 and says: Skip the slides, just tell me what budget you need—go!"'
            )
          ]
        }
      ]
    },

    academic: {
      id: 'academic',
      icon: '🎓',
      name: '研究所推甄／教甄口試',
      shortName: '推甄・教甄口試',
      badge: '2 大升學教職・12 題',
      desc: '獨立拆成「研究所推甄口試」與「教師甄試口試」，模擬教授／評審最犀利的現場追問',
      jdPlaceholder: '（選填）報考系所／學校階段，例如：資管所推甄、國小英語教甄、特教代理...',
      resumePlaceholder: '（選填）你的專題題目、實習或教學亮點...',
      tracks: [
        {
          id: 'ac_grad',
          label: '📚 研究所推甄 (6題)',
          role: '研究所推甄考生',
          jd: '審查研究動機、專題真實貢獻、讀書研究計畫與抗壓反思能力。',
          resume: '大學主修資管，GPA 3.9，畢業專題負責資料分析與系統實作。',
          questions: [
            q(
              'ag1', '🔥 必考', '為什麼非本所不可', 'zh-TW',
              '台灣相關研究所這麼多，為什麼你非報考我們系所不可？你對我們哪位教授的研究最有興趣？',
              '別只講「貴校名聲好」！點出具體研究方向＋你過去專題怎麼跟該實驗室對接。',
              '因為貴校名聲很好、師資非常優秀，而且這領域未來很有發展性，所以我很想進來多學習。',
              /研究|實驗室|問題|文獻|方向|專題|對接/,
              '點出具體研究議題＋你已經做過的先修或閱讀準備，證明不是亂槍打鳥',
              '我鎖定貴所不是只看校名，而是我在做畢業專題時發現實務資料常有偏差問題，進一步查文獻時讀到貴所老師在這個領域的成果非常貼近我想深挖的題目。我這半年已先補完相關基礎並整理好初步想法，希望能進來紮實研究。',
              '我選擇貴所源於一個明確的問題意識：先前我在專題實作中遇到模型泛化不足的痛點，深入比對國內幾個系所後，發現貴所在跨領域實作與理論驗證上的訓練最紮實，且某實驗室近期發表的方法正好能解我關注的題目。我已讀過相關論文並提出延伸構想，期待能直接銜接研究節奏。',
              '「你說讀過我們老師的論文，那你直接講出那一篇論文的最大限制是什麼？你打算怎麼改進？」'
            ),
            q(
              'ag2', '💀 魔王題', '專題個人真實貢獻', 'zh-TW',
              '你的專題是四人小組做的，老實說，哪一個最卡關的技術或分析是你一個人獨立解掉的？',
              '教授最怕聽到「大家分工平均、過程很順利」！講 1 個卡關點＋你的具體解法。',
              '我們四個人分工很平均，我主要幫忙查資料、寫部分程式跟做簡報，整個過程滿順利的最後拿高分。',
              /瓶頸|卡關|獨立|排查|驗證|比較|改進/,
              '明確切割「我個人獨立負責的模組」＋遭遇的具體卡關＋驗證後改善幅度',
              '我個人獨立負責的是最核心的資料前處理與驗證管線。專題中期我們準確率卡在 68% 上不去，當時我逐筆檢查錯誤案例，發現是特徵漏失與標註不一致，重新寫清理腳本並做交叉驗證後，準確率才拉升到 86%。',
              '團隊雖然四人合作，但我獨自扛下核心架構與效能除錯。專案中期我們遇到真實瓶頸：套用現成套件後在實測資料上完全失準。我主動設計了三組消融對照實驗，定位出關鍵偏差來源並重構特徵工程，才讓最終指標顯著超越基準線。這段除錯經歷也讓我確定自己喜歡做研究。',
              '「如果當時組員只想趕快交差、不同意你花兩週重做資料清理，你怎麼處理？」'
            ),
            q(
              'ag3', '🔥 必考', '兩年研究計畫與題目', 'zh-TW',
              '你研究計畫寫的題目感覺有點太大、太發散了，碩士只有兩年，你確定做得完嗎？',
              '大方承認需要收斂，當場展示你能把題目「切成第一年驗證範圍＋最小可交付成果」！',
              '我覺得我會很認真每天待在實驗室做，應該可以如期完成，如果真的太大再請教授幫我改。',
              /收斂|第一年|範圍|資料|最小|階段|文獻/,
              '立刻示範如何收斂研究邊界（縮小資料集／聚焦單一子問題），展現研究可行性意識',
              '謝謝老師提醒！確實我的初稿涵蓋太廣。如果順利入學，第一學期我會先收斂到單一產業的公開資料集做驗證，把研究範圍鎖定在最關鍵的一個變因上，先做出可重現的基準模型，確保兩年內有紮實產出。',
              '老師一針見血，這也是我送出備審後持續反思的地方。考量碩士兩年時程，我已經把題目收斂成兩個可執行的階段：碩一先聚焦單一核心假設與現有公開資料集完成驗證，不貪大；碩二再依實驗結果決定延伸方向，並積極跟指導教授對齊邊界，確保如期產出有深度的論文。',
              '「如果你收斂完開始做實驗，半年後發現你的核心假設完全不成立（結果是負面的），怎麼辦？」'
            ),
            q(
              'ag4', '💀 魔王題', '成績單弱科／跨考質疑', 'zh-TW',
              '我看你成績單上有幾科核心科目分數偏低（或你是跨領域報考），進來後跟得上研究進度嗎？',
              '不找藉口！坦承當時疏忽 → 拿出「後來已經補救的具體證據（修課／作品／自學）」！',
              '那時候因為忙社團加上考前剛好身體不舒服所以考差了，其實我理解力還不錯，進來後會更認真唸書。',
              /補強|自學|修課|專題|實作|證明|基礎/,
              '別靠口頭保證！舉出你「已經完成」的補強行動（例如重修高分、完成開源作品或線上課程證書）',
              '確實大二那學期我時間分配沒做好，這點我完全承擔。後來我意識到基礎的重要，大三主動旁聽補齊核心觀念，並且直接應用在畢業專題的實作裡拿到班上前段成績，證明我已經把這個落差補回來了。',
              '老師指出的部分確實是我過去的盲點，我不找藉口。發現這個短板後，我這一年刻意透過三件事補強：系統化重讀核心教科書、完成兩份相關實作專案放上 GitHub 驗證，並在後續進階課程取得 A 等第。跨背景雖然起步要多花點力氣，但也讓我多了一層跨領域觀察問題的視角。',
              '「進來前這半年開學前空窗期，你具體打算先讀哪三本書或補哪項工具？」'
            ),
            q(
              'ag5', '⭐ 熱門', '沒錄取或實驗卡關', 'zh-TW',
              '如果進來實驗室後，你連續三個月跑不出理想結果、指導教授又很忙沒空手把手帶你，怎麼辦？',
              '展現「獨立找資源＋主動帶著方案匯報」的研究生必備素質！',
              '我會先自己硬撐多試幾次，真的不行就天天去敲老師門問老師下一步該怎麼做。',
              /拆解|文獻|學長姐|紀錄|方案|假設|實驗/,
              '展現結構化自救力：重查文獻與實驗紀錄 → 請教學長姐 → 帶著 2 個整理好的假設找老師討論',
              '研究本來就會卡關，我不會空手跑去問老師「怎麼辦」。我會先回頭檢查資料與實作細節、多讀近兩年同領域文獻並向實驗室學長姐請益；找老師討論時一定整理好「已嘗試過的三種做法與下一步兩個選項」，讓老師 5 分鐘就能點出盲點。',
              '我把卡關視為研究的常態。面對連續挫敗我會按三步自救：第一，建立結構化實驗日誌，確認不是程式或參數小 Bug；第二，跳出同溫層讀相關論文並與學長姐做 Peer Review；第三，向忙碌的指導教授匯報時，必先用 1 頁投影片總結「失敗原因歸納＋兩個備選驗證方向」，展現能獨立推進研究的成熟度。',
              '「說一個你大學時期完全沒人教、全靠自己查英文文件硬啃下來的學習經驗？」'
            ),
            q(
              'ag6', '⭐ 熱門', '畢業後職涯規劃', 'zh-TW',
              '你念完這兩年碩士之後想做什麼？如果只是想找高薪工作，為什麼不現在直接去就業？',
              '講清楚「為什麼現在業界解決這問題需要研究所的深度訓練」，別把讀研講成逃避就業！',
              '現在大學學歷不太夠用，起薪比較低，所以想先洗個碩士學歷出來比較好找大公司的工作。',
              /深度|解決|問題|產業|研究|方法|連結/,
              '把學歷焦慮轉成「業界高階職缺需要的系統分析與方法論深度，必須透過這兩年完整訓練建立」',
              '我在實習時發現，單靠大學的實作技能只能做到「把功能寫出來」，但要進到核心架構或決策層，需要更扎實的實驗設計與嚴謹推論能力。我希望透過這兩年把深度打穩，畢業後回到產業解決更高階的系統問題。',
              '對我而言讀碩士不是延後就業，而是精準投資能力深度。我盤點過目標產業的核心職位，發現差別不在會不會用工具，而在於「面對沒標準答案的複雜問題時，有沒有能力自己設計方法驗證」。我希望把這兩年當成高強度的問題解決訓練，畢業後無論走研發或產業分析都能創造更高價值。',
              '「如果研二下學期還沒寫完論文，但夢幻企業發給你提早報到的 Offer，你會怎麼選？」'
            )
          ]
        },
        {
          id: 'ac_teacher',
          label: '🧑‍🏫 教師甄試口試 (6題)',
          role: '正式教師甄試考生',
          jd: '考察班級經營、親師衝突溝通、差異化素養教學、輔導管教與行政協作。',
          resume: '代理教師 2 年，帶過導師班，擅長結合數位工具與差異化評量。',
          questions: [
            q(
              'at1', '🔥 必考', '核心教育理念與帶班', 'zh-TW',
              '請用 1 分鐘說明你的核心教育理念，並舉一個真實課堂故事證明你不是只會背口號！',
              '理念要具體（例：看見每個孩子的亮點＋建立安全感），且 70% 篇幅講真實帶班故事！',
              '我的教育理念是有教無類、因材施教，希望每個孩子都能快樂學習，平常我都會耐心鼓勵學生。',
              /故事|改變|方法|亮點|陪伴|安全感|小老師|小目標|起點|違規|進步/,
              '把空泛口號換成「1 個具體難帶學生 → 你用了什麼策略 → 他最後有什麼具體轉變」',
              '我的核心理念是「先建立安全感，學習才會發生」。之前帶過一個常趴睡拒寫作業的孩子，我沒直接處罰，而是發現他很會畫圖，改讓他擔任分組海報小老師並拆小目標。半學期後他不只主動交作業，還第一次願意上台發表。',
              '我堅信「每個孩子都需要被看見一個成功的起點」。過去曾有一位數學長期不及格、上課愛搗蛋的學生，我觀察後發現他其實是怕被同學笑才用搗蛋掩飾。我私下跟他約定每天只挑戰 2 題基礎題並給即時正向回饋，再安排他當教具小幫手建立歸屬感；期末他不只成績進步 25 分，違規紀錄也幾乎歸零。',
              '「如果那個孩子即使你給了小目標還是完全拒絕配合、甚至在課堂罵髒話挑釁你，當下怎麼處理？」'
            ),
            q(
              'at2', '💀 魔王題', '激動家長投訴衝突', 'zh-TW',
              '有位家長氣沖沖打電話（或直接衝到校門口）指控你偏心、害他小孩被排擠，還揚言投訴教育局，你第一步怎麼做？',
              '鐵則：先同理護子心切 → 絕不當眾爭辯 → 盤點客觀事實 → 邀家長共同訂輔導策略＋通報行政！',
              '我會先跟家長解釋我絕對沒有偏心，請他冷靜不要聽小孩單方面說詞，如果他堅持要投訴我也沒辦法只好請主任處理。',
              /同理|傾聽|事實|紀錄|約談|合作|通報|行政/,
              '先接住家長焦慮（肯定他關心孩子）→ 約獨立空間面對面 → 還原客觀事實＋共同訂改善計畫＋主動報備行政',
              '當下絕不急著辯解「我沒偏心」，而是語氣放軟先同理：「謝謝媽媽第一時間告訴我，我很重視孩子在班上的感受。」接著約在安靜空間還原客觀觀察紀錄，邀請家長成為盟友一起幫孩子建立人際支持，同時主動向輔導室與主任報備留紀錄。',
              '面對高張力親師衝突，我採「安、查、合、報」四步：第一步「安」，誠懇承接家長焦慮，讓他感覺站在同一陣線保護孩子；第二步「查」，多方客觀了解班上互動細節並做好文字紀錄；第三步「合」，約定面談分享具體輔導做法（如座位與分組調整）並約定兩週後回報進展；第四步「報」，第一時間透明向行政與輔導室備案，守住教育專業與親師信任。',
              '「如果家長還是不聽解釋，堅持要你公開在全班面前要另一個同學道歉，你會答應嗎？」'
            ),
            q(
              'at3', '🔥 必考', '課堂雙峰差異化教學', 'zh-TW',
              '班上程度落差非常大，前段學生覺得太無聊、後段學生完全聽不懂開始干擾秩序，你同一節課怎麼教？',
              '提出具體「分層任務設計＋異質分組鷹架＋科技輔助」，不要只講課後補救！',
              '我會盡量用中間程度來教，下課再把聽不懂的同學留下來單獨加強，程度好的就叫他們自己寫參考書。',
              /分層|鷹架|異質分組|任務|學習單|數位|差異化/,
              '說明如何在課堂內設計「基礎／挑戰雙層任務」搭配同儕互助，讓快慢學生都有事做',
              '我會在同一節課設計「基礎必達＋進階挑戰」雙層學習單：前 15 分鐘抓核心概念全班共學，接著進異質分組任務——後段生完成基礎題就有成就感，前段生則負責擔任小老師解說或挑戰延伸題，讓兩端孩子都在課堂裡有專注目標。',
              '解決雙峰現象不能只靠下課補救，必須在課堂結構設計差異化鷹架：第一，將學習任務拆成「基礎保底、核心應用、延伸挑戰」三階；第二，透過異質分組搭配明確角色分工，讓高成就學生在教別人時深化高階思考，低成就學生獲得即時同儕鷹架；第三，善用因材網或數位互動即時診斷卡關點，精準把我的巡堂時間留給最需要協助的孩子。',
              '「推行異質分組時，如果程度好的學生家長抗議『我小孩為什麼要免費教別人浪費時間』，你怎麼回？」'
            ),
            q(
              'at4', '⭐ 熱門', '融合教育與特教生突發狀況', 'zh-TW',
              '班上有一位情緒障礙（或過動 ADHD）的融合生，上課突然情緒失控大吼丟東西，你當下 30 秒內怎麼處理？',
              '安全第一！先保護全班與該生安全 → 降低刺激源（冷靜角／請小幫手通知輔導室）→ 事後不貼標籤！',
              '我會大聲喝止他冷靜下來，叫旁邊同學不要理他，如果還不聽就請他先罰站到走廊外冷靜。',
              /安全|冷靜角|降溫|低聲|輔導|特教|同伴|保護/,
              '切記不可大聲喝斥或體罰！先確保周圍安全、降低聲量移開危險物、啟動預先約定的冷靜角與特教支援',
              '前 30 秒核心原則是「安全與降溫」：立刻低聲安撫並請鄰近同學先退開確保安全、絕不大聲對吼刺激他；同時請事先訓練好的小幹部去請輔導室或特教老師支援，引導孩子進班上冷靜角深呼吸。等情緒完全平復後，再個別復盤並做好全班的正向同理宣導。',
              '處理融合生情緒爆發必守「安全、減壓、支援、修復」：當下先清開周圍尖銳物品、以平穩低沉語氣給予空間，避免當眾責備引發更大反彈；同步啟動平時與特教團隊約好的支援暗號（請班長通知輔導室協助陪伴），其餘同學先做預備好的靜態閱讀維持穩定。事後與特教老師、家長共同檢視 IEP 觸發點，並透過繪本或班會帶領全班理解與接納。',
              '「如果有其他家長因為這次事件，聯署要求把這位特教生轉出你們班，你身為導師立場怎麼站？」'
            ),
            q(
              'at5', '⭐ 熱門', '108 課綱素養與 AI 融入', 'zh-TW',
              '現在學生都會拿 AI 寫作業了，你怎麼在課堂融入素養導向教學，又能防止學生把作業全丟給 AI 抄？',
              '堵不如疏！改設計「歷程性／口頭發表／結合在地生活」評量，並教學生學會查核 AI 錯誤！',
              '我會規定作業一律手寫、禁止使用手機跟電腦，如果抓到用 AI 寫就直接打零分重寫。',
              /歷程|口頭|生活|查核|提問|反思|評量/,
              '把評量從「單一結果」改成「思考歷程＋課堂實作＋批判驗證 AI 輸出」',
              '單純禁止反而讓學生偷偷用。我會調整作業形式：增加課堂現場實作、口頭說明「為什麼這樣寫」的歷程評量；甚至刻意設計「抓 AI 錯誤」活動，讓學生學習對比課本與真實生活驗證資訊，把 AI 變成鍛鍊思辨的工具。',
              '面對 AI 時代，教師應該從「禁止工具」轉向「升級評量與素養」。具體做法有二：第一，改變出題結構，連結學生真實生活經驗與校園在地情境，並要求附上草稿脈絡或 1 分鐘口頭互評，讓純抄襲無法過關；第二，在課堂帶學生練習「給 AI 提問＋交叉查核事實」，培養數位公民素養與批判思考。',
              '「如果學校裡資深同事反對使用數位或 AI 工具，覺得會傷視力又沒必要，你怎麼跟團隊共備？」'
            ),
            q(
              'at6', '⭐ 熱門', '行政協作與擔任組長意願', 'zh-TW',
              '如果你順利考上正式老師，學校第一年希望你兼任行政組長（例如生教或教學組），但你其實比較想當導師，你會怎麼回答？',
              '展現「願意配合學校整體需求＋學習行政視角反哺教學」的大器格局，絕不直接推託！',
              '老實說我還是比較喜歡跟學生在一起當導師，行政文書太多我怕做不好，希望能先從導師開始。',
              /配合|學習|大局|溝通|熱忱|規劃|承擔|服務全校|歷練/,
              '肯定行政對學校運作的重要性、表達願意配合安排，同時展現你的組織協調能力',
              '我非常願意配合學校整體的安排！雖然我很喜歡帶班，但我也清楚行政是支撐全校教學運作的關鍵。過去代理期間我協助過活動企劃與文書協作，若第一年有機會歷練行政，我會全力以赴並趁機從宏觀角度了解學校運作。',
              '我會樂意承擔並全力配合學校的整體規劃。對我而言，導師是深耕一個班，行政則是服務全校師生——兩者目標完全一致。我平時擅長表格整理、時間管理與跨處室溝通，若有機會接任組長，我會先向有經驗的前輩請益 SOP，把流程做順暢，讓前線老師能更安心教學。',
              '「兼任行政第一年很常忙到晚上七點、還可能被老師抱怨公文太多，你怎麼調適時間與壓力？」'
            )
          ]
        }
      ]
    },

    exam: {
      id: 'exam',
      icon: '📝',
      name: '台灣證照／國考／英語口說題庫',
      shortName: '考試證照衝刺',
      badge: '3 大考科・18 題',
      desc: '完全分科不混題！含多益雅思風口說（英文語音）、公職國營口試、台灣駕照路權法規',
      jdPlaceholder: '（選填）想加強的考科弱點或距離考試天數...',
      resumePlaceholder: '（選填）你的目標分數，例如：多益口說衝 160、公職口試 85 分、駕照一次過...',
      tracks: [
        {
          id: 'ex_toeic',
          label: '🗣️ 英語口說衝刺 (6題)',
          role: '多益／雅思風格英語口說（原創模擬）',
          jd: '原創高頻英語口說模擬題：觀點題（60秒）、職場建議題、生活情境回應（全英文語音辨識）。',
          resume: '目標提升英文口說流暢度、結構完整度與精準商務用字。',
          questions: [
            q(
              'et1', '🔥 必考', '觀點題：遠距工作 (60s)', 'en-US',
              'Do you agree or disagree that companies should allow employees to work remotely at least two days a week? Give two clear reasons.',
              '套用 PREP：立場（1句）→ First（效率）→ Second（留才）→ 1 個具體例子！',
              'I think remote work is good because I do not like traffic jam. Also I can sleep more at home. Thank you.',
              /first|second|productivity|commut|focus|retain|talent|example|hybrid/i,
              'Use clear signposts ("First... Second... For example...") and workplace value instead of "sleep more"',
              'I strongly agree that companies should offer at least two remote days a week. First, it cuts exhausting commuting time and gives people quiet focus blocks for deep work. Second, flexible hybrid schedules help firms attract and retain top talent. In my experience, working from home twice a week actually raised my weekly output.',
              'I firmly support allowing at least two remote workdays per week for two core reasons. First, higher productivity: cutting two hours of daily commuting frees up uninterrupted focus time for complex tasks. Second, stronger retention: flexible hybrid policies significantly reduce turnover without inflating payroll costs. With clear KPIs and core collaboration hours, hybrid work creates a measurable win-win.',
              '"What if a new employee struggles to stay focused at home—how should managers handle that?"'
            ),
            q(
              'et2', '🔥 必考', '觀點題：AI 與職場學習', 'en-US',
              'Some people believe AI tools make employees less creative, while others think AI boosts creativity. Which view do you agree with and why?',
              '明確選邊站（不要兩邊都對模稜兩可），舉 1 個你實際怎麼用工具的例子！',
              'I think both sides are right. AI is very smart and helpful, sometimes it helps us, sometimes people become lazy.',
              /agree|boost|repetitive|draft|brainstorm|human|example|focus/i,
              'Take a clear stance upfront and explain how AI removes routine work so humans focus on creative judgment',
              'I believe AI boosts creativity when used properly. First, it removes repetitive tasks like formatting and basic research, giving us more energy for big-picture thinking. Second, it acts as a fast brainstorming partner to test ten rough angles in minutes. For example, I use AI to challenge my own assumptions before finalizing a pitch.',
              'I strongly agree that AI amplifies human creativity rather than replacing it. By automating routine grunt work—such as summarizing notes or checking layouts—AI frees up valuable mental bandwidth for strategic storytelling. Moreover, rapid prototyping lets teams test bold ideas cheaply before committing full resources. Creativity still comes from human taste; AI simply lowers the cost of experimentation.',
              '"Can you think of one profession where relying too much on AI could genuinely hurt long-term skill growth?"'
            ),
            q(
              'et3', '⭐ 熱門', '職場建議：團隊溝通不良', 'en-US',
              'A colleague complains that team meetings always run over time and nothing gets decided. What two practical solutions would you suggest?',
              '直接給出 2 個具體可執行的做法（會前 1 頁議程＋會末明確負責人與截止日）！',
              'I think they should talk faster and have fewer meetings, and the manager should tell everyone to be on time.',
              /agenda|owner|deadline|timebox|action item|minutes|before/i,
              'Give 2 actionable rules: clear agenda sent beforehand + assigned owners with deadlines at the end',
              'I would suggest two simple fixes. First, require a short written agenda 24 hours before any meeting—if there is no clear decision to make, cancel it and use email. Second, reserve the last five minutes strictly to assign owners and deadlines for every action item so nothing gets dropped.',
              'To fix unproductive meetings, I recommend two high-leverage habits: First, enforce a "no agenda, no meeting" policy with strict time-boxing per topic so discussions stay focused. Second, close every session with a two-minute recap confirming three things—who owns what, and by when—sent right after in the group chat for full accountability.',
              '"What if senior managers ignore the agenda rule and keep calling last-minute meetings?"'
            ),
            q(
              'et4', '⭐ 熱門', '生活情境：推薦台灣城市', 'en-US',
              'An overseas friend has only 48 hours in Taiwan for the first time. Which city would you recommend and what two experiences should they not miss?',
              '1 句選城市（台北／台南）→ 亮點 1（美食／文化）→ 亮點 2（交通便利／風景），形容詞要生動！',
              'I recommend Taipei because Taipei is very big and convenient. You can eat night market food and see Taipei 101. It is very nice.',
              /MRT|culture|local|authentic|view|Raohe|Elephant|Dadaocheng|Jiufen|scenery|tea/i,
              'Paint a vivid picture with specific local spots and explain why it fits a tight 48-hour trip',
              'For a 48-hour trip, I would definitely recommend Taipei because the MRT makes everything effortless. First, spend an evening exploring Raohe Night Market for authentic pepper buns and bubble tea. Second, take a morning trip to Elephant Mountain for an unforgettable skyline view of Taipei 101 surrounded by lush green hills.',
              'With just 48 hours, Taipei is unbeatable for its blend of modern convenience and rich local charm. Day one, dive into Dadaocheng’s historic tea streets before sampling crispy pepper buns at Raohe Night Market. Day two, hop on a 30-minute train to Jiufen or hike Elephant Mountain at sunset—you get mountain scenery, vibrant street food, and world-class hospitality all in one compact weekend.',
              '"What if your friend is vegetarian and hates crowded places—how would you adjust that 48-hour plan?"'
            ),
            q(
              'et5', '⭐ 熱門', '職場選擇：大公司 vs 新創', 'en-US',
              'If you were advising a recent college graduate, would you recommend joining a large corporation or a small startup first? Explain with two reasons.',
              '清楚表態＋兩個對比維度（制度與人脈 vs 跨領域實戰速度），語氣自然流暢！',
              'I think large company is better because salary is higher and stable, startup is too risky and busy.',
              /system|mentor|ownership|scale|skill|exposure|network|foundation/i,
              'Contrast structured training & brand credibility vs broad hands-on ownership clearly',
              'I usually recommend starting at a well-structured large company for the first two years. First, you learn industry best practices, clean SOPs, and strong cross-team processes from experienced mentors. Second, having a recognized brand on your resume opens doors later if you ever decide to jump into a startup.',
              'I lean toward joining a reputable large organization first to build a rock-solid foundation. Large firms expose new grads to mature systems, data-driven standards, and seasoned mentors—habits that are hard to learn through trial and error alone. Once you master how quality operates at scale, you can bring tremendous value to a fast-moving startup down the road.',
              '"On the flip side, what kind of personality would actually thrive better starting at a 10-person startup?"'
            ),
            q(
              'et6', '💀 魔王題', '突發危機：簡報前檔案打不開', 'en-US',
              'Five minutes before an important client presentation, your laptop crashes and your slides will not open. What would you do right away?',
              '展現冷靜專業度：先通知爭取 3 分鐘 → 啟用雲端備份／手機／白板口頭切重點，不慌張！',
              'Oh no, I would feel very nervous and ask the client to cancel the meeting and change to another day.',
              /cloud|backup|calm|whiteboard|key points|transparent|phone|follow up/i,
              'Stay calm, switch to cloud backup or lead a structured whiteboard discussion, and send slides right after',
              'First, I would stay calm and transparently let the client know we hit a quick tech glitch while opening my cloud backup on a colleague’s laptop or tablet. If no screen works, I would pivot immediately to a crisp whiteboard walkthrough of our three core recommendations and email the polished deck right after the meeting.',
              'Hardware glitches happen—what clients judge is composure. Step one: immediately pull the cloud backup from Google Drive on a spare device or phone. Step two: if projection fails completely, I turn it into an engaging executive conversation using a whiteboard to walk through our three key numbers, keeping full momentum, and deliver the full deck to their inbox within ten minutes.',
              '"How would you adjust your preparation checklist before future presentations so that never happens again?"'
            )
          ]
        },
        {
          id: 'ex_civil',
          label: '🏛️ 公職／國營口試 (6題)',
          role: '台灣公職／國營事業複試口試',
          jd: '依法行政、為民服務同理心、危機公關、廉政倫理與跨局處協作（100% 原創公務情境）。',
          resume: '筆試通過，衝刺複試口試 85 分以上。',
          questions: [
            q(
              'ecv1', '💀 魔王題', '櫃檯民眾拍桌錄影', 'zh-TW',
              '你在第一線櫃檯服務，民眾因資格不符被拒補助，當場拍桌大罵並拿手機錄影揚言投訴媒體，你怎麼一步步處理？',
              '4 步鐵則：安撫不制止錄影 → 邀至獨立空間降溫 → 白話說法規＋查替代補助 → 回報主管留紀錄！',
              '我會跟他說我們都是照規定辦事沒辦法通融，請他不要錄影也不要大聲吵鬧，再罵我就叫保全。',
              /同理|獨立|空間|替代|法規|紀錄|回報|主管/,
              '切忌「制止錄影／叫保全」！強調公開透明、空間轉換降溫、主動幫忙找替代社會資源',
              '面對拍桌錄影我會照四步冷靜處理：第一，放慢語氣先同理對方的急迫焦慮，絕不制止錄影或硬碰硬；第二，邀請他到獨立洽談室坐下倒杯水降溫；第三，把法規條件白話指給他看，同時主動查詢有沒有其他替代補助或補件管道；第四，事後完整紀錄並向主管回報。',
              '第一線公務危機我堅守「先處理情緒、再依法協助」：首先以開放穩重態度面對鏡頭、承接民眾無助感，展現依法行政的坦蕩；接著請至獨立空間避免現場群眾圍觀升溫；再以白話逐條說明不符資格之客觀標準，並展現積極服務精神盤點其他急難救助資源；最後完成事件書面通報，兼顧民眾感受與機關形象。',
              '「如果民眾事後真的找民意代表打電話來施壓要求破例核准，你怎麼回才守住底線又不得罪人？」'
            ),
            q(
              'ecv2', '🔥 必考', '廉政倫理與關說請託', 'zh-TW',
              '承辦採購或審查案件時，一位認識的長輩或民意代表私下送禮盒並拜託你「幫忙多關照一下」，你怎麼處理？',
              '堅守《公務員廉政倫理規範》：當場婉拒退還 → 無法退還則 3 日內登錄政風室 → 依法公平審查！',
              '禮盒如果很便宜的話就先收下來大家分著吃，但審案子我還是會公平審，不會偏袒他。',
              /拒絕|婉拒|退還|政風|登錄|廉政|報備/,
              '務必點出「當場婉拒退還＋若無法退還必依規定向政風單位登錄報備」的法定程序！',
              '我會態度禮貌但立場堅定地當場婉拒退還，並微笑說明「我們公務機關有嚴格廉政規定，收禮反而會讓案子出問題，請您放心我們一定依法公正辦理」。若對方放下就走無法當場退還，我會立即依規定向主管報備並送政風單位登錄處理。',
              '涉及利益衝突與請託關說絕無模糊空間：第一，依《公務員廉政倫理規範》當場委婉拒收，並以「依法透明審查對雙方最有保障」化解尷尬；第二，若遇無法退還之餽贈，必於規定期限內簽報長官並知會政風機構登錄；第三，案件審查過程保留完整客觀佐證紀錄，確保經得起事後稽核與檢驗。',
              '「如果這封請託不是來自外面，而是你直屬長官口頭暗示你『這家廠商稍微放水過關』，你怎麼做？」'
            ),
            q(
              'ecv3', '🔥 必考', '長官違法指示怎麼辦', 'zh-TW',
              '直屬長官為了趕在年底前把預算消化完，口頭要求你跳過法定驗收程序直接核銷付款，你會怎麼做？',
              '依《公務人員保障法》第 17 條原則：清楚陳述違法風險 → 請求書面署名確認 → 明顯觸犯刑事法律絕不執行！',
              '長官既然這樣交代，我身為菜鳥不好意思反抗，只好先照做蓋章，再自己留個筆記自保。',
              /違法|陳述|風險|書面|法規|替代|保護|拒絕/,
              '點出「善意提醒長官法律風險＋不執行明顯違法核銷＋提出合法加速驗收的替代作法」',
              '這牽涉到圖利與偽造文書紅線，我絕不會盲目蓋章。我會私下帶著法條向長官善意提醒：「這樣做不只我有事，也會害長官承擔法律責任」，同時主動提出合法加速驗收或辦理預算保留的替代方案；若涉及明顯違法，依法必堅持立場絕不配合。',
              '我會以「保護長官、守住法紀、提出解方」三步驟應對：首先私下客觀指出跳過驗收觸犯會計與刑法紅線的嚴重後果；其次主動展現專業，盤點如何合法加速補齊驗收佐證或依規定申請經費保留；若長官仍執意要求明顯違法行為，依《公務人員保障法》規定，對違反刑事法律之命令公務員並無服從義務，我必堅守底線。',
              '「長官聽完你搬出法條覺得你在教訓他，當場臉色很難看，你怎麼圓場維持後續合作？」'
            ),
            q(
              'ecv4', '⭐ 熱門', '報考動機與職涯穩定度', 'zh-TW',
              '你在民間企業薪水也不差（或剛畢業機會很多），為什麼要來考公職／國營事業？不怕進來覺得無聊或制度僵化嗎？',
              '切忌只說「穩定、準時下班、好退休」！強調「公共服務成就感＋長期深耕專業」。',
              '因為外面科技業太操、裁員風險大，公職跟國營比較穩定可以準時下班照顧家庭。',
              /公共|服務|影響|專業|長期|貢獻|民生|社會/,
              '把「求穩定」昇華成「希望長期投入有社會公共影響力的基礎服務，並用過去效率經驗優化流程」',
              '穩定固然是考量之一，但更吸引我的是這份工作的「公共影響力」——民間專案往往服務單一企業，而在公部門／國營體系把一個流程做順，受益的是成千上萬的台灣民眾。我並不怕制度嚴謹，反而希望能把數位整理與溝通效率帶進團隊。',
              '我報考的核心動機是「長期價值與社會連結」。過去在民間歷練讓我學會重視效率與服務體驗，但我也更嚮往能直接守護民生基礎、對社會產生正向影響的工作。我知道公部門講求依法行政與程序正義，這不是僵化而是保護民眾的底線，我期待在合規框架內持續優化服務品質。',
              '「如果分發到的單位剛好業務超繁重、每週都要加班且跟你想的完全不同，你會撐下去還是重考？」'
            ),
            q(
              'ecv5', '⭐ 熱門', '跨科室踢皮球協作', 'zh-TW',
              '遇到一件跨兩個科室的民眾陳情案，另一個科室堅持「這不歸我們管」把公文退回給你，限期三天要回覆，你怎麼辦？',
              '絕不跟著互退公文延誤時效！主動走過去當面溝通 → 釐清權責邊界 → 必要時請雙方主管協調並先回民眾進度！',
              '既然他們退文，我就把法規權責表圈起來再把公文會簽退回去，不然之後類似案子都會丟給我做。',
              /當面|溝通|民眾|時效|釐清|主管|分工|合作/,
              '強調「避免公文旅行」：主動面對面釐清分工、優先解決民眾問題，再請長官定調長期權責',
              '公文退來退去最後受傷的是民眾跟期限。我會先盤點好兩邊的業務法規依據，直接拿著資料走去對方科室當面溝通，把屬於我能先處理的部分認下來，再協調對方協助關鍵段落；若仍有權責模糊處，立刻整理成簡要對照表請主管協助跨科室定調，確保三天內準時回覆。',
              '解決灰色地帶案件的關鍵是「以解決問題為核心、避免公文旅行」。第一步，我先完成自己科室可釐清的部分，展現合作誠意；第二步，主動走訪對方承辦人而非僅靠冷冰冰的簽呈對嗆，找出最省力的分工切點；第三步，若屬結構性權責重疊，立刻整理一頁摘要請長官協調拍板，同時在期限內先給民眾明確進度交代。',
              '「如果對方承辦人是資深前輩、口氣很差要你全部吞下來，你怎麼守住合理工作量？」'
            ),
            q(
              'ecv6', '⭐ 熱門', '數位轉型與 AI 減輕公文負擔', 'zh-TW',
              '現在政府與國營事業都在推數位化與 AI 輔助，你認為在「資安與個資保護」前提下，第一線可以怎麼安全應用？',
              '先守住資安紅線（民眾個資／機密絕不上傳外部公開 AI！）→ 再提「去識別化彙整法規、常見 FAQ、例行宣導草稿」。',
              '可以把民眾陳情書跟公文直接貼進 ChatGPT 幫我們寫回覆稿，這樣大家就不用加班寫公文了！',
              /個資|資安|去識別|機密|公開|查核|法規|人工/,
              '必提資安鐵則：「含個資／非公開公文絕不丟外部 AI」，僅用於去識別化公開法規整理與初稿草擬且須人工覆核',
              '資安跟個資一定是第一條紅線！含有民眾姓名、身分證或內部機密的公文，絕對不能貼到外部公開 AI。但在合規前提下，我們可以用去識別化的方式整理公開法規 FAQ、撰寫衛教或活動宣導初稿，並且最後一定由承辦人逐字查核法條正確性。',
              '推動公部門數位減負必須「資安優先、人機協作」：第一，嚴格遵守個資法與機關資安規範，絕不將含個資或密等文件輸入未授權外部模型；第二，鎖定「去識別化高重複工作」切入，例如整理公開新聞稿、建立民眾常見問答知識庫或彙整法規條文比對；第三，落實「AI 擬稿、公務員查核負責」機制，才能兼顧效率與零資安風險。',
              '「如果同仁為了省事私下把民眾個資貼進免費 AI 工具被你發現，你會怎麼處理？」'
            )
          ]
        },
        {
          id: 'ex_traffic',
          label: '🚗 台灣駕照路權法規 (6題)',
          role: '台灣汽機車法規情境口試',
          jd: '台灣《道路交通管理處罰條例》與防禦駕駛核心情境：行人優先、支幹道、兩段式左轉、國道故障與內輪差。',
          resume: '準備考取台灣汽機車駕照或強化實際上路防禦駕駛觀念。',
          questions: [
            q(
              'etr1', '🔥 必考', '無號誌路口＋行人停讓順序', 'zh-TW',
              '你開車經過「無號誌」十字路口，你是支道車、對方是幹道車，右側斑馬線剛好有行人準備過馬路。請說出正確停讓順序與動作！',
              '記住絕對順序：1. 行人最優先（距 3 公尺完全停讓）→ 2. 支道停讓幹道 → 3. 擺頭確認死角！',
              '我會先按喇叭提醒行人跟旁邊的車，如果看對方車還有一點距離我就趕快加速先過路口。',
              /3\s*公尺|三公尺|完全停|完全煞停|支道|幹道|死角|盲區|禮讓行人/,
              '務必講明「行人優先（保持 3 公尺以上完全停讓）」＋「支道讓幹道」＋「絕不按喇叭催促」',
              '順序非常明確：第一優先永遠是行人，要在距離斑馬線 3 公尺以上完全煞停禮讓行人通過；第二，身為無號誌路口的支道車，必須在停止線前停車再開，確實禮讓幹道車先行；最後起步前左右擺頭避開 A 柱死角再緩慢通過，絕對不能按喇叭催促。',
              '依台灣交通法規與防禦駕駛分三層執行：第一，行人絕對優先——遇行人穿越道有行人準備通過，須保持 3 公尺以上（約一個車道寬）距離完全停讓（未停讓最高罰 NT$6,000 並記點）；第二，支道車必於停止線完全停車確認左右無幹道來車才可通行；第三，起步前確實擺頭檢查 A 柱盲區與後方鑽縫機車。',
              '「追問：如果兩條路同等級、地上都沒有畫『停』或『讓』也沒有幹支道標誌，左方車跟右方車誰要先讓誰？」'
            ),
            q(
              'etr2', '🔥 必考', '同等級路口與轉彎車路權', 'zh-TW',
              '如果進入一個「沒有紅綠燈、也沒有分幹支道」的同等級路口，左方車與右方車同時到達，誰要讓誰？另外轉彎車遇上直行車呢？',
              '台灣核心口訣：「少線讓多線、支道讓幹道、左方車讓右方車、轉彎車讓直行車」！',
              '誰車頭先伸進路口就誰先過吧，左轉車如果已經打方向燈了，對面直行車應該要讓我一下。',
              /左方.*右方|右方.*先|轉彎.*直行|直行.*先/,
              '牢記台灣法定路權口訣：「左方車讓右方車先行」、「轉彎車一律讓直行車先行」！',
              '台灣法規口訣很清楚：在沒分幹支道的同等級無號誌路口，「左方車要讓右方車先行」；至於轉彎跟直行相遇，不管有沒有提早打方向燈，「轉彎車永遠要禮讓直行車先行」，絕不能搶快切進對向車道！',
              '依《道路交通安全規則》第 102 條：第一，無劃分幹支道且車道數相同時，「左方車應暫停讓右方車先行」；第二，若車道數不同則「少線道讓多線道」；第三，任何情況下「轉彎車均應禮讓直行車先行」。即使自己擁有路權，過路口前仍應減速備煞，實踐防禦駕駛。',
              '「那如果兩台車在『多車道圓環』裡，準備開進圓環的車跟已經在圓環內繞行的車，誰有優先權？」'
            ),
            q(
              'etr3', '💀 魔王題', '大型車內輪差與視野死角', 'zh-TW',
              '騎機車在路口等紅燈時，旁邊停了一台準備右轉的大貨車／聯結車，你應該停在哪裡才安全？為什麼？',
              '絕對不可鑽進大型車「右側」與「車頭正前方」！保持距離退在大車左後方，避開內輪差與視線盲區！',
              '我會趕快騎到大貨車右邊最前面停著，綠燈一亮就催油門比他先衝過去就沒事了。',
              /內輪差|死角|盲區|後方|遠離|右側/,
              '說出兩大殺手：「內輪差（後輪會往內切）」＋「大車右側與車頭盲區」，寧可退後等它轉完！',
              '千萬不要鑽到大貨車右側或車頭正前方！大型車轉彎有非常大的「內輪差」，加上駕駛座高、右側和車頭前幾乎完全看不到機車。最安全的做法是退到大貨車後方保持安全距離，等它完全轉過去之後再通過。',
              '大型車在路口有兩大致命風險：第一是「視野死角」（車頭正前、右側及正後方駕駛幾乎全盲）；第二是「內輪差」（車身越長，右轉時後輪軌跡越向內偏移，極易把右側機車捲入車底）。正確防禦駕駛是絕不與大車並行搶快，退至大車左後方明顯可見距離，等它完成轉彎再前進。',
              '「那如果是開車在高速公路上，發現前後都被大型聯結車包夾，你該怎麼做？」'
            ),
            q(
              'etr4', '⭐ 熱門', '國道高速公路拋錨處置', 'zh-TW',
              '開車在國道高速公路上突然引擎熄火拋錨，你停到路肩後，接下來最保命的 4 個動作順序是什麼？',
              '國道保命口訣：開雙黃燈 → 穿反光背心面向來車在後方 100 公尺放三角牌 → 全員立刻撤離到護欄外 → 打 1968 求援！',
              '我會打雙黃燈留在車裡吹冷氣等拖吊車來，順便在車尾旁邊放個三角架提醒後面的車。',
              /100\s*公尺|護欄|1968|撤離|下車/,
              '絕對不能待在車內！務必放「後方 100 公尺」警告標誌，且所有人立刻撤離到「護欄外安全處」並打 1968！',
              '停好路肩後立刻做四件事：第一，開啟危險警告燈（雙黃燈）；第二，全員立刻下車撤到護欄外的安全處（千萬不要待在車裡等！）；第三，面向來車沿護欄外走去車後 100 公尺處擺放三角故障標誌；第四，撥打 1968 或 110 通報救援。',
              '國道二次追撞極度致命，標準保命 SOP 為：1. 開啟雙黃燈滑行停妥路肩；2. 確認後方無來車後，全車人員立刻下車並撤離至「護欄外側」安全空間；3. 駕駛面向來車警戒，在車後方 100 公尺以上放置車輛故障標誌；4. 撥打高公局 1968 專線（或用 1968 App 一鍵定位）等待警車與合法拖吊救援。',
              '「如果車子是拋錨在國道中間車道、完全無法滑行到路肩時，你該怎麼辦？」'
            ),
            q(
              'etr5', '⭐ 熱門', '機車路邊開門殺防禦', 'zh-TW',
              '騎機車經過一整排路邊臨停的汽車時，怎麼騎才不會遇到「三寶突然開車門（開門殺）」？如果自己開車要下車又該怎麼開門？',
              '騎車：與路邊臨停車保持至少 1 個車門寬（約 1 公尺以上）並注意車內有無人影／尾燈；開車：荷蘭式二段開門！',
              '騎機車就盡量貼右邊慢一點騎過去；開車下車前看一眼後照鏡沒車就直接把門推開下車。',
              /1\s*公尺|一公尺|車門|兩段|二段|反手|荷蘭|轉頭/,
              '騎車要留「1 公尺以上安全間隔」；開車務必用「反手（荷蘭式）轉頭看後方＋二段式開門（先開 15 公分確認再全開）」',
              '騎機車經過路邊停車時，不要死貼最右側，至少保持 1 公尺以上（超過一個車門寬）的安全距離，同時瞄一下前車有沒有亮煞車燈或車內人影。自己開車下車則要用「荷蘭式反手開門＋二段開門」，先開小縫轉頭確認沒機車再推開！',
              '防範開門殺要雙向落實：騎士端——切忌緊貼臨停車行駛，預留至少 1 至 1.5 公尺車門開啟安全距離，並提早觀察臨停車排氣管、煞車燈及後照鏡內人影減速戒備；駕駛端——遵守「反手荷蘭式開門（身體自然轉向後方消除盲區）＋二段式開門（先開約 15 公分縫隙再次確認無來車再下車）」，可避免九成開門事故。',
              '「如果開車門真的不慎撞傷後方直行機車，法規上駕駛人除了罰鍰之外，還要面對什麼責任？」'
            ),
            q(
              'etr6', '⭐ 熱門', '救護車鳴笛禮讓與酒駕零容忍', 'zh-TW',
              '在市區等紅燈時，後方傳來救護車鳴笛聲逼近，但你前面是紅燈，這時候該怎麼讓？如果為了讓救護車稍微壓到停止線會被罰嗎？',
              '依台灣法規：同向單車道往右靠、多車道向左右兩側避讓；因避讓執行緊急任務救護車而越線／闖紅燈可依法免罰（或舉證申訴撤銷）！',
              '前面是紅燈我不敢動，怕壓線被科技執法拍到罰錢，只好等變綠燈再讓救護車過去。',
              /避讓|靠右|兩側|免罰|申訴|緊急|安全/,
              '確認安全下「立刻向兩側／右側避讓」，依法因禮讓救護車而壓線可免罰；反而不禮讓會被重罰且吊銷駕照！',
              '聽到救護車鳴笛要馬上在確認安全的前提下避讓！同向多車道往左右兩側讓出中間通道，單車道往右靠；就算為了讓救護車稍微壓到停止線甚至往前移一點，只要過程安全，依法因避讓緊急車輛是不罰的（就算被科技執法拍到也能申請撤銷），反而不讓救護車才會被重罰！',
              '依台灣交通法規，遇執行緊急任務之救護車、消防車、警備車鳴笛時，駕駛人有絕對避讓義務：同向二車道以上應向相鄰兩側避讓出中間通道；若停等紅燈需越線或短暫移至安全處讓行，依《道路交通管理處罰條例》屬緊急避難免罰事由（若遭自動照相舉發可憑時間地點輕鬆申訴撤單）；反之若惡意阻擋不避讓，可罰 NT$3,600 並吊銷駕照！',
              '「如果是在單向只有一線道、兩旁都是實體人行道無處可閃的狹窄巷弄遇見救護車，該怎麼辦？」'
            )
          ]
        }
      ]
    }
  };

  global.TwQuestionBank = BANK;
})(window);

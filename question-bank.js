/**
 * 面試防雷考官｜100 題台灣原創高頻題庫模組 (question-bank.js v6)
 * ============================================================
 * - 4 大場景 × 11 個獨立子考科 ＝ 共 100 題（100% 原創無版權爭議）
 * - 主打考科深度加厚：104 轉職通用 20 題、多益口說 12 題、公職國營 12 題、駕照路權 12 題、外商 STAR 8 題
 * - 每題獨立配置：語言 (zh-TW / en-US)、難度、考察重點、破題提示、踩雷範例、
 *   專屬關鍵字檢測、30 秒自然口語版、進階高薪／高分版、以及 80% 會被緊咬的壓力追問！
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
      badge: '4 大職位・38 題',
      desc: '含 20 題通用轉職必考＋PM／工程師／行銷業務 4 套獨立題庫！',
      jdPlaceholder: '（選填）貼上 104 職缺說明，接免費 AI 後考官會依職缺再出客製追問...',
      resumePlaceholder: '（選填）寫 2 句你的量化戰績，例：2 年電商企劃，讓結帳轉換率提升 18%...',
      tracks: [
        {
          id: 'job_general',
          label: '🔥 通用轉職必考 (20題)',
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
            ),
            q(
              'jg7', '💀 魔王題', '履歷空白期解釋', 'zh-TW',
              '我看你上一份工作離職到現在空了快半年，這段空白期你都在做什麼？會不會進來後要花很久適應？',
              '別說「休息放鬆、隨便投履歷」！展現這段時間的「主動升級＋整理好明確求職方向」！',
              '這半年就想說工作太累先休息充電、出去玩，順便慢慢看 104 有沒有喜歡的職缺再投。',
              /專案|進修|作品|系統|方向|整理|實作|校準/,
              '把空窗期轉成「有計畫的盤點＋實作或進修產出」，證明你現在狀態比之前更穩！',
              '前兩個月我確實先處理家裡事務並讓自己徹底歸零；後四個月我做了兩件很有收穫的事：第一，系統化進修目前產業最需要的 AI 工作流與數據工具；第二，把過往專案整理成作品集。現在不只方向超明確，馬上進入高強度工作完全沒問題。',
              '這段空窗期是我刻意留給自己的「職涯校準期」：前段處理私人與健康調整，確保下一份工作能全力投入；後段我每週維持固定作息，自主進修核心工具並做了兩個小型實作驗證，同時深聊了幾位業界前輩確認長期定位。這讓我現在進團隊反而比倉促跳槽時更清醒、更穩。',
              '「這半年你有面試其他公司嗎？為什麼到現在還沒決定去哪一家？」'
            ),
            q(
              'jg8', '💀 魔王題', '短年資／換工作太頻繁', 'zh-TW',
              '看你這三年換了兩三份工作，平均每份待不到一年，我們怎麼知道你進來不會半年又跑了？',
              '誠實承擔早期摸索教訓 → 點出「現在已明確知道自己要什麼」＋貴公司哪一點會讓你待超過三年！',
              '沒辦法啊，前面兩間公司進去才發現跟面試講的不一樣，文化不合我就趕快止損了。',
              /標準|檢核|長期|深耕|共識|檢討|確認/,
              '別把責任全推給前公司！展現「我已建立選公司標準，這份職缺精準符合我 3 年深耕目標」',
              '我完全理解您的顧慮，早期我確實太快做決定、面試前沒有把工作內容問透。經歷那兩次後，我現在挑職缺非常謹慎——我已反覆研究過貴團隊的業務模式與階段目標，確認這就是我想深耕 3 年以上的舞台，所以這次不會再草率試錯。',
              '謝謝您直接問出來。坦白說前兩段短經歷讓我學到寶貴的一課：以前我只看職稱沒看團隊節奏與預期目標。現在我找下一站前會先做深度功課，甚至在面試階段就對齊考核標準與協作方式。我非常看好貴公司正在打的市場，這一次我是帶著長期累積、至少深耕 3 年的決心來的。',
              '「那如果進來三個月後，你發現實際日常工作有 30% 是瑣碎行政雜事，你還會留嗎？」'
            ),
            q(
              'jg9', '🔥 必考', '跨產業／無經驗轉職', 'zh-TW',
              '你過去完全沒有我們這個產業的經驗，我們為什麼不直接找一個做過同產業的人就好？',
              '強調「可遷移核心能力（80% 共通）」＋「你已經自學做好產業功課（減低訓練成本）」＋「跨界新視角」！',
              '雖然我沒做過這行，但我學習能力很強、也很有熱情，只要有人帶我應該很快就能上手！',
              /遷移|共通|功課|痛點|視角|拆解|流程/,
              '把「沒經驗」換成「可遷移的硬實力＋已研究貴產業痛點＋零包袱的新視角」',
              '同產業人選的優勢是熟悉術語，但這個職位 80% 決定成敗的核心能力（例如專案推進、數據拆解與跨部門溝通）其實完全可遷移。而且我面試前已經做過貴產業的競品與客群功課，進來能很快補齊知識差，同時帶來同業容易盲視的新解法。',
              '我思考過這個問題：單純熟產業規矩只要一個月就能學，但「從零拆解問題、抗壓落地並拿出成果」的可遷移能力很難短期訓練。我過去在原產業已證明這套方法論有效；此外我針對貴公司產品實際走過一次用戶流程並整理了三點觀察，我能把外來的新視角轉化成團隊的差異化優勢。',
              '「你說整理了對我們產品的三點觀察，直接說出你覺得我們現在做得最不好的一個地方！」'
            ),
            q(
              'jg10', '🔥 必考', '怎麼看加班與抗壓', 'zh-TW',
              '我們團隊在專案衝刺期偶爾需要加班趕進度，甚至下班後偶爾會收到急訊，你對加班的接受度如何？',
              '別講「我最愛加班（顯得效率差）」也別講「6 點一到手機關機（直接出局）」！強調「重視效率優先＋關鍵衝刺願扛責」！',
              '我不太喜歡加班耶，平常希望能準時下班顧生活品質，不過如果加班費給夠的話偶爾可以配合。',
              /效率|優先級|衝刺|責任|提前|溝通|產出/,
              '表達「平時靠高效率與提前規劃控時程，關鍵上線衝刺期願彈性配合扛責任」的成熟態度',
              '我的原則是「把事情做好優先，而不是比誰待得晚」。平常我習慣提早把風險拆解完，在工時內高效率交付；但如果遇到產品大上線或緊急突發狀況，我完全願意彈性配合把戰局守住，事後再一起復盤優化流程減少無效加班。',
              '我把工作看成「成果導向」而非「工時導向」：日常我會透過明確的優先級排程與提前對齊，確保八成以上工作在正常時間高品質完成；但面對季度大檔期或突發危機，我具備高度當責意識，一定會陪團隊衝過終點線。我也很好奇團隊目前衝刺期大概的頻率是多少？',
              '「如果你已經規劃好週末出遊，週五晚上 8 點突然發生大客戶緊急狀況，你怎麼取捨？」'
            ),
            q(
              'jg11', '⭐ 熱門', '同時面多家怎麼誠實回', 'zh-TW',
              '你目前還有在面試其他公司嗎？進行到哪個階段？如果同時拿到 Offer 你怎麼選？',
              '誠實說有在看 2–3 家相關領域（展現市場價值），但立刻拉回「貴公司是我的第一志願＋具體理由」！',
              '有啊，我同時投了十幾家，目前拿到兩個 Offer 還在比薪水看誰開比較高我就去哪裡。',
              /志願|首選|成長|團隊|產品|方向|舞台|含金量/,
              '展現你有市場搶手度但不拿薪水威脅，清楚點出挑選 Offer 的三個專業標準並把貴公司放首位',
              '有的，目前還有在聊兩家同領域的機會，其中一家正進入二面。不過我挑下一份工作最看重的是「專案含金量、主管風格與產品成長空間」，這三點貴公司都是我名單裡的第一志願，所以如果有好消息我會最優先考慮這裡。',
              '我對這次轉職很認真，目前同步有兩家性質相近的機會在推進中，這樣能幫我更客觀確認市場定位。但我最終決定不會只看單一條件，而是看「團隊做事節奏、我能創造的實質影響力、以及長期發展舞台」。今天聊下來貴團隊完全切中我的核心期待，確實是我的首選。',
              '「聽起來另一家已經快發 Offer 了，如果我們內部流程還需要兩週核薪，你等得了嗎？」'
            ),
            q(
              'jg12', '💀 魔王題', '面對極端微觀管理主管', 'zh-TW',
              '如果你進來後發現你的直屬主管管非常細、什麼事都要過目，甚至常推翻你辛辛苦苦做的提案，你會怎麼跟他共事？',
              '展現高情商向上管理：把「管太細」解讀為「主管對品質標準高或缺乏安全感」，用「主動同步節點」換信任！',
              '如果主管管太細我會覺得不被信任、壓力很大，可能會直接跟他反應請他給我多一點發揮空間。',
              /同步|標準|早期|對齊|草案|向上|前置|節點/,
              '點出具體解法：「提早在 20% 階段就拿大綱對齊標準 → 主動固定回報進度 → 用準時零出錯建立信任後自然放權」',
              '主管管得細通常背後只有兩個原因：背的風險很大，或是還在建立對新人的信任。我不會覺得受挫，反而會在動手前先拿 20% 草案跟他對齊標準，並主動定期回報進度；當他發現我交出去的東西都能讓他放心時，通常很快就會開始授權了。',
              '我很擅長「主動向上管理」：遇到高標準或管控細的主管，與其做完 100% 被全盤推翻，我會把確認節點大幅前置——先花 10 分鐘對齊目標與紅線，30% 時確認方向，並養成在主管開口問之前就主動同步進度與風險的習慣。用幾次零意外的交付累積信任資產後，自主空間自然就出來了。',
              '「如果就算你前置對齊了，主管隔天還是突然改變心意全推翻，你怎麼調適情緒？」'
            ),
            q(
              'jg13', '🔥 必考', '你怎麼看 AI 取代你的工作', 'zh-TW',
              '現在 AI 進步這麼快，你覺得你應徵的這個職位三年後會被 AI 取代嗎？你平常怎麼用 AI 幫自己提效？',
              '絕不說「AI 沒辦法取代人的溫度（太空泛）」！具體講「把 60% 重複執行交給 AI，我負責定義問題與為商業結果負責」！',
              '我覺得 AI 還是取代不了人類的創意跟溫度啦，我平常偶爾會用它查資料跟寫信，應該不用太擔心。',
              /流程|省下|判斷|定義|驗證|自動化|產出/,
              '舉出 1 個你實際用 AI 提效的工作流案例＋明確說出「AI 做初稿、我扛商業決策與品質驗收」',
              '我認為會被淘汰的不是這個職位，而是「只做重複執行、不用 AI 的人」。我平常已經把資料彙整、初稿整理和競品摘要交給 AI 加速，每週幫自己省下至少 4–5 小時，把時間拿來做真正需要商業判斷、跨部門談判和為最終結果負責的事。',
              '我覺得未來三年不會是 AI 取代人，而是「會駕馭 AI 工作流的人取代傳統做法」。我自己的原則是讓 AI 扛下 70% 的資料整理、模板初稿與多方案發想，我自己專注在最難被替代的三件事：拆解模糊商業問題、串聯跨部門共識、以及嚴格查核產出並對最終指標負責。',
              '「講一個具體例子：你上次用 AI 協助工作時，它出過什麼錯？你是怎麼抓出來的？」'
            ),
            q(
              'jg14', '⭐ 熱門', '被問到完全不會的專業題', 'zh-TW',
              '（模擬現場突襲）如果等一下技術／專業主管問了一個你完全沒聽過的專有名詞或工具，你現場會怎麼反應？',
              '絕對不要硬掰裝懂！用「誠實承認未知 → 連結相似經驗推論 → 說明你怎麼在 24 小時內查證補齊」直接反加分！',
              '我會先試著猜猜看大概的意思盡量講一點東西出來，不要冷場讓面試官覺得我什麼都不會。',
              /誠實|不裝懂|類似|邏輯|查證|拆解|補齊/,
              '示範「不硬掰、先坦白沒用過 → 用相近底層原理推演 → 展現快速查證落地能力」的真實應對',
              '我絕對不會現場硬掰裝懂，因為專業主管一眼就能看穿。我會坦白說「這個特定工具我目前還沒實際操作過」，接著立刻補充我用過的類似概念工具與我的推論邏輯，並說明如果進來需要用到，我會用什麼方式在兩天內上手驗證。',
              '面對未知領域我堅持三步原則：第一，大方誠實承認目前沒接觸過該特定名詞，絕不浪費面試官時間硬掰；第二，展現底層遷移能力，說明我熟悉哪個相近概念並嘗試從第一性原理推估它的作用；第三，請教主管該工具在團隊裡的應用場景，面試後立刻查資料並寫在感謝信裡補充，把失分變加分！',
              '「好，那如果主管回你『沒用過這工具可能上手會太慢』，你怎麼當場說服他？」'
            ),
            q(
              'jg15', '⭐ 熱門', '從大公司跳小公司／或小跳大', 'zh-TW',
              '你原本待的公司規模跟我們很不一樣，你不怕進來後不適應我們這裡的節奏或制度嗎？',
              '大跳小強調「願意捲袖子從 0 到 1 扛全責」；小跳大強調「渴望把實戰野戰力升級成規模化系統影響力」！',
              '我覺得大公司小公司各有優缺點啦，我都還蠻能適應的，反正進去跟著大家做就好。',
              /資源|落地|制度|彈性|影響力|調整|規模/,
              '點出你清楚兩邊真實落差（資源多寡 vs 決策速度），並拿出你曾經適應變化的具體實例！',
              '我很清楚兩邊最大的差別在於「資源分工」跟「決策速度」。我過去不只習慣在既定流程裡做事，也很喜歡自己捲起袖子找解法把事情推落地。我已經做好心理準備，很期待把過去學到的好方法帶進來，同時享受這裡更直接的成就感。',
              '這點我在投遞前認真評估過：大組織強在系統與資源，小團隊強在決策快、每人影響力直接可見。我過去既有跨部門照章協作的紀律，也有在資源有限下靠自己拼出 MVP 的經驗；這兩種肌肉我都練過，所以我來這裡不是為了逃避原環境，而是主動選擇現階段最適合我發揮的舞台。',
              '「講一次你在完全沒有 SOP、沒有人教的情況下，怎麼把一件全新任務做出來的經驗？」'
            ),
            q(
              'jg16', '⭐ 熱門', '你最大的優勢與盲點組合', 'zh-TW',
              '如果你前一位主管現在坐在我旁邊，他會用哪一句話誇獎你？又會吐槽你哪一個改進空間？',
              '優點要有「第三方證據感（別人最常找你救火的事）」；缺點要真實無害＋已經有具體解法！',
              '他應該會誇我人很好、交辦的事都會做完；缺點的話可能是我太容易緊張、有時候會想太多。',
              /具體|數據|救火|細節|修正|節奏|提前|穩定度|盲點|同步/,
              '用具體行為取代「人很好／想太多」：優點＝解決什麼難題；盲點＝真實小習慣＋你現在怎麼克制它',
              '前主管最常誇我的是「交給你的事不用一直盯，最後都會穩穩落地」，尤其跨部門最卡的案子常找我收尾。至於他吐槽我的點，是前期我太愛自己先把細節做到 100 分才回報，現在我已經改成 24 小時內先丟初版對齊，溝通快了很多。',
              '如果問我前主管，他應該會說我的強項是「把混亂專案拉回正軌的執行穩定度」，先前兩個瀕臨延期的專案都是交給我重排節點才準時收尾。他提醒過我最大的盲點則是「太習慣自己扛、不太敢提早求援」，這一年我刻意練習在卡關超過 4 小時就帶著兩個選項主動同步，團隊合作順暢非常多。',
              '「既然前主管這麼信任你，當初你提離職的時候他沒有極力挽留嗎？」'
            ),
            q(
              'jg17', '⭐ 熱門', '3 到 5 年職涯規劃', 'zh-TW',
              '你對自己未來 3 到 5 年的職涯規劃是什麼？會想走管理職還是專業深耕路線？',
              '把你的 3 年規劃跟「這家公司未來 3 年的業務需要」綁在一起，別說「我想存錢去創業／出國唸書」！',
              '其實現在變化這麼快我還沒想那麼遠，可能先存點錢，以後有機會的話想自己接案或創業吧。',
              /第一年|三年|深耕|影響力|團隊|專精|貢獻/,
              '分成「第 1 年站穩產出 → 第 2–3 年扛關鍵專案／帶新人 → 長期依團隊需求深耕或管理」',
              '我把未來 3–5 年切得很務實：第 1 年全力把這個職位的核心指標做到團隊前段；第 2–3 年希望能主導更複雜的跨部門專案並把經驗複製給新人；長期而言無論是走資深專家還是帶小團隊，我都希望能留在有成長空間的舞台一起把餅做大。',
              '我的規劃是「先做深、再做廣」：短期 1 年內快速成為團隊最可靠的即戰力，把核心業務指標拉起來；中期 2–3 年從單點執行進階到系統規劃，能獨立扛下整條產品線或輔導新進夥伴；長期 5 年則視團隊擴張需求，不論擔任資深技術／專業架構角色或管理職，目標都是成為公司能解決關鍵難題的核心戰力。',
              '「如果這職位三年內都沒有管理職缺開出來，只能一直深耕專業執行，你能接受嗎？」'
            ),
            q(
              'jg18', '💀 魔王題', '被質疑太貴或資歷過高', 'zh-TW',
              '老實說你的資歷跟期望薪資對這個職位來說有點偏高，我們擔心你進來大材小用、做沒多久就覺得無聊，你怎麼看？',
              '消除主管兩大恐懼（①怕你留不久、②怕你眼高手低叫不動），把「資歷高」轉成「幫團隊省下試錯成本」！',
              '不會啦我不會大材小用，如果薪水真的超出預算的話我可以再降一點沒關係，我很喜歡你們公司。',
              /試錯|縮短|落地|動手|產值|成本|價值/,
              '不要立刻降價求全！強調「我喜歡親自動手落地＋能幫團隊少走半年冤枉路，整體投資報酬率反而更高」',
              '我很能理解您的考量。我並不覺得大材小用，因為我本身就是喜歡親自動手把事情做出成果的人，不會只停在紙上談兵。對團隊來說，找一個進來免摸索、能幫團隊避開前人踩過的坑的人，反而能大幅省下試錯跟管理成本。',
              '謝謝您坦誠提出這個顧慮！我從兩個角度回應：第一，我非常享受一線實戰，並不排斥從基礎把系統打穩；第二，表面上我的薪資比初階人選高一點，但我能把原本需要半年磨合試錯的專案縮短到兩個月見效，還能把有效 SOP 留下來拉高整體團隊戰力——以 ROI 來看，其實對公司是最划算的投資。',
              '「如果進來後發現你的直屬主管年紀比你小、經驗比你少，你心裡真的能配合他的決策嗎？」'
            ),
            q(
              'jg19', '⭐ 熱門', '幫公司省錢或賺錢代表作', 'zh-TW',
              '如果只能挑一個你職涯到目前為止「最幫公司賺錢或省下最大成本」的戰績，請用 45 秒講給我聽！',
              '套用黃金公式：原本痛點燒多少錢／時間 → 你做了什麼具體改動 → 最後省下或賺回多少量化成果！',
              '我平常在公司都很省著花預算、也會幫忙比價找便宜廠商，幫部門省了不少雜費，主管都很稱讚我。',
              /\d+\s*(%|％|萬|千|小時|天|倍)|成本|營收|轉換|效率|流程/,
              '給出「原本花多少 → 具體做了哪個系統性優化 → 最後量化幫公司多賺或省下多少」',
              '前公司原本每週要花 12 小時人工整理跨平台訂單報表還常出錯。我主動研究自動化串接，花一週重新設計資料表與檢核流程，上線後把每週工時壓到 1 小時內、錯誤率歸零，等於一年幫團隊省下超過 500 小時人力成本。',
              '我最有成就感的戰績是重整客戶續約流程：當時發現舊客到期前常因沒人追蹤默默流失，於是我拉出過去 6 個月流失名單，建立「到期前 30 天自動提醒＋痛點回訪話術」。跑完一季後，續約率從 62% 拉升到 79%，在完全沒加廣告費的情況下直接替公司多留住近百萬年營收。',
              '「這個專案你推動的過程中，有沒有人反對覺得原本做法好好的幹嘛改？你怎麼推過去的？」'
            ),
            q(
              'jg20', '🔥 必考', '結尾反問面試官拿分術', 'zh-TW',
              '我們今天差不多問到這裡，最後換你——你有沒有什麼問題想問我們公司或這個團隊的？',
              '千萬別說「沒有問題」或只問「幾點下班／有沒有免費零食」！問「前 90 天成功定義」或「團隊目前最急痛點」，直接把面試變專業對談！',
              '沒有耶，剛才您介紹得很詳細了！對了想請問一下貴公司平常有補助停車費跟下午茶嗎？',
              /90|三個月|成功|痛點|挑戰|期待|目標|指標/,
              '提問聚焦在「怎麼幫團隊成功」：問前 90 天期待成果、目前最大瓶頸、或團隊高績效者的特質！',
              '謝謝您！我有兩個問題很想請教：第一，如果我順利加入，前 90 天內做出什麼具體成果，會讓您覺得「錄取這個人真是太對了」？第二，目前這個團隊這一季最想突破的關鍵瓶頸是什麼？',
              '非常感謝今天的交流，我想請教兩個幫助我更快上手的問題：第一，針對這個職位，您期待新人前 3 個月優先解決哪一個最痛的業務卡點？第二，過去在您團隊表現最出色、成長最快的夥伴，通常具備哪一項最關鍵的做事習慣？',
              '「你問得很好——那聽完我剛剛說的團隊瓶頸，如果明天你來報到，你第一步會怎麼解？」'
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
      badge: '2 大情境・14 題',
      desc: '全英文考官語音＋英文麥克風辨識！練外商行為面試（STAR 8題）與職場商務英語（6題）',
      jdPlaceholder: '(Optional) Paste English JD, e.g., APAC cross-functional teamwork, KPI presentations...',
      resumePlaceholder: '(Optional) Your achievements, e.g., 3 years in e-commerce ops; cut errors by 25%...',
      tracks: [
        {
          id: 'en_behavior',
          label: '🏢 外商面試 STAR (8題)',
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
            ),
            q(
              'eb7', '💀 魔王題', '英文談真實失敗與復盤', 'en-US',
              'Tell me about a time you failed to hit a goal or made a serious mistake at work. How did you recover?',
              'Own the mistake in 1 sentence, then spend 70% on immediate containment + the permanent guardrail you built!',
              'Actually I am very careful so I rarely make big mistakes. Once I sent an email late because my coworker forgot to send me data.',
              /own|owned|guardrail|checklist|prevent|recover|transparent|fix|flagged/i,
              'Never blame coworkers! Own the miss, explain how you contained damage fast, and name the system preventing repeats',
              'Earlier in my career, I missed a subtle regional pricing rule before a campaign launch, which threatened our margin. I flagged my manager within 15 minutes with a concrete fix, paused the affected SKU in under an hour, and built a mandatory pre-launch checklist. Across the next twelve launches, we had zero pricing errors.',
              'Situation: During a major quarterly launch, I relied on verbal sign-off for a data import and missed a formatting mismatch. Action: Rather than hiding it, I owned the error immediately, escalated transparently with two rollback options, and worked with engineering to ship a clean patch before peak traffic. Result: We protected 98% of launch revenue, and the automated validation checklist I introduced cut team rework in half.',
              '"Looking back, what was the single hardest part of owning that mistake in front of leadership?"'
            ),
            q(
              'eb8', '🔥 必考', '英文談多重急件排程', 'en-US',
              'Imagine three senior stakeholders all ping you at once with "urgent" requests due Friday. How do you prioritize in English?',
              'Show calm executive structure: Assess business impact → Clarify real deadlines → Communicate explicit trade-offs!',
              'I will try my best to work faster and stay late every night to finish all three so nobody gets unhappy.',
              /impact|trade-off|deadline|align|urgent|matrix|communicat|priorit/i,
              'Avoid burning out trying to do all three blindly—rank by business impact, confirm true cutoffs, and align trade-offs transparently',
              'I never default to just working overnight on all three. First, I clarify the real business impact and hard cutoff behind each request—often one "urgent" ask can wait 48 hours. Second, I rank by revenue or customer risk, lock the top priority, and transparently align the trade-offs with all three stakeholders right away.',
              'When everything is labeled urgent, clarity beats panic. Step one: spend ten minutes validating the true external deadline and business impact of each ask. Step two: sequence them by highest leverage and unblock any quick five-minute dependencies. Step three: send one concise status note laying out the delivery order and trade-offs—giving stakeholders a chance to re-prioritize before any deadline slips.',
              '"What if two vice presidents still disagree on whose task is #1—how do you break the tie?"'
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
      badge: '3 大考科・36 題',
      desc: '完全分科不混題！含多益口說（12題全英文）、公職國營（12題）、台灣駕照路權（12題）',
      jdPlaceholder: '（選填）想加強的考科弱點或距離考試天數...',
      resumePlaceholder: '（選填）你的目標分數，例如：多益口說衝 160、公職口試 85 分、駕照一次過...',
      tracks: [
        {
          id: 'ex_toeic',
          label: '🗣️ 英語口說衝刺 (12題)',
          role: '多益／雅思風格英語口說（原創模擬）',
          jd: '原創高頻英語口說模擬題：觀點題（60秒）、職場建議題、生活情境回應（全英文語音辨識）。',
          resume: '目標提升英文口說流暢度、結構完整度與精準商務用字。',
          questions: [
            q(
              'et1', '🔥 必考', '觀點題：遠距工作 (60s)', 'en-US',
              'Do you agree or disagree that companies should allow employees to work remotely at least two days a week? Give two clear reasons.',
              '套用 PREP：立場（1句）→ First（效率）→ Second（留才）→ 1 個具體例子！',
              'I think remote work is good because I do not like traffic jam. Also I can sleep more at home. Thank you.',
              /productivity|commut|focus|retain|talent|hybrid|output/i,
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
            ),
            q(
              'et7', '🔥 必考', '情境建議：給焦慮新人打氣', 'en-US',
              'A new teammate feels overwhelmed in their first month and worries they are falling behind. What two practical tips would you share in 45 seconds?',
              'Empathize briefly → Give 2 concrete habits (ask clarifying questions early + focus on top 2 weekly priorities)!',
              'Do not worry, everyone is busy at first. Just work harder and you will get used to it soon.',
              /normal|priorit|question|small win|feedback|mentor|clarify|step/i,
              'Combine warm empathy with 2 actionable onboarding habits instead of vague "work harder"',
              'First, I would reassure them that feeling overwhelmed in month one is completely normal—nobody expects perfection on day thirty. Second, I would suggest two habits: align with your manager every Monday on just the top two priorities, and ask clarifying questions within 30 minutes whenever you get stuck instead of struggling silently.',
              'I would start by normalizing the learning curve—every strong performer felt lost in week three. Then I would share two practical anchors: First, shrink the noise by confirming your top two deliverables with your manager each week so you celebrate real small wins. Second, adopt a 20-minute rule: research a blocker for twenty minutes, then bring two crisp questions to a teammate. That builds trust way faster than working in silence.',
              '"What if the new teammate says their manager is too busy to meet every Monday—what alternative would you suggest?"'
            ),
            q(
              'et8', '⭐ 熱門', '觀點比較：網購 vs 實體逛街', 'en-US',
              'Do you prefer shopping online or visiting physical stores? Compare both and explain your choice with specific examples.',
              'State clear preference → Give 2 contrasting reasons (convenience/price comparison vs tactile quality/experience) + 1 real example!',
              'I like online shopping because it is cheap and fast. Physical stores are too crowded and tiring.',
              /compare|convenien|review|quality|fit|example|whereas|hybrid/i,
              'Balance clear stance with sharp comparison vocabulary ("whereas / on the other hand") and a concrete example',
              'Overall I prefer online shopping for everyday essentials because comparing prices and reading verified reviews takes seconds—plus doorstep delivery saves hours each week. However, for shoes or formal jackets, I still visit physical stores to check fit and fabric quality firsthand. Combining both gives me the best of speed and certainty.',
              'I lean strongly toward online shopping for roughly 80% of my purchases, mainly for transparent price comparison and time savings. For example, reordering household items or tech accessories takes two minutes online versus an hour in traffic. That said, physical stores still win for high-ticket items where fit, texture, and immediate expert advice matter—so I treat retail as an experience and e-commerce as efficiency.',
              '"With instant delivery growing so fast, what do you think traditional brick-and-mortar malls must do to survive?"'
            ),
            q(
              'et9', '💀 魔王題', '圖表口說：解讀團隊業績趨勢', 'en-US',
              'Imagine a chart showing online sales jumped 40% in Q4 while in-store traffic dropped 15%. Summarize the trend and propose one next step in 45 seconds.',
              'Headline trend (1 sentence) → Likely driver → 1 concrete business action!',
              'Online sales went up forty percent and store went down fifteen percent. Maybe we should do more online.',
              /trend|shift|channel|driver|recommend|invest|bundle|pickup/i,
              'Interpret WHY the shift happened and recommend 1 concrete omnichannel action (e.g., buy-online-pickup-in-store)',
              'The headline trend is a clear customer shift toward digital convenience: online revenue surged 40% in Q4, offsetting a 15% dip in physical foot traffic. Rather than abandoning our stores, I recommend launching a "buy online, pick up in-store" perk with a small in-store coupon—turning online momentum back into retail cross-selling.',
              'This chart highlights a classic channel migration: digital demand accelerated by 40% while traditional foot traffic declined 15% over the same quarter. To capture the full upside, we should shift 20% of ad spend toward our highest-converting online categories while repurposing physical locations as fast pickup and experience hubs, boosting both margins and repeat visits.',
              '"What additional piece of data would you ask the analytics team for before cutting physical store hours?"'
            ),
            q(
              'et10', '🔥 必考', '客服危機：飯店／服務客訴處理', 'en-US',
              'You work at a boutique hotel front desk. A guest arrives tired at midnight, and their booked room type is accidentally unavailable. Handle it smoothly in English!',
              'Apologize sincerely → Offer an immediate upgrade/alternative + tangible goodwill perk (free breakfast/voucher) → Confirm comfort!',
              'Sorry, our system had an error so your room is full. You can only stay in a smaller room tonight.',
              /apolog|upgrade|complimentary|breakfast|comfort|immediately|voucher|tomorrow/i,
              'Own the error warmly, provide the best available room + complimentary perk immediately, and ensure a seamless fix tomorrow',
              'I sincerely apologize for this mix-up—especially after a long journey at midnight. To make this right immediately, I have arranged our quietest available suite at no extra charge tonight, along with complimentary breakfast for your stay. Let me escort you up right away, and if you prefer your original layout tomorrow, we will handle the move effortlessly.',
              'I am truly sorry for this inconvenience—arriving late at midnight, the last thing you need is a room issue. Here is what I have ready for you right now: first, we are upgrading you to our deluxe corner room tonight at zero extra cost; second, your breakfast and late checkout are completely on us. May I help carry your luggage up so you can rest right away?',
              '"What if the hotel is 100% sold out with zero spare rooms anywhere in the building—what is your exact fallback plan?"'
            ),
            q(
              'et11', '⭐ 熱門', '介紹一個你每天用的效率工具', 'en-US',
              'Describe one digital app or tool you use every week that saves you significant time. Explain how it works and why you recommend it.',
              'Name the tool → Describe the specific pain before → Explain 2 ways you use it → Quantify time saved!',
              'I use LINE and Google every day because they are very convenient for chatting with friends and searching things.',
              /save|workflow|organize|automate|before|hours|recommend|habit/i,
              'Pick a specific productivity workflow and quantify how many hours or headaches it saves each week',
              'One tool I rely on every week is Notion to organize both work tasks and personal goals in one searchable workspace. Before using it, my notes were scattered across sticky papers and chat threads. Now I keep reusable checklists and meeting templates there, which easily saves me three hours every week and keeps zero deadlines slipping.',
              'My go-to productivity tool is a calendar time-blocking workflow paired with voice notes. Previously, context switching between messages and half-finished tasks drained half my afternoon. Now I capture rough ideas by voice during my commute and batch similar tasks into 60-minute focus blocks—cutting daily rework and saving roughly five hours every single week.',
              '"If that app suddenly shut down tomorrow, how easily could you migrate all your data to another platform?"'
            ),
            q(
              'et12', '⭐ 熱門', '職場提案：有限預算辦團隊聚會', 'en-US',
              'Your company gives you a modest budget of NT$500 per person to plan a team-building event for 15 colleagues with mixed ages. Pitch your idea in 45 seconds!',
              'Respect the NT$500 budget → Make it inclusive for introverts & all ages → Highlight why it builds real bonding!',
              'Let us go to KTV or drink beer together because it is fun and everyone likes singing.',
              /inclusive|hands-on|workshop|board-game|vegetarian|dietary|mixer|bonding|icebreaker/i,
              'Design an inclusive, budget-friendly activity (e.g., cooking/board-game afternoon tea) that works for all ages and introverts',
              'With NT$500 per person for fifteen diverse teammates, I propose a relaxed board-game and gourmet afternoon tea mixer right near the office. Unlike late-night drinking, it fits every age group and lets quieter colleagues bond naturally over cooperative games. We can allocate NT$300 for curated snacks with vegetarian options and NT$200 for venue and small fun prizes.',
              'To maximize bonding within NT$500 per head, inclusivity is key. I pitch a 2-hour hands-on DIY bubble-tea or pizza-making workshop during Friday afternoon work hours so parents do not lose family evenings. Roughly NT$350 covers ingredients and dietary-friendly snacks, and NT$150 covers team mini-challenges—giving mixed-age colleagues an easy, memorable icebreaker under budget.',
              '"What if three teammates say they prefer just receiving NT$500 cash instead of attending any event?"'
            )
          ]
        },
        {
          id: 'ex_civil',
          label: '🏛️ 公職／國營口試 (12題)',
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
            ),
            q(
              'ecv7', '💀 魔王題', '新政策上路遭網民炎上', 'zh-TW',
              '你負責的新便民政策剛上線，因為系統操作不直覺，PTT 跟 Threads 突然湧現大量負評罵政府擾民，長官要你今天提出危機處理方案！',
              '黃金 4 步：不硬拗刪除留言 → 快速盤點 3 大痛點 → 公開承認並發白話圖卡懶人包 → 公布改善時程表！',
              '網民本來就愛罵，我們規定都寫在官網公告裡了，請公關室發個新聞稿澄清請大家看清楚說明就好。',
              /傾聽|圖卡|懶人包|時程|系統|修正|透明|痛點/,
              '展現現代公關素養：「蒐集真實卡點 → 誠懇回應不刪評 → 立刻出白話教學圖卡＋公布修復時間表」',
              '面對網路炎上千萬不能發官腔澄清文硬拗。第一步，先花 1 小時彙整網友最常卡住的前三大操作痛點；第二步，請資訊單位評估最快修復時程；第三步，今天先發一張一看就懂的白話教學圖卡，誠懇感謝民眾回饋並公開改善進度表，把危機轉成展現效率的機會。',
              '公部門危機公關的核心是「快、誠、解」：首先絕不刪評或指責民眾沒看公告，立即成立跨科彙整輿情，把情緒性批評與真實系統 Bug 分開；其次 4 小時內產出高可讀性圖解懶人包與客服 Q&A，解決當下燃眉之急；最後協調廠商排定明確修復上線日並主動對外公告，用透明行動贏回信任。',
              '「如果這系統外包廠商說修改介面需要追加預算、最快下個月才能改，這中間一個月怎麼撐過去？」'
            ),
            q(
              'ecv8', '🔥 必考', '年度預算被砍一半怎麼排', 'zh-TW',
              '立法院或上級突然刪減你業務單位 40% 的年度預算，但服務民眾的項目不能停擺，你怎麼重新分配資源？',
              '守住「法定必辦＋安全弱勢核心業務」→ 停辦低效益煙火式宣導 → 用數位化與跨機關共享降本！',
              '預算被砍就只好每個項目都平均打六折，如果品質變差或停辦，民眾抱怨再跟他們說是預算不夠。',
              /優先|核心|弱勢|安全|數位|效益|整合|跨機關/,
              '切忌「齊頭式全部打六折」！按「民生安全＞法定弱勢＞一般宣導」排優先級，砍掉虛華項目保住底線',
              '絕不能所有業務齊頭式打六折，那樣會讓每件事都做不好。我會先做「影響盤點」：涉及公共安全、弱勢補助與法定必辦項目 100% 優先保留；接著把效益低的實體印製與煙火活動轉為低成本數位宣導，並主動找友軍科室合併採購共享資源，讓有限公帑花在刀口上。',
              '面對預算緊縮我採「零基檢視、保底提效」三原則：第一，守住紅線——攸關安全防護與弱勢權益的剛性服務絕不縮水；第二，砍低效支出——檢討過去流於形式的紙本印刷與一次性活動，改以數位自動化與社群溝通替代；第三，橫向整合——跨局處共用場地與宣導資源，並把數據評估呈報長官作為未來爭取預算的依據。',
              '「如果被砍掉的剛好是某個地方團體行之有年的補助活動，他們跑來抗議你怎麼溝通？」'
            ),
            q(
              'ecv9', '🔥 必考', '高齡長輩數位落差服務', 'zh-TW',
              '機關全面推行線上申辦無紙化，但很多阿公阿嬤不會用手機註冊，在現場急得快哭出來，你要怎麼兼顧數位政策與長輩權益？',
              '堅守「數位優先但不排除實體」！提供現場愛心櫃檯代填、大字體紙本指引、志工陪辦，不讓長輩被制度拋下！',
              '現在上面規定要推無紙化衝線上使用率，我會請長輩回家叫兒子孫子幫忙用手機申請再來。',
              /實體|志工|代填|雙軌|同理|大字|無障礙|引導/,
              '核心概念是「雙軌並行＋現場友善協助（志工引導／保留愛心櫃檯）」，數位化是為了便民不是刁民！',
              '數位化的本質是便民，絕不能變成刁難長輩的高牆。現場我會先安撫長輩別急，直接帶到高齡友善櫃檯由同仁或志工一對一協助操作或代為鍵入；同時在制度面建議保留「實體紙本＋線上雙軌」與超清楚大字版圖解，讓數位跟溫暖並行。',
              '我認為優質公共服務必須做到「數位加速、實體兜底」：第一，現場立刻啟動溫暖接手，由櫃檯或培訓志工協助長輩一步步完成登錄，絕不一句「叫家人幫你用」就打發；第二，優化工具，建議線上系統增加大字體、語音提示與簡易身分驗證；第三，定期與里長、社區關懷據點合作巡迴教學，真正消弭數位落差。',
              '「但如果上級長官只看『線上申辦達成率 KPI』，怪你幫民眾走紙本拉低分數怎麼辦？」'
            ),
            q(
              'ecv10', '⭐ 熱門', '外包廠商施工／交付延宕', 'zh-TW',
              '你承辦的公共工程或系統外包案，廠商眼看下週到期卻只做了一半、還開口求情說最近缺工希望能通融展延不罰款，你怎麼處理？',
              '一切「依採購契約與客觀佐證辦理」：不可抗力需提書面證明審核；非不可抗力則依約計罰逾期違約金＋催告趕工！',
              '最近台灣確實大缺工廠商也很辛苦，只要他們答應下個月一定交出來，我就先口頭通融展延免得鬧翻。',
              /契約|書面|佐證|不可抗力|違約金|查核|催告|依法/,
              '點出政府採購鐵則：「絕不口頭通融！須依契約檢視是否屬不可抗力書面事證，否則必依約計罰並要求趕工計畫」',
              '政府採購案絕對不能口頭通融，否則會觸犯圖利紅線！我會先正式發函催告，要求廠商在 3 天內提交具體趕工計畫與里程碑；至於申請展延免罰，必須完全依契約規定檢附客觀不可抗力證明文件送審，若屬廠商自身管理疏失，就必須依法計罰逾期違約金。',
              '處理履約延宕必守「依約行政、證據保全、確保交付」三原則：第一，即刻召開履約檢討會並作成書面紀錄，盤點剩餘工項與關鍵瓶頸；第二，嚴格區分延誤原因——非屬契約明定之不可抗力或機關責任者，絕不私下免除逾期違約金，以維法紀與公平；第三，啟動每週查核機制，同時預先評估備援方案以防廠商惡意解約影響民眾權益。',
              '「如果廠商威脅說『你們要罰款我就直接擺爛不做了』，這爛攤子你怎麼收尾？」'
            ),
            q(
              'ecv11', '⭐ 熱門', '發現資深同仁怠惰或違規', 'zh-TW',
              '剛報到不久，發現旁邊一位資深學長經常把緊急案件壓著不處理、甚至私下叫民眾補一堆不必要的證明，你會管還是裝沒看到？',
              '不當場起衝突也不當冷漠共犯！先確認法規是否真有誤差 → 委婉請教／主動分擔或透過標準化表單改善 → 涉及重大違法損害民眾權益則依體制呈報主管！',
              '他是資深學長我只是新人，多一事不如少一事，只要別影響到我自己的案子我就裝作沒看到。',
              /民眾權益|法規|溝通|標準|主管|委婉|確認|程序/,
              '區分「習慣差異」與「損害民眾權益／違法紅線」：先客觀確認法規、友善溝通，觸及違法底線必循正當管道反映',
              '我會先冷靜區分狀況，不直接指責衝突也不當冷漠共犯。第一步先自己核對最新法規，確認不是我看錯舊規定；如果只是作業習慣陳舊，我會用請教的口氣順便提供精簡後的標準清單給大家共用；但若明顯故意刁難民眾或涉及違法怠職，為了守住機關聲譽與民眾權益，我會私下客觀整理事實向主管反映。',
              '面對資深同仁不當作為需要「智慧溝通＋堅守公義」：首先查證法條依據確保客觀無誤；若屬認知落差或資訊未更新，以「剛整理好最新便民檢核表想請教前輩」的柔和方式導入正確標準，給足面子也改善流程；但若確認屬惡意拖延甚至涉及索賄違法，公務員以維護公共利益為天職，必保留事實紀錄循體制密報主管或政風處理。',
              '「如果你向主管反映後，主管私下跟那個資深學長交情很好、反而要你別多管閒事怎麼辦？」'
            ),
            q(
              'ecv12', '⭐ 熱門', '對台灣少子化或淨零政策看法', 'zh-TW',
              '請以未來公職／國營人員的視角，談談你對台灣「超高齡少子化」或「2050 淨零轉型」的觀察，第一線人員能做什麼貢獻？',
              '切忌背新聞社論或罵政治！用「宏觀趨勢（1句）→ 務實挑戰 → 第一線落實的 2 個具體做法」展現政策落地力！',
              '我覺得少子化是因為房價太高、薪水太低，政府應該多發一點生育津貼就能解決這個問題。',
              /結構|跨部會|配套|落實|效率|第一線|溝通|長期/,
              '避開單一撒幣思維，展現對「配套整合＋第一線確實宣導落地＋反饋民眾真實數據」的務實公務格局',
              '以超高齡少子化為例，這不是單一發津貼就能解決的，而是托育便利性、職場彈性與長照支援的整體結構問題。身為第一線人員，我最務實的貢獻有二：第一，把複雜的補助與長照申請流程變簡單透明，讓看得到的人真的用得到；第二，系統性蒐集民眾現場卡點數據回饋給政策端，讓方案越修越貼地氣。',
              '無論超高齡社會或 2050 淨零轉型，都是橫跨數十年的結構轉型，單靠單一補助或口號難以見效，關鍵在「跨部會配套」與「最後一哩落地」。我在第一線能發揮兩個槓桿：第一，主動做好白話溝通與便民轉譯，降低民眾與中小企業申請轉型資源的門檻；第二，在日常業務落實無紙化節能與數據化回饋，讓上層政策看得到第一線最真實的執行反饋。',
              '「你提到要回饋民眾真實卡點給上層，但如果你的建議送上去半年都沒下文，你會灰心嗎？」'
            )
          ]
        },
        {
          id: 'ex_traffic',
          label: '🚗 台灣駕照路權法規 (12題)',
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
            ),
            q(
              'etr7', '🔥 必考', '閃紅燈 vs 閃黃燈路口停讓', 'zh-TW',
              '深夜開車經過路口，你的方向亮「閃光紅燈」，橫向路口亮「閃光黃燈」，這兩個燈號各代表什麼義務？誰要先讓誰？',
              '台灣駕照必考鐵律：「閃紅燈＝支道，必須『完全停車再開』讓幹道！」、「閃黃燈＝幹道，必須減速慢行注意來車！」',
              '閃紅燈跟閃黃燈都是深夜提醒大家小心而已吧，我看左右好像沒車就減速直接滑過去不用停死。',
              /完全停|完全煞停|停車再開|支道|幹道|禮讓/,
              '務必講清：「閃紅燈必須在停止線前『完全煞停確認再開』並禮讓閃黃燈幹道車」，滑過去就是違規！',
              '這兩個燈號權責差很多！亮「閃光紅燈」代表我是支道，一定要在停止線前「完全停車（輪胎停死）」確認左右無車再開，並且禮讓「閃光黃燈」的幹道車先行；如果自己是閃黃燈，雖然有優先權也要減速備煞，預防對方深夜沒停衝出來。',
              '依《道路交通標誌標線號誌設置規則》：閃光紅燈代表「停車再開（支道）」，駕駛人必須於停止線前完全煞停、左右確認安全後始得續行，且須優先禮讓幹道車；閃光黃燈代表「警告（幹道）」，須減速接近、隨時準備煞停。深夜閃燈路口肇事率極高，即使在閃黃燈端也絕不可高速直衝。',
              '「如果閃紅燈停下來後，路口轉角被違停車擋住視線看不到橫向來車，你怎麼安全起步？」'
            ),
            q(
              'etr8', '🔥 必考', '機車兩段式左轉與內側禁行', 'zh-TW',
              '騎普通重型機車（白牌）準備左轉時，什麼情況下「必須兩段式左轉」？什麼情況下可以「直接左轉」？轉彎前 30 公尺該做什麼？',
              '看兩件事：①路口有無「機慢車兩段式左轉標誌」②內側車道有無畫「禁行機車」（或三車道以上外側）！無標誌且未禁行才可提前變換內側直接左轉！',
              '反正白牌機車全部都靠最右邊待轉最安全啦，就算沒待轉牌我也直接騎到右邊停在斑馬線上等。',
              /標誌|禁行機車|30\s*公尺|方向燈|待轉區|外側/,
              '講清判斷標準：「有待轉標誌或內側禁行機車→靠右進待轉區；無標誌且無禁行→30公尺前打燈切內側直接左轉」',
              '要看路口的標誌跟標線：只要路口有設「兩段式左轉藍牌」或內側車道畫了「禁行機車」，白牌機車就必須提前 30 公尺打右轉方向燈靠右進入待轉區；如果沒掛牌且內側沒禁行機車，則可提前 30 公尺打左方向燈、確認後方來車切到內側車道直接左轉，千萬不要停在斑馬線上擋行人！',
              '白牌機車左轉判斷分兩步驟：第一，檢視路口有無「機慢車兩段式左轉」標誌及內側有無「禁行機車」標字，兩者有其一即應行駛外側車道並於路口進入待轉區完成兩段式左轉；第二，若皆無限制（如兩線道未禁行），則應於路口前 30 公尺起開啟左轉方向燈、擺頭確認死角後切入內側車道，禮讓對向直行車再左轉，切忌從最外側鬼切直接左轉！',
              '「如果你準備進待轉區，發現待轉區格子已經塞滿機車完全停不進去，你該停在哪裡才不會違規或被撞？」'
            ),
            q(
              'etr9', '💀 魔王題', '大雨水漂與夜間起霧燈光', 'zh-TW',
              '下大雨開高速公路突然壓過積水感覺方向盤變輕打滑（水漂效應），當下可以猛踩煞車或急轉方向盤嗎？正確保命動作是什麼？',
              '千萬不可急煞或急打方向盤（會瞬間甩尾翻車）！口訣：「鬆開油門 → 雙手握穩方向盤保持直行 → 讓輪胎自然重獲抓地力」！',
              '遇到打滑我會立刻重踩煞車把速度降下來，然後趕快往旁邊車道轉方向盤閃開積水。',
              /鬆開油門|鬆油門|不.*急煞|握穩|直行|抓地力|霧燈/,
              '保命動作：「絕對不急煞、不急打方向盤！立刻鬆油門＋雙手穩握方向盤直行等輪胎恢復抓地力」',
              '遇到水漂打滑絕對不能猛踩煞車或急轉方向盤，那會讓車子直接失控甩尾！正確保命動作是立刻「鬆開油門」、雙手牢牢握穩方向盤維持直線滑行，讓車速自然降下來、輪胎重新咬住路面抓地力後再緩慢控制；另外大雨能見度差一定要開頭燈（起大霧才開霧燈）並拉大安全車距。',
              '水漂現象是因為輪胎排水不及浮在水膜上失去摩擦力，此時重煞或急轉必釀翻車甩尾。正確處置三步驟：第一，立即收油門、切忌踩死煞車；第二，雙手穩握方向盤保持原本直行方向，靜待 1–2 秒輪胎重新接獲抓地力；第三，平時定期檢查胎紋深度（法定至少 1.6mm，建議低於 2.5mm 即換）並於雨天降速至 70–80km/h、開啟大燈提高辨識度。',
              '「那請問台灣法規下，大晴天晚上沒下雨沒起霧時，可以把『霧燈』當大燈開著炫嗎？會被罰多少？」'
            ),
            q(
              'etr10', '⭐ 熱門', '山路會車與長下坡煞車失靈', 'zh-TW',
              '開窄山路遇到對向來車會車時，靠山壁的車跟靠懸崖（山谷）的車誰要讓誰？另外下長陡坡怎麼避免煞車過熱失靈？',
              '台灣法規口訣：「上坡車與下坡車相遇→下坡讓上坡」、「靠山壁車讓靠懸崖車（讓外側車先過免墜谷）」、「長下坡必打低速檔用引擎煞車」！',
              '上坡車比較好開應該讓下坡車先衝下來吧？下長坡就一路踩著煞車慢慢滑最安全！',
              /低速檔|引擎煞車|下坡.*上坡|山壁.*懸崖|山谷|過熱/,
              '牢記山路三鐵則：「下坡車讓上坡車」、「靠山壁讓靠懸崖車」、「長下坡切低速檔（L/S/M）用引擎煞車避免煞車皮過熱失效」！',
              '山路會車有兩個保命規則：第一，「下坡車要禮讓上坡車」；第二，如果是單行狹窄山路，「靠山壁的車要禮讓靠懸崖（山谷）的車」，因為靠山壁停等比較安全不會墜谷。至於開長下坡，千萬不要一路踩死煞車皮避免過熱失靈，一定要切換到低速檔善用「引擎煞車」減速！',
              '依《道路交通安全規則》第 100 條山路會車規範：一、峻狹坡路交會時，「下坡車應禮讓上坡車先行」；二、路幅狹窄時，「靠山壁車輛應禮讓道路外緣（懸崖側）車輛先行」，保障高風險側安全；三、行駛長陡下坡應切換至低速檔（如 L 檔、2 檔或手自排降檔）利用引擎阻力輔助減速，搭配間歇點煞，嚴防煞車油沸騰氣鎖導致煞車完全失靈。',
              '「如果下長坡途中真的不幸踩下煞車發現軟掉失靈了，除了降檔之外還能怎麼把車停下來？」'
            ),
            q(
              'etr11', '⭐ 熱門', '高速公路安全車距與變換車道', 'zh-TW',
              '在國道高速公路以時速 100 公里行駛，小型車法定安全車距至少要留幾公尺？準備變換車道時，確認盲區的正確動作順序是什麼？',
              '小型車國道安全距離簡易公式＝「時速 ÷ 2（公尺）」！時速 100 公里至少留 50 公尺（大車則為時速 - 20 = 80 公尺），變換車道要全程打燈＋後照鏡＋擺頭看 B 柱死角！',
              '時速 100 公里大概跟前車留個兩三台車身（10 公尺）就夠反應了吧，變換車道看一眼照後鏡沒車就切過去。',
              /50\s*公尺|五十公尺|除.*2|全程.*方向燈|擺頭|死角|盲區/,
              '小型車時速 100 公里法定至少留「50 公尺」（時速÷2）；變換車道必須「先全程打方向燈 → 看後照鏡 → 擺頭確認 B 柱盲區 → 緩慢切入」！',
              '國道小型車安全車距口訣很好記就是「時速除以 2」，所以開 100 公里至少要跟前車保持 50 公尺以上（約一個白色虛線加間隔為 10 公尺，也就是至少 5 段）。變換車道時要先打方向燈且全程亮到車身完全進入車道，看後照鏡後一定要「轉頭確認 B 柱死角」，絕不可驟然急切！',
              '依台灣高速公路交通管制規則：小型車正常天候安全距離以「時速（公里）÷ 2」換算公尺，時速 100km/h 須保持至少 50 公尺（雨霧夜間應加倍）；大型車則為「時速減 20」（80 公尺）。變換車道標準 SOP 為：提前開啟方向燈 → 觀察車內外後照鏡 → 快速擺頭掃描車側盲區（防併行車）→ 平順變換車道並保持方向燈至四輪完全進入新車道，避免遭檢舉未依規定使用燈光挨罰 NT$3,000–6,000。',
              '「國道最內側的超車道，如果我已經開到最高速限 110 公里了，可以一直佔在最內線當龜車嗎？」'
            ),
            q(
              'etr12', '⭐ 熱門', '紅線／併排停車與酒駕罰則', 'zh-TW',
              '台灣馬路上很常看到臨停買便當「併排停車」，請問法規上「紅線臨停」跟「併排停車」有什麼差別？為什麼併排停車特別危險？',
              '紅線禁止臨時停車（停 1 秒都違規）；併排停車更直接把機車逼向內側快車道釀追撞死亡車禍，罰鍰 NT$2,400 且肇事常須負過失致死刑責！',
              '我只是打雙黃燈併排停個 2 分鐘買杯飲料、人就在旁邊，應該不算違規也不會害別人出事吧？',
              /2400|2,400|逼|快車道|追撞|刑責|禁止|免死金牌|因果/,
              '雙黃燈絕不是免死金牌！紅線禁臨停、併排停車直接罰 NT$2,400，且逼機車閃避進快車道釀禍車主須負刑民事重責！',
              '打雙黃燈絕對不是免死金牌！紅線規定連臨時停車都不行；「併排停車」更是台灣馬路最大殺手之一，會直接把後方機車逼往內側快車道遭汽車追撞，一旦出事就算你人不在車上也要背過失傷害或致死刑責！現行法規併排停車直接罰 NT$2,400，千萬不要為了一杯飲料害人害己。',
              '依《道路交通管理處罰條例》：第一，畫設紅線處「全日禁止臨時停車」，哪怕駕駛在車上打雙黃燈都不合法；第二，併排停車因嚴重佔用行車空間、迫使機慢車左切進入汽車快車道釀成嚴重死傷，法定一律重罰 NT$2,400（併排臨時停車也罰 NT$300–600），且實務判例中只要併排停車與後方騎士擦撞具相當因果關係，違停車主必負刑事過失責任與鉅額民事賠償。',
              '「如果真的臨時身體極度不適或車況異常急需停靠路邊，怎麼找合法安全處避免變成併排殺手？」'
            )
          ]
        }
      ]
    }
  };

  global.TwQuestionBank = BANK;
})(window);

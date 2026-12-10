# 面試防雷考官 v6｜商業變現與上線操作指南

## 1. 你的線上產品網址（支援 11 個專屬推廣分流落地頁！）
- 主站網址：`https://edisonraywu.github.io/tw-mock-interviewer/`
- **發 Threads / Dcard 必用的專屬落地頁連結（進來標題與題庫直接對應受眾！）**：
  - 104 轉職版（20 題）：`https://edisonraywu.github.io/tw-mock-interviewer/?track=job_general`
  - 科技業 PM 版：`https://edisonraywu.github.io/tw-mock-interviewer/?track=job_pm`
  - 軟體工程師版：`https://edisonraywu.github.io/tw-mock-interviewer/?track=job_eng`
  - 行銷／業務版：`https://edisonraywu.github.io/tw-mock-interviewer/?track=job_mkt`
  - 外商英文 STAR 版：`https://edisonraywu.github.io/tw-mock-interviewer/?track=en_behavior`
  - 多益／外商英語口說版（12 題）：`https://edisonraywu.github.io/tw-mock-interviewer/?track=ex_toeic`
  - 公職／國營口試版（12 題）：`https://edisonraywu.github.io/tw-mock-interviewer/?track=ex_civil`
  - 台灣駕照路權法規版（12 題）：`https://edisonraywu.github.io/tw-mock-interviewer/?track=ex_traffic`
  - 研究所推甄版：`https://edisonraywu.github.io/tw-mock-interviewer/?track=ac_grad`
  - 教師甄試口試版：`https://edisonraywu.github.io/tw-mock-interviewer/?track=ac_teacher`

---

## 2. 怎麼收錢與發「Pro 早鳥 NT$399 解鎖序號」？
1. **換上你的收款連結**：打開 `engine.js` 第 28 行的 `checkoutUrl`（目前先連到 `@easylazydept` Threads 私訊），未來在 Portaly / 賣貨便 / 綠界建好「NT$399 買斷商品」後把網址貼過去即可。
2. **站長自測與首批通用解鎖碼**（直接點右上角「👑 解鎖 Pro」輸入即可開通）：
   - `VIP2026`、`SHENGSHI-PRO`、`EARLY399`
3. **發給每位買家專屬獨立序號（免後端資料庫！）**：
   在本機 PowerShell 執行這行就能一次生出 20 組合法獨立序號（格式 `SS-XXXX-CC`）：
   ```powershell
   node -e "for(let i=0;i<20;i++){const b=Math.random().toString(36).slice(2,6).toUpperCase().padEnd(4,'9');let s=17;for(const c of b)s=(s*31+c.charCodeAt(0))%97;console.log('SS-'+b+'-'+String(s).padStart(2,'0'))}"
   ```

---

## 3. 5 分鐘升級「買家 0 設定・0.5 秒真 AI 考官」（幾乎 0 元成本）
1. 到 `https://console.groq.com` 免費註冊（免綁信用卡）領一把 `gsk_...` 金鑰。
2. 到 `https://dash.cloudflare.com` 建立免費 Worker，貼入本資料夾的 `proxy-worker.example.js`。
3. 在 Worker 的 Secrets 新增 `GROQ_API_KEY = 你的 gsk_...`。
4. 把 Worker 網址貼進 `engine.js` 第 21 行的 `DEFAULT_PROXY_URL` 並推送，全站所有買家從此 **0 設定就是 0.5 秒真 AI 考官**！

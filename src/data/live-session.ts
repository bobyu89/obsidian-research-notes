// 線上課（60 分鐘）投影頁用的資料。
// 流程與 course.ts 的 liveFlow 同步；文獻資料與 public/files/end-vault.zip 一致。

export const liveMeta = {
  title: "Obsidian 研究筆記課",
  subtitle: "60 分鐘線上示範課",
  motto: "這堂課看懂就好，不用跟著做。",
  takeaway: "把讀過的文獻連成一張網、排成一張表，最後從筆記組出一段文字。",
};

/** 60 分鐘總覽，對應 course.ts 的 liveFlow */
export const liveAgenda: [string, string, string][] = [
  ["開場：為什麼找不到", "研究生與老師浪費的是同一種時間", "5 分"],
  ["先看終點", "打開研究筆記終點 vault，先看三個畫面", "7 分"],
  ["Obsidian 是什麼", "病歷車比喻、和 Word／Notion 差在哪、純文字檔", "8 分"],
  ["功能一：連結", "雙中括號 [[ ]]、反向連結、關係圖", "12 分"],
  ["功能二：結構", "Properties 欄位、範本、Bases 表格", "15 分"],
  ["功能三：輸出", "交班報告比喻、從三篇筆記組出一段文字", "8 分"],
  ["收尾：實體課見", "實體課要裝的 6 樣東西、隱私紅線", "5 分"],
];

/** 終點 vault 裡的三篇真實開放取用文獻（依 PubMed 摘要整理，與 prep 頁、end-vault.zip 一致） */
export const demoPapers = [
  {
    cite: "Montero-Odasso et al., 2021",
    journal: "JAMA Network Open",
    doi: "10.1001/jamanetworkopen.2021.38911",
    design: "系統性回顧（15 份臨床指引）",
    angle: "指引怎麼說",
    finding: "至少 11 份強烈建議風險分層、步態平衡、多因子介入與運動；但臨床適用性較低（63.4%），且無病人或照顧者參與制定。",
  },
  {
    cite: "Spoon et al., 2024",
    journal: "BMJ Open Quality",
    doi: "10.1136/bmjoq-2024-003006",
    design: "系統性回顧（48 篇醫院導入研究）",
    angle: "醫院怎麼做",
    finding: "96% 用了訓練與教育，但多數未交代執行細節；每千人日跌倒率下降中位數 0.9，遵從率中位數 65%。",
  },
  {
    cite: "Xiong et al., 2024",
    journal: "BMC Geriatrics",
    doi: "10.1186/s12877-024-04882-w",
    design: "系統性回顧與統合分析（153 篇、38 國）",
    angle: "長者怎麼想",
    finding: "全球長者害怕跌倒合併盛行率 49.60%，病人群體（52.20%）高於社區居民（48.40%）。",
  },
] as const;

/** Word / Notion / Obsidian 比較 */
export const toolCompare: { cols: string[]; rows: string[][] } = {
  cols: ["面向", "Word", "Notion", "Obsidian"],
  rows: [
    ["強項", "寫長文、排版、交稿", "雲端協作、資料庫", "把讀過的筆記連起來思考"],
    ["檔案在哪", "一份份 .docx 散在資料夾", "存在廠商的雲端伺服器", "自己電腦裡的純文字 .md 檔"],
    ["跨篇關聯", "要自己翻資料夾或全文搜尋", "要另外建資料庫關聯", "打 [[ ]] 就連起來，反向自動收"],
    ["離線與長久", "離線可用，格式較重", "高度依賴網路與帳號", "完全離線，純文字幾十年都打得開"],
    ["和 AI 協作", "貼來貼去，容易斷脈絡", "內建 AI 要另付月費", "純文字最好讀，免費網頁版就能搭"],
  ],
};

/** 哪些詞值得有自己的一則概念筆記 */
export const linkWorthy: [string, string, string][] = [
  ["概念或現象", "害怕跌倒、多因子介入、導入策略", "案例導向學習、臨床推理"],
  ["評估工具／框架", "跌倒風險評估、AGREE II、ERIC", "OSCE 評量表、實習評核"],
  ["研究方法", "系統性回顧、PRISMA、GRADE", "質性訪談、德爾菲法"],
  ["人或單一事件", "通常不用（寫在欄位就好）", "指導學生代號、meeting 紀錄"],
];

/** 欄位三原則 */
export const propRules: [string, string][] = [
  ["名稱要統一", "都寫「研究設計」，不要一下寫「設計」、一下寫「方法」。"],
  ["值也要統一", "統一寫「系統性回顧」或「RCT」，不要中英文混寫。"],
  ["先少後多", "從 3 到 4 個欄位開始（類型、年份、研究設計、閱讀狀態），不夠再加。"],
];

/** 段落草稿如何從三篇文獻組裝（對照終點 vault 的寫作/段落草稿） */
export const draftAnatomy: { role: string; text: string; source: string; tone: "claim" | "cite" | "gap" }[] = [
  {
    role: "1. 主題句（自己寫）",
    text: "跌倒預防該做什麼，臨床指引的意見相當一致：",
    source: "你的判斷：先定調，不讓段落變成逐篇摘要",
    tone: "claim",
  },
  {
    role: "2. 證據一（指引）",
    text: "15 份指引中，至少 11 份強烈建議風險分層、步態與平衡評估、多因子介入、用藥評估與運動。",
    source: "[[Montero-Odasso 2021 跌倒預防臨床指引的系統性回顧]]",
    tone: "cite",
  },
  {
    role: "3. 轉折＋證據二（落地）",
    text: "問題出在落地：醫院導入後，跌倒率下降中位數只有 0.9／千人日，遵從率中位數 65%，且多數未交代導入策略怎麼執行。",
    source: "[[Spoon 2024 醫院跌倒預防的導入策略]]",
    tone: "cite",
  },
  {
    role: "4. 補充視角（病人）",
    text: "另一個容易被忽略的是長者感受：全球長者害怕跌倒盛行率約 49.6%，病人群體（52.2%）高於社區居民（48.4%）。",
    source: "[[Xiong 2024 長者害怕跌倒的盛行率與危險因子]]",
    tone: "cite",
  },
  {
    role: "5. 留給你的下一句",
    text: "如果指引一致、執行卻不穩，你的研究要補哪一塊？",
    source: "寫完必做：三個數字對回全文，確認沒有過度概括",
    tone: "gap",
  },
];

/** 實體課前 6 樣準備（對應 prep/index.astro） */
export const inpersonPrep: [string, string][] = [
  ["裝 Zotero 10", "zotero.org/download；已在用者確認升級到 10 版"],
  ["裝 Obsidian 1.14+", "建一個空的「研究筆記」vault，放在「文件」裡"],
  ["下載 ZotMax .xpi", "到 ZotMax 最新版下載即可，安裝與設定精靈現場一起跑"],
  ["放三篇有 PDF 的文獻", "用自己正在讀的最好；沒有的話用課前準備頁的三篇 DOI"],
  ["登入一個網頁版 AI", "ChatGPT、Claude、Gemini 或學校提供的都可以，免費版就行"],
  ["帶筆電與充電器", "上課會同時開 Zotero、Obsidian 與瀏覽器"],
];

/** 隱私紅線（對應 prep/index.astro） */
export const privacyRedlines: string[] = [
  "病人的任何資料，包括去掉名字的病歷與護理紀錄",
  "醫院或實習單位的內部文件",
  "別人還沒發表的稿子與審查意見",
  "以上三類，既不放進同步的 vault，也不要貼給 AI",
];

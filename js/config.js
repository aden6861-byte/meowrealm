/* =========================================================
   喵域傳說 官方網站：可替換設定
   所有對外連結都在這裡改。留空字串 "" 的項目，網站會顯示「即將開放」。
   ========================================================= */
window.SITE_CONFIG = {
  // 網站正式網址（上線後填寫，用於分享預覽與 SEO），例如 "https://meowrealm.example.com/"
  siteUrl: "https://aden6861-byte.github.io/meowrealm/",

  // 最新版本資訊
  version: "0.23.3",
  releaseDate: "2026-12-07",
  minecraft: "Java 版 1.21.1",
  loader: "Fabric",

  // 下載連結（不要放不存在的網址；檔案上傳到 GitHub Releases / 雲端硬碟後填入）
  downloads: {
    client: { url: "https://github.com/aden6861-byte/meowrealm/releases/download/v0.23.3/Meowrealm-Client-0.23.3.zip", label: "試玩包（玩家用）", file: "Meowrealm-Client-0.23.3.zip", size: "約 27 MB" },
    server: { url: "https://github.com/aden6861-byte/meowrealm/releases/download/v0.23.3/Meowrealm-Server-0.23.3.zip", label: "伺服器包（玩家自行開服）", file: "Meowrealm-Server-0.23.3.zip", size: "約 22 MB（首次開服另自動下載約 60 MB）" }
  },

  // 多人連線說明（例如伺服器位址或加入方式）。留空時只顯示「請見 Discord 公告」
  serverInfo: "",

  // 支持開發（外部支持平台，例如 Ko-fi、Buy Me a Coffee、綠界、Patreon 單次贊助頁）
  supportUrl: "https://ko-fi.com/wei_forge",

  // 社群
  community: {
    discord: "https://discord.gg/7pF2bnbAQS",
    social: "",        // 社群平台（YouTube / Facebook / Threads / 巴哈姆特等）
    socialName: "社群平台",
    bugReport: "https://github.com/aden6861-byte/meowrealm/issues/new?template=bug_report.yml",     // Bug 回報表單或 Discord 頻道連結
    suggestion: "https://github.com/aden6861-byte/meowrealm/issues/new?template=suggestion.yml",    // 玩家建議
    share: "https://github.com/aden6861-byte/meowrealm/discussions/categories/show-and-tell",         // 心得分享
    announcements: "https://github.com/aden6861-byte/meowrealm/discussions/categories/announcements"  // 開發者公告
  },

  contactEmail: ""
};

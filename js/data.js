/* =========================================================
   喵域傳說 官方網站：遊戲內容資料
   新增角色、地圖、Boss、版本時只要改這個檔案。
   內容依據模組與啟動器的設定（launcher/src/Core/GameData.cs、README.md）。
   ========================================================= */

window.GAME_DATA = {

  /* ---------- 世界觀（LORE）：分段敘事 ---------- */
  lore: [
    {
      kicker: "I · 守護者",
      title: "米奧斯陛下",
      text: "群星照耀的喵域，曾由貓皇米奧斯陛下守護。祂的爪印留在每一座聚落、每一段古老的道路上，提醒著人們：世界的光，一直有人在看守。",
      img: "img/hero/castle.webp", tone: "gold"
    },
    {
      kicker: "II · 世界的心臟",
      title: "星爐",
      text: "散佈各地的星爐，維持著森林的生機、海洋的潮汐與山脈的穩定。它們是古代文明留下的造物，也是整個世界魔力運轉的源頭。",
      img: "img/bg_nebula.webp", tone: "mana"
    },
    {
      kicker: "III · 災厄",
      title: "寂滅霧潮",
      text: "某夜，霧潮從裂隙湧出。怪物變得暴躁失控，遺跡的魔力開始失衡，星爐一座接一座地黯淡下去。為了阻止霧潮擴散，米奧斯陛下消失在災厄之中。",
      img: "img/keyart.webp", tone: "violet"
    },
    {
      kicker: "IV · 失衡",
      title: "古代文明的回聲",
      text: "沉船裡的密約、霜脊的封印、遠古城市深處沉睡的守衛……散落各地的線索都指向同一件事：古代文明早就知道霧潮的存在。",
      img: "img/bg_castle.webp", tone: "mana"
    },
    {
      kicker: "V · 你",
      title: "新的守護者",
      text: "你從偏遠的微光村出發，循著貓皇留下的爪印，重新點亮星爐、擊退霧蝕統領，走向裂隙盡頭的王座。故事，從這裡開始。",
      img: "img/shot/region0.webp", tone: "ember"
    }
  ],

  /* ---------- 遊戲特色（FEATURES） ---------- */
  features: [
    { icon: "scroll", title: "主線劇情與任務", en: "MAIN STORY",
      text: "序章到終章共 7 章主線，另有 33 個支線委託。跟著冒險手札與綠色路線導引，一步步揭開貓皇失蹤的真相。",
      img: "img/shot/quest_book.webp", imgs: ["img/shot/quest_book.webp", "img/shot/quest_hud.webp"], stat: "7 章主線 · 33 支線" },
    { icon: "compass", title: "開放世界探索", en: "OPEN WORLD",
      text: "世界以微光村為中心一圈圈向外延伸：森林、海岸、雪山、古城、荒漠，越往外走，怪物越強，風景也越壯闊。",
      img: "img/shot/region1.webp", imgs: ["img/shot/region1.webp", "img/shot/region3.webp", "img/shot/region5.webp"], stat: "8 個區域" },
    { icon: "chat", title: "NPC 與角色互動", en: "CHARACTERS",
      text: "貓耳族的居民有會眨眼、說話的手繪立繪。公會接待員、鐵匠、主廚、漁夫、轉職導師……每個人都有自己的工作與故事。",
      img: "img/shot/npc_dialog.webp", stat: "13 位專屬 NPC" },
    { icon: "skull", title: "Boss 與戰鬥機制", en: "BOSS BATTLES",
      text: "21 隻 Boss，每隻都有 3 招專屬技能與 1 招大招。每個大招的閃避方式都不一樣：躲進陽光、跳過震波、蹲下跪拜。",
      img: "img/shot/bosses.webp", stat: "21 Boss · 84 招技能" },
    { icon: "gate", title: "遺跡、地城與首領之門", en: "RUINS & GATES",
      text: "每座休息站西側都有一座惡魔符文陣。站上去 2 秒，就會被傳送到該區的首領場地，章節首領已經在那裡等著你。",
      img: "img/shot/gate_poster.webp", video: "video/gate", stat: "首領之門 · 轉職試煉場" },
    { icon: "sword", title: "裝備與角色成長", en: "PROGRESSION",
      text: "4 種主職業、9 條轉職路線、三次轉職。每件裝備都有戰力、屬性與詞條，背包旁就能看到生命、魔力、技能威力等完整數值。",
      img: "img/shot/gear_tooltip.webp", imgs: ["img/shot/gear_tooltip.webp", "img/shot/gear_status.webp"], stat: "4 職業 · 9 條路線" },
    { icon: "rune", title: "魔法與特殊能力", en: "MAGIC",
      text: "每一招都有專屬的施法法陣：隕星墜的火焰法陣、暴風雪的冰霜法陣、雷神之錘的雷光法陣。每條路線都有自己的戰鬥節奏。",
      img: "img/shot/magic_poster.webp", video: "video/magic", stat: "每次轉職解鎖新技能" },
    { icon: "star", title: "世界事件與未知秘密", en: "SECRETS",
      text: "夜裡的道路上，可能會遇到發著紫光的霧蝕菁英；某些舉動會悄悄解鎖「王國榮耀」裡的隱藏成就——你永遠不知道下一個秘密藏在哪裡。",
      img: "img/shot/event_elite.webp", stat: "80 項成就 · 隱藏成就" }
  ],

  /* ---------- 冒險世界（WORLD） ----------
     ring: 地圖上的圈層（0 = 中心）；dim: 位於其他維度（裂隙）
     locked: true 代表尚未公開，只顯示「未知區域」 */
  regions: [
    { id: 0, name: "微光村", en: "GLIMMER VILLAGE", tag: "失去光芒的聚落", levels: "安全區", chapter: "序章　失去光芒的村莊",
      color: "#FFE9A8", ring: 0, img: "img/region/0.webp", shot: "img/shot/region0.webp", shots: ["img/shot/region0.webp", "img/shot/landmark0.webp"],
      desc: "冒險的起點。公會、鐵匠、商人、轉職導師都在這裡；村口的星燈熄滅之後，怪物開始靠近村莊。", bosses: [] },
    { id: 1, name: "低語森林", en: "WHISPERING WOODS", tag: "樹木低語求救之地", levels: "Lv.1 ~ 25", chapter: "第一章　森林的求救信號",
      color: "#6FCF6A", ring: 1, img: "img/region/1.webp", shot: "img/shot/region1.webp", shots: ["img/shot/region1.webp", "img/shot/landmark1.webp"],
      desc: "星爐衰弱的古老森林，夜裡有螢火與哥布林的營火。", bosses: [10, 11, 5, 1] },
    { id: 2, name: "潮聲海岸", en: "TIDECALL COAST", tag: "沉船與海族密約沉睡的海岸", levels: "Lv.25 ~ 50", chapter: "第二章　沉船下的密約",
      color: "#5AC8E0", ring: 2, img: "img/region/2.webp", shot: "img/shot/region2.webp", shots: ["img/shot/region2.webp", "img/shot/landmark2.webp"],
      desc: "礁岩、沉船與珊瑚菇林。浪聲裡藏著幽靈船的砲聲。", bosses: [12, 13] },
    { id: 3, name: "霜脊山脈", en: "FROSTSPINE PEAKS", tag: "古老封印所在的極寒山脊", levels: "Lv.50 ~ 75", chapter: "第三章　霜脊的封印",
      color: "#9FDCFF", ring: 3, img: "img/region/3.webp", shot: "img/shot/region3.webp", shots: ["img/shot/region3.webp", "img/shot/landmark3.webp"],
      desc: "終年積雪的山脊，極光下是薩滿的祭壇與被冰封的巨像。", bosses: [14, 15, 16] },
    { id: 4, name: "遠古城市", en: "ANCIENT CITY", tag: "魔法失控的古代遺跡之城", levels: "Lv.75 ~ 110", chapter: "第四章　遺跡中的真相",
      color: "#7FA8A0", ring: 4, img: "img/region/4.webp", shot: "img/shot/region4.webp", shots: ["img/shot/region4.webp", "img/shot/landmark4.webp"],
      desc: "長滿青苔的古文明遺跡，地底有幽匿之門與沉睡的守衛。", bosses: [17, 18, 6, 2] },
    { id: 5, name: "星門荒漠", en: "STARGATE DESERT", tag: "通往裂隙的星門矗立之處", levels: "Lv.110 ~ 150", chapter: "第五章　荒漠星門",
      color: "#E0A040", ring: 5, img: "img/region/5.webp", shot: "img/shot/region5.webp", shots: ["img/shot/region5.webp", "img/shot/landmark5.webp"],
      desc: "黃沙與古老星門，龍族的營地和沙海上航行的海盜船。", bosses: [19, 20, 21, 3] },
    { id: 6, name: "寂滅裂隙", en: "THE SILENT RIFT", tag: "霧潮湧出的裂隙", levels: "Lv.150 ~ 180", chapter: "終章　裂隙中的王座",
      color: "#FF5A3A", dim: true, img: "img/region/6.webp", shot: "img/region/6.webp",
      desc: "霧潮的源頭，熔岩與虛空交錯之地。", bosses: [22, 23, 24] },
    { id: 7, name: "裂隙王座", en: "THE LOST THRONE", tag: "貓皇被困的王座", levels: "Lv.180 ~ 200", chapter: "終章　裂隙中的王座",
      color: "#D8B0FF", dim: true, img: "img/region/7.webp", shot: "img/region/7.webp",
      desc: "群星盡頭的王座。有什麼東西，正在那裡等待挑戰者。", bosses: [4] },
    { id: 8, name: "未知區域", en: "UNCHARTED", tag: "星圖尚未記載", levels: "？？？", chapter: "尚未開放",
      color: "#8a8fb3", locked: true,
      desc: "星圖的邊緣仍是一片空白。這片區域還在建造中，等它完成時，會在更新日誌中公開。", bosses: [] }
  ],

  /* ---------- Boss 圖鑑（BESTIARY） ----------
     id = 圖片編號（img/boss/<id>.webp）；region = 上面 regions 的 id
     spoiler: true 的 Boss 預設以剪影「未知存在」顯示，玩家可以自己選擇揭開 */
  bosses: [
    { id: 10, name: "凝膠女王", kind: "霧蝕統領", lv: 10, region: 1, size: "2.8 格", el: "#7CF06A",
      intro: "戴著小金冠的巨大方塊史萊姆，身體裡漂著發光的星爐碎片。",
      skills: ["凝膠跳擊", "黏液噴射", "分裂凝膠"], ult: "凝膠王國", hint: "女王越脹越大——跑得越遠越好！" },
    { id: 11, name: "哥布林百夫長", kind: "霧蝕統領", lv: 18, region: 1, size: "2.5 格", el: "#FF6A4A",
      intro: "哥布林軍隊的隊長，羽冠鐵盔、長矛與方盾。",
      skills: ["穿刺突擊", "旋槍風暴", "盾矛反擊"], ult: "戰陣槍雨", hint: "槍雨依棋盤格落下——換到沒有預警的格子！" },
    { id: 5, name: "哥布林酋長 格魯姆", kind: "章節首領", lv: 25, region: 1, size: "3.4 格", el: "#FF9A3A",
      intro: "哥布林部落的大酋長，扛著帶刺的大木棍，腰間掛著戰號角。",
      skills: ["戰錘碎地", "部族衝鋒", "戰鼓召援"], ult: "部族狂怒", hint: "大地連續震盪——每次震波來時跳起來！" },
    { id: 12, name: "巨菌領主", kind: "霧蝕統領", lv: 33, region: 2, size: "4.2 格", el: "#FF7AC8",
      intro: "會走路的巨大珊瑚菇，肩上長滿珊瑚枝，背著發光的孢子囊。",
      skills: ["菌絲鞭擊", "巨花吞噬", "毒孢散播"], ult: "萬菌花海", hint: "巨花在腳下綻放——一看到花苞就快離開！" },
    { id: 1, name: "腐朽君王", kind: "第一試煉", lv: 45, region: 1, size: "3.8 格", el: "#6FAF4A",
      intro: "被腐朽侵蝕的森林之王，樹根與荊棘纏成斷裂的王冠。",
      skills: ["腐木重擊", "根蔓囚籠", "腐化孢霧"], ult: "萬木葬界", hint: "腐化森林吞沒大地——躲進金色的林間陽光！" },
    { id: 13, name: "沉船船長", kind: "章節首領", lv: 45, region: 2, size: "3.4 格", el: "#4AE0C0",
      intro: "從沉船裡爬起來的幽靈船長，拖著生鏽的鐵錨與鐵鍊。",
      skills: ["幽海斬", "海魂炮擊", "船錨禁錮"], ult: "幽靈船難", hint: "幽藍潮汐即將掃過——抓住落下的船錨！" },
    { id: 14, name: "雪暴精靈", kind: "霧蝕統領", lv: 56, region: 3, size: "4.0 格", el: "#DDF4FF",
      intro: "霜化冰晶組成的漂浮元素，下半身是旋轉的雪之漩渦。",
      skills: ["冰晶飛刃", "寒霜旋渦", "冰刺地脈"], ult: "永凍雪域", hint: "暴風雪會凍住停下的人——一直移動！" },
    { id: 15, name: "冰霜大薩滿", kind: "霧蝕統領", lv: 65, region: 3, size: "3.0 格", el: "#7FC8FF",
      intro: "守護封印的年老大薩滿，揹著冰圖騰，手持冰凍頭骨的圖騰杖。",
      skills: ["冰霜圖騰", "寒冰巨掌", "雪狼魂召喚"], ult: "冰神祭典", hint: "冰神的光柱繞著祭壇旋轉——別被光柱掃到！" },
    { id: 16, name: "冰封魔像", kind: "章節首領", lv: 75, region: 3, size: "6.0 格", el: "#9FE0FF",
      intro: "被厚冰封住的遠古石像巨人，冰層下刻滿青色符文。",
      skills: ["冰拳震擊", "冰晶炮", "寒冰鎧甲"], ult: "絕對零度領域", hint: "核心即將釋放絕對零度——躲到冰柱後面！" },
    { id: 17, name: "遺跡守門者", kind: "霧蝕統領", lv: 85, region: 4, size: "6.0 格", el: "#C8D060",
      intro: "像一座活的城門的古代守衛，胸口是會發射光束的眼寶石。",
      skills: ["遺跡重拳", "遺跡光束", "古代齒輪陷阱"], ult: "遺跡核心啟動", hint: "核心光束掃過全場——跳過光束，最後站上金色符文！" },
    { id: 2, name: "深淵骸骨王", kind: "第二試煉", lv: 95, region: 4, size: "3.8 格", el: "#B07CFF",
      intro: "來自深淵的骸骨國王，肋骨裡燃著紫色冥火。",
      skills: ["骸骨裂爪", "死亡骨柱", "幽魂追魂"], ult: "深淵亡魂降臨", hint: "亡魂由內而外三度爆發——看準發光的環移動！" },
    { id: 18, name: "盜墓團長", kind: "霧蝕統領", lv: 98, region: 4, size: "2.8 格", el: "#E0B040",
      intro: "沙漠盜墓團的首領，兜帽下只露出發光的雙眼，雙手各持一把彎匕首。",
      skills: ["墓影雙刃", "亡墓沙牢", "黃金幽魂"], ult: "千年古墓甦醒", hint: "石棺甦醒、沙浪將至——躲到石棺後面！" },
    { id: 6, name: "遠古伏守者", kind: "稀有 Boss", lv: 110, region: 4, size: "4.5 格", el: "#3AC8D8",
      intro: "埋在遠古城市深處的盲眼守衛，胸口籠子裡困著青色的靈魂。",
      skills: ["深海重拳", "古代潮汐", "守護壁障"], ult: "深淵神殿震怒", hint: "潮汐從神殿湧出——站進發光的神殿通道！" },
    { id: 19, name: "赤鱗飛龍", kind: "霧蝕統領", lv: 120, region: 5, size: "4.0 格", el: "#FF7A3A",
      intro: "翅膀兼做前肢的赤紅飛龍，喉嚨裡透著火光。",
      skills: ["赤鱗火球", "龍翼切風", "熔火俯衝"], ult: "赤龍焚天", hint: "火柱一排排掃過大地——穿過火柱之間的空隙！" },
    { id: 20, name: "龍裔將軍", kind: "霧蝕統領", lv: 132, region: 5, size: "3.2 格", el: "#FFB040",
      intro: "流著龍血的將軍，龍槍與龍紋圓盾。",
      skills: ["龍槍裂地", "龍盾壁壘", "烈焰軍斬"], ult: "龍軍降臨", hint: "龍炎沿著裂脈放射——站在兩道裂脈之間！" },
    { id: 3, name: "寂滅古龍", kind: "第三試煉", lv: 145, region: 5, size: "7.5 格", el: "#FF4A2A",
      intro: "毀滅一切的上古巨龍，黑曜石般的鱗片間裂出熔岩紅光。",
      skills: ["赤焰吐息", "龍翼烈風", "熔岩龍爪"], ult: "天隕赤炎", hint: "熔火隕石從天而降——避開紅色的落點，最後遠離古龍！" },
    { id: 21, name: "沙海盜王", kind: "章節首領", lv: 148, region: 5, size: "3.4 格", el: "#E8C060",
      intro: "在沙海上航行的海盜之王，黃金彎刀與燧發槍。",
      skills: ["黃金彎刀迴旋", "沙潮衝擊", "流沙漩渦"], ult: "沙海王權", hint: "四面沙潮湧來——貼近盜王身邊的風眼！" },
    { id: 22, name: "霧潮先鋒", kind: "霧蝕統領", lv: 158, region: 6, size: "3.4 格", el: "#A070FF", spoiler: true,
      intro: "霧潮最前線的幽靈騎士，裂開的頭盔裡只有一道紫色火焰。",
      skills: ["霧影斬", "虛影分身", "霧潮追蹤"], ult: "霧界吞噬", hint: "霧潮感知一切動靜——爆發時保持不動！" },
    { id: 23, name: "霧蝕龍衛", kind: "霧蝕統領", lv: 168, region: 6, size: "3.6 格", el: "#D04A8A", spoiler: true,
      intro: "被霧蝕侵蝕的龍族重裝衛士，龍翼形的巨大塔盾。",
      skills: ["暗龍刃斬", "龍魂爆發", "霧鎧守護"], ult: "暗龍滅世", hint: "暗龍吞噬戰場——站在龍形法陣的雙眼上！" },
    { id: 24, name: "王座守衛", kind: "霧蝕統領", lv: 178, region: 6, size: "3.8 格", el: "#F0C860", spoiler: true,
      intro: "裂隙王座前的皇家衛士，肩旁漂浮著金色的符文法器。",
      skills: ["王權光矛", "王座裁決", "法器輪舞"], ult: "王座神域", hint: "在王座之前——光柱落下時蹲下跪拜！" },
    { id: 4, name: "寂滅霧皇 諾克提斯", kind: "最終決戰", lv: 195, region: 7, size: "4.2 格", el: "#9A5CFF", spoiler: true,
      intro: "把貓皇困在王座的霧之皇帝，臉是一片黑影，權杖頂端是日蝕球。",
      skills: ["虛空法球", "暗影裂隙", "魔力枷鎖"], ult: "皇權虛界", hint: "虛空球把一切往中心吸——站上星芒法陣！" }
  ],

  /* ---------- 更新日誌（CHANGELOG） ----------
     tags：new 新增內容、quest 任務、boss 怪物與 Boss、system 系統改動、fix 修復 */
  changelog: [
    { v: "0.23.3", date: "2026-12-07", title: "角色保留與伺服器包瘦身",
      items: [
        ["system", "伺服器更新版本時角色一律保留，不再因資料版本不同而重置"],
        ["system", "角色資料轉換前自動備份到 world/astral_backups/players"],
        ["fix", "伺服器包不再附官方伺服器程式，第一次開服時自動下載（約 60 MB）"]
      ] },
    { v: "0.23.2", date: "2026-12-07", title: "貓咪夥伴與霧蝕試煉",
      items: [
        ["new", "野外流浪貓可餵魚收服，會跟隨主人並把附近掉落物拉到腳邊"],
        ["boss", "霧蝕詞綴怪新增狂暴、護盾、分裂、吸血與疾風組合"],
        ["new", "新增 10 個支線：公會懸賞與營地探索委託"],
        ["system", "新增新手教學；料理與藥劑增益可在登出後保留"],
        ["fix", "NPC 改採 Q 版比例並修正臉部細節、尾巴與走路骨架"],
        ["fix", "修正拉弓弓弦跑位、料理增益存檔及首領討伐判定"]
      ] },
    { v: "0.23.1", date: "2026-12-01", title: "主線節奏與首領之門",
      items: [
        ["quest", "第二、三章主線經驗提高（×2.2、×3.3），一轉、二轉前不再需要大量刷怪"],
        ["boss", "12 隻主線菁英改到首領之門挑戰，不再在野外自動現身"],
        ["new", "寂滅裂隙平台北側新增首領之門，挑戰霧潮先鋒、霧蝕龍衛、王座守衛"],
        ["fix", "離開首領場地時不會又站在符文陣上被傳回去"],
        ["fix", "主線正要討伐的章節首領不受「今天已擊敗」限制"]
      ] },
    { v: "0.23.0", date: "2026-12-01", title: "米奧斯的王座",
      items: [
        ["new", "遊戲正式更名為《喵域傳說：米奧斯的王座》"],
        ["new", "全新主選單：浮在雲海上的貓耳王城、會動的星塵、流星與視差背景"],
        ["system", "「王國榮耀」成就系統取代原版進度：8 個分類、80 項成就、5 種稀有度與原創音效"],
        ["system", "啟動器 2.2：自動更新、檔案驗證與修復、版本回復、故障排除、Boss 圖鑑"]
      ] },
    { v: "0.22.0", date: "2026-11-30", title: "霧蝕統領覺醒",
      items: [
        ["boss", "21 隻 Boss 換上全新的體素外觀，有走路、呼吸、轉頭與約 30 種招式動作"],
        ["boss", "84 招專屬技能：每隻 3 招普通技能＋1 招大招，各有不同的閃避方式"],
        ["system", "大招在野外也會施放；施放時天色改變、四周飄落各自的落葉、灰燼、雪或紫霧"],
        ["new", "21 種專屬法陣、法術彈、天空幻影、立體道具與各式護盾特效"]
      ] },
    { v: "0.21.4", date: "2026-11-30", title: "全部 NPC 換上新外觀",
      items: [
        ["new", "12 位 NPC 換上新的體素外觀，對話框是會眨眼、說話的手繪像素立繪"],
        ["fix", "NPC 轉頭時脖子不再錯開；修正模型快取拿錯檔案"]
      ] },
    { v: "0.21.0", date: "2026-11-27", title: "第三人稱與全屏大招",
      items: [
        ["system", "越肩第三人稱鏡頭，準星畫在實際會打到的位置"],
        ["boss", "Boss 在首領場地施放全屏大招，畫面上方顯示大招名稱與倒數"],
        ["new", "像素風圖鑑：怪物、首領、植物三類，沒遇過的是黑色剪影"],
        ["new", "貓耳族 NPC 與會動的像素立繪"]
      ] },
    { v: "0.20.0", date: "2026-11", title: "大改版：素材、NPC、怪物、裝備",
      items: [
        ["new", "新 NPC「牧場主 梅莉」與 12 個採集委託"],
        ["system", "收購價格依全伺服器供需浮動；裝備戰力依職業計算"],
        ["boss", "只保留自製怪物；休息站與營地 30 格內是安全區"],
        ["fix", "修正牧師權杖施法當機、被擊飛後被伺服器拉回原位"]
      ] },
    { v: "0.19.0", date: "2026-11", title: "首領改版",
      items: [
        ["boss", "章節首領住進各區休息站的「首領之門」後面，場地外觀依區域不同"],
        ["quest", "轉職試煉 Boss 等級對齊鍛造等級；新增 Boss 召喚石"]
      ] },
    { v: "0.18.0", date: "2026-11", title: "副職業與隊伍",
      items: [
        ["new", "料理與藥劑人人都能做；廚師、藥師有機率做出「極品」"],
        ["system", "隊伍存在世界存檔裡，畫面左側顯示隊友狀態"],
        ["boss", "轉職試煉改在獨立的試煉場挑戰"]
      ] },
    { v: "0.17.0", date: "2026-11", title: "冒險模式改版",
      items: [
        ["new", "全新世界地圖：以微光村為中心的區域、休息站與野外營地"],
        ["system", "家園系統：用家園鑰匙進入自己的家園，邀請隊友一起建造"]
      ] }
  ],

  /* ---------- 新手入門 ---------- */
  keys: [
    ["G", "開啟角色介面與冒險手札（職業、任務、圖鑑）"],
    ["Z X C V B R", "施放技能快捷鍵"],
    ["右鍵 NPC", "對話、商店、鍛造、修理、拜師"],
    ["L", "打開「王國榮耀」成就圖鑑"],
    ["K", "開關光影（電腦吃力時建議關掉）"]
  ],

  /* ---------- FAQ ---------- */
  faq: [
    ["這個模組包需要什麼 Minecraft 版本？",
     "需要正版 Minecraft Java 版 1.21.1，模組載入器是 Fabric。這些都由專用啟動器自動安裝，你不需要自己準備 Fabric 或其他模組。"],
    ["如何安裝？",
     "下載試玩包並解壓縮，執行裡面的 MeowrealmLauncher.exe，按「開始下載冒險」。啟動器會自動安裝 Fabric、放入所有模組，並在官方 Minecraft 啟動器建立「喵域傳說」設定檔。詳細步驟請看上方的「安裝指南」。"],
    ["是否需要特定 Launcher？",
     "建議使用專用啟動器 MeowrealmLauncher（Windows），它會處理安裝、更新、檔案驗證與故障排除。帳號登入仍由官方 Minecraft 啟動器負責，專用啟動器不會接觸你的帳號密碼。"],
    ["Windows 跳出「Windows 已保護您的電腦」怎麼辦？",
     "因為啟動器沒有數位簽章，第一次執行時 Windows 會提示。點「其他資訊」→「仍要執行」即可。"],
    ["是否支援多人遊玩？",
     "支援。遊戲有隊伍系統、隊友狀態顯示與家園共同建造。想自己開伺服器可以下載伺服器包；連線到公開伺服器的方式會公布在社群公告。"],
    ["伺服器包第一次開服會下載什麼？放在哪裡？",
     "依 Minecraft EULA，伺服器包不附 Mojang 的伺服器程式。同意 eula.txt 後第一次執行 start.bat，會自動從 Mojang 與 Fabric 官方下載約 60 MB，放在伺服器資料夾裡的 versions/1.21.1/server-1.21.1.jar 與 libraries/ 資料夾（和 start.bat 同一層），只下載一次。需要 Java 21 與網路連線。"],
    ["更新版本會讓角色重置嗎？",
     "不會。0.23.3 起伺服器更新版本時角色一律保留；資料轉換前伺服器會自動備份到 world/astral_backups/players。"],
    ["電腦需要多少記憶體？",
     "建議 8 GB 以上。啟動器會依你的電腦建議分配 4～8 GB 給遊戲；記憶體較少時可以在啟動器的「設定」調低，或關閉光影。"],
    ["如何回報 Bug？",
     "請到「社群」區的 Bug 回報管道。如果是遊戲異常結束，啟動器的「故障排除」頁有「複製診斷報告」，貼上報告會讓問題更快被找到（報告不含帳號資料）。"],
    ["遊戲是否持續更新？",
     "是的。這是一個持續創作中的世界，每次更新都會記錄在「更新日誌」。啟動器偵測到新版本時，開始按鈕會變成「更新世界」。"],
    ["如何支持開發者？",
     "如果你願意，可以透過「支持開發」區的連結自由支持。完全自願，金額由你決定，不會影響任何遊戲內容或體驗。分享給朋友、回報 Bug、留下心得，也都是很棒的支持。"]
  ]
};

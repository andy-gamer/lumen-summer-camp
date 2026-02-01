
import { Program, ProgramType, NewsItem, TeamMember, Testimonial, FAQItem, Article } from './types';

export const PROGRAMS: Program[] = [
  {
    id: "summer-spain-football",
    title: "2026 西班牙夏季計畫：10+2 經典遊學團",
    country: "Spain",
    city: "馬德里 / 跨城市",
    ageRange: "14 歲以上 (家長可陪同)",
    duration: "10+2 天 (6/30 出發)",
    price: "洽詢 LINE 專人預估",
    type: ProgramType.SPAIN_SPECIAL,
    image: "https://images.unsplash.com/photo-1543351611-58f69d7c1781?w=1200&q=80",
    description: "2026 點石獨家規劃：採 10+2 天完美比例（1 週專業課程 + 1 週文化旅遊）。前 5 天提供 A/B 雙路線選擇，隨後進入馬德里進行正式課程週。",
    highlights: ["1 週遊學 + 1 週旅遊", "A/B 雙路線自由選", "Enforex 官方認證校區", "皇馬基金會教練團"],
    optionalRoutes: [
      {
        id: "route-a-heritage",
        routeName: "方案 A：文化古蹟深度探索",
        days: [
          { day: "Day 1", title: "抵達馬德里 - Tapas 迎賓之夜", location: "MADRID", content: "歡迎來到西班牙！專車接機前往飯店。晚上安排前往 Plaza Mayor 與 La Latina 區體驗馬德里著名的 Tapas 文化。", image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80" },
          { day: "Day 2", title: "馬德里歷史全景 - 皇馬球場深度遊", location: "MADRID", content: "參觀普拉多大道、西貝萊斯、阿爾卡拉門。下午含聖地牙哥·伯納烏球場門票，深度參觀這座世界頂級足球聖地。", image: "https://images.unsplash.com/photo-1508234451863-70add8824659?w=800&q=80" },
          { day: "Day 3", title: "穿越卡斯提亞 - 薩拉戈薩古城", location: "ZARAGOZA", content: "前往薩拉戈薩參觀皮拉爾聖母聖殿。隨後參觀世界遺產波夫萊特修道院（含門票），傍晚抵達地中海之珠：巴賽隆納。", image: "https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?w=800&q=80" },
          { day: "Day 4", title: "高第建築全景 - 蘭布拉大道", location: "BARCELONA", content: "全方位遊覽巴賽隆納，包含高第現代主義建築群巡禮（聖家堂、米拉之家外觀）。結束後可自由探索蘭布拉大道。", image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80" },
          { day: "Day 5", title: "回歸馬德里 - 課程週報到", location: "BARCELONA / MADRID", content: "在享受完地中海陽光後，我們將前往馬德里校區進行報到，領取課程包與裝備，準備迎接 Phase 2 正式學習。", image: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e215?w=800&q=80" },
          { day: "Day 6-11", title: "Phase 2：正式課程特訓週", location: "MADRID", content: "本週進入 Enforex 西語營或皇馬官方足球營。每日固定授課與術科訓練，週末可自選參加城市文化導覽。", image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80" },
          { day: "Day 12", title: "平安返台", location: "MADRID / TPE", content: "由專屬領隊協助前往機場，辦理退稅與登機。帶著滿滿收穫與回憶返回台灣。", image: "https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?w=800&q=80" }
        ]
      },
      {
        id: "route-b-art",
        routeName: "方案 B：自然遺產與藝術巡禮",
        days: [
          { day: "Day 1", title: "抵達馬德里 - 自由探索時光", location: "MADRID", content: "抵達馬德里，由專車送往飯店休息。下午為自由活動，您可以先行感受這座城市的活力。", image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=800&q=80" },
          { day: "Day 2", title: "里昂大教堂與奧維耶多探索", location: "LEÓN / OVIEDO", content: "前往里昂參觀壯麗的哥德式大教堂。隨後越過坎塔布連山脈抵達奧維耶多。", image: "https://images.unsplash.com/photo-1563245339-6b2e5a0be0ee?w=800&q=80" },
          { day: "Day 3", title: "歐洲之峰與中世紀聖地亞納", location: "SANTILLANA", content: "造訪科瓦東加聖殿，隨後前往保留完好的中世紀古城聖地亞納。", image: "https://images.unsplash.com/photo-1544921604-0370d02b54bc?w=800&q=80" },
          { day: "Day 4", title: "畢爾包古根漢 - 藝術與小吃", location: "BILBAO / MADRID", content: "由專業導遊帶領參觀古根漢美術館區，並品嚐巴斯克地區特色小吃。傍晚返回馬德里。", image: "https://images.unsplash.com/photo-1511210815121-6945a083371d?w=800&q=80" },
          { day: "Day 5", title: "馬德里校區報到 - 課程週啟動", location: "MADRID", content: "早餐後稍作休息，下午將領取第二週課程資料。準備迎接 Phase 2 的正式學習。", image: "https://images.unsplash.com/photo-1547038577-da80abbc4f19?w=800&q=80" },
          { day: "Day 6-11", title: "Phase 2：正式課程特訓週", location: "MADRID", content: "本週進入正式課程體系。除了密集訓練，也能結交來自世界各地的朋友。", image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80" },
          { day: "Day 12", title: "平安返台", location: "MADRID / TPE", content: "由領隊協助前往馬德里機場返程。結束這趟結合藝術探索與專業學習的夏日旅程。", image: "https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?w=800&q=80" }
        ]
      }
    ],
    itinerary: [], 
    schoolInfo: {
      name: "Enforex Madrid & Real Madrid City",
      desc: "【Enforex 馬德里旗艦校區】\n坐落於 Argüelles 區的市中心核心地段，這座由 19 世紀歷史建築翻新的校區，擁有 40 間全空調多媒體教室、大型學生休息室、以及馬德里少見的戶外社交露台。校園周邊充滿文化氣息，步行即可抵達西班牙廣場、皇宮及充滿活力的大學城區。\n\n【皇家馬德里訓練中心 Valdebebas】\n被譽為『Real Madrid City』，是全球最大的體育設施之一（120萬平方米）。這裡擁有頂尖的天然與人工草皮球場、最先進的物理治療與水療設施，以及專門為 Campus Experience 營隊學員設計的安全宿點。這裡是皇馬球星每日訓練的場所，提供孩子最真實的職業足球體驗。",
      facilities: ["40 間全空調智慧型教室 (Enforex)", "Valdebebas 頂級標準足球場 (Real Madrid)", "校內學生專屬景觀社交露台", "專業物理治療與運動恢復中心", "全校區 24 小時安保與數位化監控"],
      images: [
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
        "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80"
      ]
    },
    livingInfo: {
      type: "專業西語與皇馬基金會訓練體系",
      desc: "【Enforex 溝通式教學】\n課程強調『實戰溝通』，每週 20 堂課。學生將依照 A1 到 C2 六個等級進行分班。我們不僅教文法，更透過課外活動（如馬德里城市漫步、藝術工坊）讓學生在日常中運用西語。\n\n【皇家馬德里 Campus Experience】\n由皇家馬德里基金會官方教練執教，訓練內容包含：\n1. 技術專訓：傳球、盤球、射門戰術。\n2. 價值觀教育：每日 90 分鐘『Team Talk』，深耕尊重、努力、團隊與紀律。\n3. 實戰聯賽：每日下午進行友誼錦標賽，培養團隊合作精神。",
      items: ["Enforex 全球認證結業證書", "皇家馬德里官方訓練服裝套裝 (衣、褲、襪)", "每週 20 小時密集語言或足球專訓", "24/7 專業領隊與健康監控支援", "加購項目：週末額外文化深度行程"],
      images: []
    },
    evaluations: [
      { name: "學員 A", score: 5, comment: "10+2天的安排非常完美，旅遊部分不趕路，課程週非常充實。", date: "2023-08-15" }
    ],
    faqs: [
      { category: "報名", q: "如何報名與支付訂金？", a: "聯繫 LINE 專員確認名額後支付訂金。專員會進行 1對1 諮詢，隨後提供學校代辦資料。" },
      { category: "課程", q: "沒有西語基礎可以參加嗎？", a: "可以。Enforex 提供 A1 入門等級，從基礎發音與生活對話開始教起。" },
      { category: "足球", q: "足球營的裝備需要自備嗎？", a: "皇馬足球營會贈送一套官方訓練裝束。您只需自備合適的足球鞋、護脛與防曬用品。" }
    ]
  },
  {
    id: "summer-korea-dance",
    title: "2026 韓國首爾 K-POP 街舞營",
    country: "South Korea",
    city: "首爾",
    ageRange: "13 歲以上",
    duration: "10 天 (7/25 出發)",
    price: "洽詢 LINE 專人預估",
    type: ProgramType.KOREA_DANCE,
    image: "https://images.unsplash.com/photo-1535905496755-26ae35d0ae54?w=1200&q=80",
    description: "前進 K-POP 的發源地首爾！在專業名校進行密集街舞特訓，並走訪首爾熱門景點與聖水洞潮流區。",
    highlights: ["名師親授 K-POP 舞步", "聖水洞文化探索", "結業影片拍攝", "全程專屬領隊隨行"],
    itinerary: [
      { day: "Day 1 (7/25)", title: "抵達首爾 - 聖水洞迎賓餐敘", location: "SEOUL", content: "抵達仁川機場，專車接機前往飯店。晚上安排在潮流聖地聖水洞進行迎賓餐敘。", image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&q=80" },
      { day: "Day 2-9", title: "K-POP 密集特訓與文化週", location: "SEOUL", content: "每日進行 4-6 小時密集舞蹈訓練，包含錄製個人 MV。週末安排造訪弘大、江南與明洞文化體驗。", image: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=800&q=80" },
      { day: "Day 10 (8/3)", title: "平安返台", location: "SEOUL / TPE", content: "帶著錄製好的結業 MV 與滿滿的回饋返航。", image: "https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?w=800&q=80" }
    ],
    schoolInfo: { name: "首爾聯名舞社環境", desc: "位於首爾繁華地段，擁有最先進的排練室與 MV 拍攝影棚。", facilities: ["專業大型舞室", "專業錄音/錄影棚", "休息區"], images: [] },
    livingInfo: { type: "K-POP 密集課程", desc: "包含每日舞蹈訓練、基礎韓語、以及個人 MV 錄製服務。", items: ["包含代辦費", "包含接機服務", "結業 MV 一份"], images: [] },
    evaluations: [],
    faqs: []
  },
  {
    id: "summer-nz-academic",
    title: "2026 紐西蘭全真插班計畫",
    country: "New Zealand",
    city: "奧克蘭",
    ageRange: "10 - 17 歲",
    duration: "3 週 (8/10 出發)",
    price: "洽詢 LINE 專人預估",
    type: ProgramType.MICRO_STUDY,
    image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=1200&q=80",
    description: "融入紐西蘭公立學校，與當地學生一起上課。體驗純淨自然的教育環境，並住在友善的寄宿家庭中。",
    highlights: ["100% 全真插班", "ESOL 英語支援", "週末農場體驗", "純淨大自然探索"],
    itinerary: [
      { day: "Day 1 (8/10)", title: "抵達奧克蘭", location: "AUCKLAND", content: "專車前往寄宿家庭，熟悉環境。", image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80" },
      { day: "Day 2-18", title: "公立校園全真插班週", location: "AUCKLAND", content: "每天 8:30 - 15:30 進入當地學校就讀。週末與 Homestay 家庭進行深度活動。", image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80" },
      { day: "Day 19 (8/28)", title: "平安返台", location: "AUCKLAND / TPE", content: "結束三週微留學生活，返回台北。", image: "https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?w=800&q=80" }
    ],
    schoolInfo: { name: "紐西蘭精選公立校區", desc: "點石精選 Decile 高分校區，環境優美且教學資源豐富。", facilities: ["標準戶外運動場", "數位圖書館", "科技工藝教室"], images: [] },
    livingInfo: { type: "全真插班課程內容", desc: "包含學校學費、ESOL 補強課程、三餐及保險代辦費。", items: ["家長陪同方案可詢問", "加購：海外保險代辦", "全天候在地聯繫窗口"], images: [] },
    evaluations: [],
    faqs: []
  }
];

export const NEWS_ITEMS: NewsItem[] = [
  { id: "news-1", date: "2024.12.20", category: "重要", title: "2026 暑假西班牙計畫名額預約啟動", summary: "點石即日起開放西班牙夏季三部曲早鳥登記。" }
];

export const TEAM_MEMBERS: TeamMember[] = [
  { id: "member-1", name: "Elena Chen", role: "資深顧問", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80", languages: ["中文", "英文", "西語"], experience: "10 年教育諮詢經驗。" }
];

export const TESTIMONIALS: Testimonial[] = [
  { id: "test-1", name: "林小姐", content: "孩子在紐西蘭度過了一個難忘的夏天！", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80", ageCountry: "12歲 / 紐西蘭遊學" }
];

export const FAQS: FAQItem[] = [
  { id: "faq-1", category: "簽證", question: "去紐西蘭短期遊學需要辦理學生簽證嗎？", answer: "持台灣護照進入紐西蘭 90 天內可使用 NZeTA 觀光免簽。" }
];

export const ARTICLES: Article[] = [
  { id: "article-1", title: "為什麼 2026 年是孩子出發的最佳時機？", category: "趨勢分析", publishDate: "2024.11.15", readTime: "5 min", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80", summary: "後疫情時代的國際視野重新定義。", content: "本文詳細分析...", tags: ["留學趨勢"] }
];

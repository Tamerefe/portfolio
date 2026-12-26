// Offline fallback for the first visit before the GitHub Actions feed is available.
const pinnedRepos = [
  "TurkeyElectionGenerator",
  "Weather_Forecast_System_for_Agriculture",
  "NeYenir",
  "K-LAN",
  "leetcode-my-solutions",
  "PixelMagic"
];

const catalog = [
  {
    "name": "AzGelir",
    "description": [
      "Modern income/expense tracking desktop app with PyQt.",
      "PyQt ile gelir ve harcama takip masaüstü uygulaması."
    ],
    "language": "Python",
    "category": "Desktop",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_python-pyqt5-desktopapp-activity-7370189654676914177-toS-",
    "github": "https://github.com/Tamerefe/AzGelir",
    "id": "azgelir",
    "image": "Azgelir.png",
    "demo": "budget"
  },
  {
    "name": "NeYenir",
    "description": [
      "A Flask app that suggests drinks to pair with a dish using rules and machine learning.",
      "Seçilen yemeğe kurallar ve makine öğrenmesiyle içecek öneren Flask uygulaması."
    ],
    "language": "Python",
    "category": "Web",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_softwaredevelopment-python-flask-activity-7422339106023821312-ByyV",
    "github": "https://github.com/Tamerefe/NeYenir",
    "id": "neyenir",
    "image": "Neyenir.png",
    "demo": "pair"
  },
  {
    "name": "World Cup Draw 2026",
    "description": [
      "Interactive FIFA World Cup 2026 tournament simulation and statistics.",
      "FIFA Dünya Kupası 2026 turnuva simülatörü ve istatistikleri."
    ],
    "language": "Python",
    "category": "Games",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_fifaworldcup-worldcup2026-fifa2026-activity-7401357248318525440-bb3a",
    "github": "https://github.com/Tamerefe/World_Cup_Draw_Simulation_2026",
    "id": "world-cup-draw-simulation-2026",
    "image": "Fifa.png",
    "demo": "draw"
  },
  {
    "name": "K-LAN",
    "description": [
      "Host a party game on a computer and let friends join from their phones over Wi-Fi.",
      "Bilgisayarda oyun başlat, arkadaşların aynı Wi-Fi üzerinden telefonlarıyla katılsın."
    ],
    "language": "Python",
    "category": "Games",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_python-websocket-gamedev-activity-7422992542792605696-KzzP",
    "github": "https://github.com/Tamerefe/K-LAN",
    "id": "k-lan",
    "image": "Klan.png"
  },
  {
    "name": "Farm Weather App",
    "description": [
      "A Flutter app for checking frost risk and planning irrigation around the weather.",
      "Hava durumuna göre sulamayı planlamaya ve don riskini izlemeye yardımcı olan Flutter uygulaması."
    ],
    "language": "Dart",
    "category": "Mobile",
    "linkedin": "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7351914469062500353",
    "github": "https://github.com/Tamerefe/Weather_Forecast_System_for_Agriculture",
    "id": "weather-forecast-system-for-agriculture",
    "image": "farmweather.png"
  },
  {
    "name": "TraffiVid",
    "description": [
      "Traffic safety education platform project.",
      "Trafik güvenliği eğitim platformu."
    ],
    "language": "JavaScript",
    "category": "Web",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_webdevelopment-javascript-trafficsafety-activity-7426571969715859456-1trZ",
    "github": "https://github.com/Tamerefe/TraffiVid",
    "id": "traffivid",
    "image": "TraffiVid.png"
  },
  {
    "name": "30Day-30Sql-Project",
    "description": [
      "30 SQL projects designed to master SQL concepts through real-world use cases.",
      "SQL yeteneklerini güçlendirmek için tasarlanmış 30 pratik proje."
    ],
    "language": "SQL",
    "category": "Database",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_sql-oracle-plsql-activity-7363620747199619072-CWqt/",
    "github": "https://github.com/Tamerefe/30Day-30Sql-Project",
    "id": "30day-30sql-project",
    "image": "30sql.png"
  },
  {
    "name": "82-C-Project",
    "description": [
      "82 beginner-friendly C programming projects.",
      "Başlangıç seviyesi için 82 C programlama projesi."
    ],
    "language": "C",
    "category": "Learning",
    "linkedin": "https://www.linkedin.com/embed/feed/update/urn:li:share:7355646025136541698",
    "github": "https://github.com/Tamerefe/82-C-Project",
    "id": "82-c-project",
    "image": "82c.png"
  },
  {
    "name": "Arduino Codes",
    "description": [
      "Arduino experiments and embedded systems projects.",
      "Arduino devresi ve gömülü sistem projeleri."
    ],
    "language": "C++",
    "category": "Embedded",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_30gaesnde30proje-arduino-stem-activity-7358444319344627712-7FIs",
    "github": "https://github.com/Tamerefe/ArdunioCodes",
    "id": "arduniocodes",
    "image": "Arduniocodes.png"
  },
  {
    "name": "CarzMella",
    "description": [
      "Car sales website template in modern automotive style.",
      "Modern tasarımda araç satış web sitesi şablonu."
    ],
    "language": "CSS",
    "category": "Web",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_nodejs-express-javascript-activity-7364230751397027843-LmP8",
    "github": "https://github.com/Tamerefe/CarzMella",
    "id": "carzmella",
    "image": "Carzmella.png"
  },
  {
    "name": "CasinoGames",
    "description": [
      "Probability-based casino games collection.",
      "Olasılığa dayalı kumarhane oyunları koleksiyonu."
    ],
    "language": "Python",
    "category": "Games",
    "linkedin": "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7357810540372496384",
    "github": "https://github.com/Tamerefe/CasinoGames",
    "id": "casinogames",
    "image": "CasinoGames.png"
  },
  {
    "name": "Checktifly",
    "description": [
      "Windows system monitoring and analytics desktop application.",
      "Windows sistem performans izleme uygulaması."
    ],
    "language": "Python",
    "category": "Tools",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_python-systemmonitoring-windows-activity-7423762345274990592-wFpf",
    "github": "https://github.com/Tamerefe/Checktifly",
    "id": "checktifly",
    "image": "Checktifly.png"
  },
  {
    "name": "Driveva",
    "description": [
      "Vehicle rental and sales management terminal application.",
      "Araç kiralama ve satış yönetim uygulaması."
    ],
    "language": "C",
    "category": "Desktop",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_araaexgalerisi-kiralamasistemi-yazaftlaftmgeliagntirme-activity-7356998286651625472-oBzE",
    "github": "https://github.com/Tamerefe/Driveva",
    "id": "driveva",
    "image": "driveva.png"
  },
  {
    "name": "FireSync",
    "description": [
      "Counter-Strike 2 weapon balance simulation engine.",
      "Counter-Strike 2 silah dengesi simülatörü."
    ],
    "language": "Ruby",
    "category": "Games",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_30gaesnde30proje-18of30-gamedev-activity-7362820532100104192-5DuI",
    "github": "https://github.com/Tamerefe/FireSync",
    "id": "firesync",
    "image": "firesync.png"
  },
  {
    "name": "GameTrailTales",
    "description": [
      "Gaming-themed website template.",
      "Oyun tematikli web sitesi şablonu."
    ],
    "language": "EJS",
    "category": "Web",
    "linkedin": "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7356344878827462659",
    "github": "https://github.com/Tamerefe/GameTrailTales",
    "id": "gametrailtales",
    "image": "gametales.png"
  },
  {
    "name": "Java-76questions",
    "description": [
      "76 Java programming exercises and algorithm problems.",
      "76 Java egzersizi ve algoritma sorusu."
    ],
    "language": "Java",
    "category": "Learning",
    "linkedin": "https://www.linkedin.com/embed/feed/update/urn:li:share:7361437457906647042",
    "github": "https://github.com/Tamerefe/Java-76questions",
    "id": "java-76questions",
    "image": "Java76.png"
  },
  {
    "name": "KanTahlil",
    "description": [
      "Medical blood test analyzer reading PDFs and detecting critical values.",
      "Kan testi PDA'larından veri okuyan ve analiz eden sistem."
    ],
    "language": "Python",
    "category": "AI",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_yapayzeka-saafblaftkteknolojisi-python-activity-7350439906332090368-Ob2j",
    "github": "https://github.com/Tamerefe/KanTahlil",
    "id": "kantahlil",
    "image": "Kantahlil.png"
  },
  {
    "name": "LnkJump",
    "description": [
      "Chrome extension expanding shortened links with instant previews.",
      "Kısa bağlantıları açan ve ön izleme gösteren Chrome eklentisi."
    ],
    "language": "JavaScript",
    "category": "Web",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_chromeextension-websecurity-safebrowsing-activity-7370880244028948480-rJCs",
    "github": "https://github.com/Tamerefe/LnkJump",
    "id": "lnkjump",
    "image": "Lnkjump.png"
  },
  {
    "name": "LostlyMemories",
    "description": [
      "Text-based adventure game set in a mysterious forest.",
      "Gizemli ormanda geçen metin tabanlı macera oyunu."
    ],
    "language": "Java",
    "category": "Games",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_gamedevelopment-java-textbasedgames-activity-7359258959397953536-pq3u",
    "github": "https://github.com/Tamerefe/LostlyMemories",
    "id": "lostlymemories",
    "image": "lostlymemories.png"
  },
  {
    "name": "Mpalmun",
    "description": [
      "Long-term creative web project.",
      "Uzun soluklu yaratıcı web projesi."
    ],
    "language": "HTML",
    "category": "Web",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_de%C4%9Ferli-ba%C4%9Flant%C4%B1lar%C4%B1m-30-g%C3%BCnde-30-proje-activity-7365666574168428545-D_Su",
    "github": "https://github.com/Tamerefe/Mpalmun",
    "id": "mpalmun",
    "image": "Mpalmun.png"
  },
  {
    "name": "MyBots",
    "description": [
      "Discord and chat bot automation suite.",
      "Discord ve chat bot otomasyon aracı."
    ],
    "language": "JavaScript",
    "category": "Web",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_30gaesnde30proje-6of30-botgeliagntirme-activity-7354128042509697025-U-zT",
    "github": "https://github.com/Tamerefe/MyBots",
    "id": "mybots",
    "image": "Mybots.png"
  },
  {
    "name": "MyHackerFiles",
    "description": [
      "Cybersecurity scripts for network testing and vulnerability analysis.",
      "Siber güvenlik ve ağ testi komut dosyaları seti."
    ],
    "language": "Python",
    "category": "Tools",
    "linkedin": "https://www.linkedin.com/embed/feed/update/urn:li:share:7359980353983246336",
    "github": "https://github.com/Tamerefe/MyHackerFiles",
    "id": "myhackerfiles",
    "image": "Myhackerfiles.png"
  },
  {
    "name": "NostalgiKit",
    "description": [
      "Retro handheld console simulator with classic games.",
      "Klasik oyunlarla retro el konsolu emulatörü."
    ],
    "language": "Python",
    "category": "Games",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_30gaesnde30proje-5of30-python-activity-7353486449666654208-aGk5",
    "github": "https://github.com/Tamerefe/NostalgiKit",
    "id": "nostalgikit",
    "image": "nostalgi.png"
  },
  {
    "name": "Processing",
    "description": [
      "Creative coding experiments from The Coding Train.",
      "The Coding Train ile yaratıcı kodlama deneyleri."
    ],
    "language": "Processing",
    "category": "Creative",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_de%C4%9Ferli-ba%C4%9Flant%C4%B1lar%C4%B1m-30-g%C3%BCnde-30-proje-activity-7366509317492998144-mvug",
    "github": "https://github.com/Tamerefe/Processing",
    "id": "processing",
    "image": "Processing.png"
  },
  {
    "name": "PythonCity",
    "description": [
      "Modular Python city simulation projects.",
      "Modüler Python ile şehir simülasyon projeleri."
    ],
    "language": "Python",
    "category": "Simulation",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_simulation-citysimulation-lifesimulator-activity-7354925535061254144-XrGq",
    "github": "https://github.com/Tamerefe/PythonCity",
    "id": "pythoncity",
    "image": "pythoncity.png"
  },
  {
    "name": "TersineMuhendislik",
    "description": [
      "Software protection and reverse engineering learning project.",
      "Yazılım güvenliği ve ters mühendislik öğrenme projesi."
    ],
    "language": "Python",
    "category": "Tools",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_de%C4%9Ferli-ba%C4%9Flant%C4%B1lar%C4%B1m-30-g%C3%BCnde-30-proje-activity-7365013345294319616-wCsz",
    "github": "https://github.com/Tamerefe/TersineMuhendislik",
    "id": "tersinemuhendislik",
    "image": "Tersinemühendislik.png"
  },
  {
    "name": "TurkeyElectionGenerator",
    "description": [
      "Election prediction and data simulation system.",
      "Seçim simülasyonu ve veri analiz sistemi."
    ],
    "language": "Python",
    "category": "Data",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_datascience-machinelearning-python-activity-7360725219096817664-oahx",
    "github": "https://github.com/Tamerefe/TurkeyElectionGenerator",
    "id": "turkeyelectiongenerator",
    "image": "Turkeyelection.png"
  },
  {
    "name": "Unschooledd",
    "description": [
      "Startup landing page.",
      "Startup tanıtım sayfası."
    ],
    "language": "PHP",
    "category": "Web",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_edtech-alternativeeducation-webdevelopment-activity-7369335156437983233-I8cy",
    "github": "https://github.com/Tamerefe/Unschooledd",
    "id": "unschooledd",
    "image": "Unschooledd.png"
  },
  {
    "name": "ValueVault",
    "description": [
      "Financial analysis and stock market data tools.",
      "Finansal analiz ve borsa araçları."
    ],
    "language": "Python",
    "category": "Data",
    "linkedin": "https://www.linkedin.com/posts/tamerakipek_30gaesnde30proje-17of30-fintech-activity-7362162740469063680-wOnd",
    "github": "https://github.com/Tamerefe/ValueVault",
    "id": "valuevault",
    "image": "Valuevault.png"
  },
  {
    "name": "Yemezler",
    "description": [
      "AI-powered food recommendation system with real-time suggestions.",
      "Yapay zeka ile gerçek zamanlı yemek tavsiyesi."
    ],
    "language": "Python",
    "category": "AI",
    "linkedin": "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7351161621655785472",
    "github": "https://github.com/Tamerefe/Yemezler",
    "id": "yemezler",
    "image": "Yemezler.png"
  },
  {
    "name": "leetcode-my-solutions",
    "description": [
      "My Python solutions to LeetCode problems with explanations and time and space complexity analysis.",
      "LeetCode problemlerine yazdığım Python çözümleri, çözüm adımları ve zaman ile alan karmaşıklığı analizleri."
    ],
    "language": "Python",
    "category": "Learning",
    "github": "https://github.com/Tamerefe/leetcode-my-solutions",
    "id": "leetcode-my-solutions"
  },
  {
    "name": "PixelMagic",
    "description": [
      "A Chrome, Edge and Firefox extension that adds seasonal decorations to empty spaces on web pages.",
      "Web sayfalarındaki boş alanlara özel günlere göre süslemeler ekleyen Chrome, Edge ve Firefox eklentisi."
    ],
    "language": "TypeScript",
    "category": "Web",
    "github": "https://github.com/Tamerefe/PixelMagic",
    "id": "pixelmagic",
    "image": "PixelMagic.png"
  }
];

const pinsFeed = 'https://raw.githubusercontent.com/Tamerefe/portfolio/portfolio-pins/pins.json';
const pinsKey = 'portfolio.githubPins.v1';

// GitHub descriptions and language names are plain text inside the card templates.
function pinText(text) {
    return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function resolvePins(pins) {
    if (!Array.isArray(pins) || pins.length > 6) throw Error('Invalid pin list');
    const seen = new Set();
    return pins.map(({repo, description, language}) => {
        if (typeof repo !== 'string' || !/^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repo)
            || /\/\.{1,2}$/.test(repo) || seen.has(repo.toLowerCase())) {
            throw Error('Invalid repository');
        }
        seen.add(repo.toLowerCase());
        const github = 'https://github.com/' + repo;
        const existing = catalog.find(p => p.github.toLowerCase() === github.toLowerCase());
        if (existing) return existing;

        const summary = description && pinText(description);
        return {
            id: 'github:' + repo.toLowerCase().replace('/', ':'),
            name: repo.split('/')[1],
            github,
            language: language ? pinText(language) : 'GitHub',
            category: 'Repository',
            description: [summary || 'View the repository on GitHub.', summary || 'Depoyu GitHub’da incele.']
        };
    });
}

function initialPins() {
    try {
        const cached = localStorage.getItem(pinsKey);
        if (cached) return resolvePins(JSON.parse(cached));
    } catch { /* Storage may be disabled or stale. */ }
    return resolvePins(pinnedRepos.map(name => ({repo: 'Tamerefe/' + name})));
}

let featuredProjects = initialPins();
let projects = withNewRepos(featuredProjects);

function withNewRepos(pinned) {
    return catalog.concat(pinned.filter(p => !catalog.includes(p)));
}

async function syncPins() {
    try {
        const response = await fetch(pinsFeed, {cache: 'no-cache', signal: AbortSignal.timeout(10000)});
        if (!response.ok) return false;
        const pins = await response.json();
        const next = resolvePins(pins);
        try { localStorage.setItem(pinsKey, JSON.stringify(pins)); } catch { /* Optional cache. */ }
        if (JSON.stringify(next) === JSON.stringify(featuredProjects)) return false;
        featuredProjects = next;
        projects = withNewRepos(next);
        return true;
    } catch {
        // Keep the last working list on network errors or malformed responses.
        return false;
    }
}

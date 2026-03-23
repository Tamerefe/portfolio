// =============================================
// INTERNATIONALIZATION (i18n) SYSTEM
// =============================================
const translations = {
    en: {
        // Navigation
        nav_projects: 'Projects',
        nav_skills: 'Skills',
        nav_about: 'About',
        nav_contact: 'Contact',
        
        // Hero Section
        hero_value: 'Software Engineer. I build real-world apps: system tools, data-driven software, desktop & mobile projects.',
        hero_view_github: 'View GitHub',
        hero_contact: 'Contact',
        hero_download_cv: 'Download CV',
        hero_location: 'Location',
        hero_location_value: 'Northern Cyprus Famagusta / Turkey Samsun',
        hero_open_to: 'Open to',
        hero_opportunities: 'Opportunities',
        hero_email: 'Email',
        
        // Code Editor
        code_editor_label: 'Live Configuration System',
        code_editor_info: 'You can make changes in the code, but these are <strong>for demonstration purposes only</strong>. For actual changes, a <strong>professional developer is required</strong>',
        
        // Projects Section
        projects_heading: 'Featured Projects',
        projects_intro: 'Explore my diverse portfolio of applications, tools, and systems across multiple programming languages and technologies.',
        
        // About Section
        about_heading: 'About',
        about_text: 'I\'m a Software Engineering student passionate about designing and building elegant solutions to complex problems. My experience spans multiple programming paradigms and technologies—from system-level C code to Python data science to modern web development—allowing me to approach challenges from different angles and deliver scalable, efficient systems.',
        about_languages: 'Languages',
        about_focus: 'Focus Areas',
        about_licenses: 'Licenses',
        
        // Skills Section
        skills_heading: 'Technical Stack',
        skills_languages: 'Languages',
        skills_frameworks: 'Frameworks & Tools',
        skills_specializations: 'Specializations',
        skills_licenses: 'Licenses & Certifications',
        
        // Contact Section
        contact_heading: 'Let\'s Talk',
        contact_subtext: 'Always interested in new projects. Feel free to reach out.',
        contact_github: 'GitHub',
        contact_linkedin: 'LinkedIn',
        
        // Footer
        footer_copyright: '© 2026 Tamer Akipek. All rights reserved.',
        
        // LinkedIn Modal
        linkedin_screenshots: 'Project Screenshots',
        linkedin_post_title: 'LinkedIn Post',
        linkedin_post_desc: 'Visit the LinkedIn post for details and updates about the project.',
        linkedin_open_linkedin: 'Open on LinkedIn',
        linkedin_repo_title: 'GitHub Repository',
        linkedin_repo_desc: 'View the source code, contribute or fork the project.',
        linkedin_open_github: 'Open on GitHub'
    },
    tr: {
        // Navigation
        nav_projects: 'Projeler',
        nav_skills: 'Yetenekler',
        nav_about: 'Hakkında',
        nav_contact: 'İletişim',
        
        // Hero Section
        hero_value: 'Yazılım Mühendisi. Gerçek dünya uygulamaları inşa ediyorum: sistem araçları, veri odaklı yazılım, masaüstü ve mobil projeler.',
        hero_view_github: 'GitHub\'ı Aç',
        hero_contact: 'İletişim',
        hero_download_cv: 'CV İndir',
        hero_location: 'Konum',
        hero_location_value: 'Kuzey Kıbrıs Gazimağusa / Türkiye Samsun',
        hero_open_to: 'Açık',
        hero_opportunities: 'Fırsatlar',
        hero_email: 'E-posta',
        
        // Code Editor
        code_editor_label: 'Canlı Yapılandırma Sistemi',
        code_editor_info: 'Kodu düzenleyebilirsiniz, ancak bu değişiklikler <strong>sadece demo amaçlıdır</strong>. Gerçek güncellemeler için <strong>profesyonel bir geliştirici gereklidir</strong>',
        
        // Projects Section
        projects_heading: 'Öne Çıkan Projeler',
        projects_intro: 'Çeşitli programlama dilleri ve teknolojileri arasında uygulamalarım, araçlarımı ve sistemlerimi keşfedin.',
        
        // About Section
        about_heading: 'Hakkında',
        about_text: 'Karmaşık sorunlara zarif çözümler tasarlamaya ve oluşturmaya tutkulu bir Yazılım Mühendisliği öğrencisiyim. Deneyimim, sistem düzeyinde C kodu ile Python veri bilimi ve modern web geliştirmeye kadar uzanan birden fazla programlama paradigmasını ve teknolojisini kapsar; bu da bana zorlukları farklı açılardan ele almak ve ölçeklenebilir, verimli sistemler sunmak için imkan sağlar.',
        about_languages: 'Diller',
        about_focus: 'Odak Alanları',
        about_licenses: 'Lisanslar',
        
        // Skills Section
        skills_heading: 'Teknik Stack',
        skills_languages: 'Diller',
        skills_frameworks: 'Çerçeveler & Araçlar',
        skills_specializations: 'Uzmanlık Alanları',
        skills_licenses: 'Lisans & Sertifikalar',
        
        // Contact Section
        contact_heading: 'Konuşalım',
        contact_subtext: 'Her zaman yeni projelerle ilgileniyorum. Bana ulaşmaktan çekinmeyin.',
        contact_github: 'GitHub',
        contact_linkedin: 'LinkedIn',
        
        // Footer
        footer_copyright: '© 2026 Tamer Akipek. Tüm Hakları Saklıdır.',
        
        // LinkedIn Modal
        linkedin_screenshots: 'Proje Görüntüleri',
        linkedin_post_title: 'LinkedIn Gönderisi',
        linkedin_post_desc: 'Proje hakkında ayrıntılar ve güncellemeler için LinkedIn gönderisini ziyaret edin.',
        linkedin_open_linkedin: 'LinkedIn\'de Aç',
        linkedin_repo_title: 'GitHub Deposu',
        linkedin_repo_desc: 'Kaynak kodu görün, katkıda bulunun veya projeyi fork edin.',
        linkedin_open_github: 'GitHub\'da Aç'
    }
};

let currentLanguage = localStorage.getItem('siteLanguage') || 'en';

// Store config values to preserve them
let heroLocationValue = 'Northern Cyprus Famagusta / Turkey Samsun';
let heroOpenToValue = 'Opportunities';

// About section chips translations
const aboutChips = {
    en: {
        languages: ['Python', 'C', 'Java', 'JavaScript', 'SQL', 'C++'],
        focus: ['Desktop Apps', 'Data Analysis', 'System Tools', 'AI Tools', 'Games'],
        licenses: ['English B2', 'Commercial Drone Pilot (IHA-1)', 'Vehicle License']
    },
    tr: {
        languages: ['Python', 'C', 'Java', 'JavaScript', 'SQL', 'C++'],
        focus: ['Masaüstü Uygulamaları', 'Veri Analizi', 'Sistem Araçları', 'Yapay Zeka Araçları', 'Oyunlar'],
        licenses: ['İngilizce B2', 'Ticari İHA Pilotu (IHA-1)', 'Araç Ehliyeti']
    }
};

// Project descriptions translations
const projectDescriptions = {
    en: {
        "30Day-30Sql-Project": "30 SQL projects designed to master SQL concepts through real-world use cases.",
        "82-C-Project": "82 beginner-friendly C programming projects.",
        "ArdunioCodes": "Arduino experiments and embedded systems projects.",
        "AzGelir": "Modern income/expense tracking desktop app with PyQt.",
        "CarzMella": "Car sales website template in modern automotive style.",
        "CasinoGames": "Probability-based casino games collection.",
        "Checktifly": "Windows system monitoring and analytics desktop application.",
        "Driveva": "Vehicle rental and sales management terminal application.",
        "FireSync": "Counter-Strike 2 weapon balance simulation engine.",
        "GameTrailTales": "Gaming-themed website template.",
        "Java-76questions": "76 Java programming exercises and algorithm problems.",
        "K-LAN": "LAN multiplayer browser game platform for local network parties.",
        "KanTahlil": "Medical blood test analyzer reading PDFs and detecting critical values.",
        "LnkJump": "Chrome extension expanding shortened links with instant previews.",
        "LostlyMemories": "Text-based adventure game set in a mysterious forest.",
        "Mpalmun": "Long-term creative web project.",
        "MyBots": "Discord and chat bot automation suite.",
        "MyHackerFiles": "Cybersecurity scripts for network testing and vulnerability analysis.",
        "NeYenir": "AI-powered food and drink pairing recommendation system.",
        "NostalgiKit": "Retro handheld console simulator with classic games.",
        "Processing": "Creative coding experiments from The Coding Train.",
        "PythonCity": "Modular Python city simulation projects.",
        "TersineMuhendislik": "Software protection and reverse engineering learning project.",
        "TraffiVid": "Traffic safety education platform project.",
        "TurkeyElectionGenerator": "Election prediction and data simulation system.",
        "Unschooledd": "Startup landing page.",
        "ValueVault": "Financial analysis and stock market data tools.",
        "Yemezler": "AI-powered food recommendation system with real-time suggestions.",
        "Farm Weather App": "Agricultural weather monitoring and prediction application.",
        "Fifa World Cup 2026": "Interactive FIFA World Cup 2026 tournament simulation and statistics."
    },
    tr: {
        "30Day-30Sql-Project": "SQL yeteneklerini güçlendirmek için tasarlanmış 30 pratik proje.",
        "82-C-Project": "Başlangıç seviyesi için 82 C programlama projesi.",
        "ArdunioCodes": "Arduino devresi ve gömülü sistem projeleri.",
        "AzGelir": "PyQt ile gelir ve harcama takip masaüstü uygulaması.",
        "CarzMella": "Modern tasarımda araç satış web sitesi şablonu.",
        "CasinoGames": "Olasılığa dayalı kumarhane oyunları koleksiyonu.",
        "Checktifly": "Windows sistem performans izleme uygulaması.",
        "Driveva": "Araç kiralama ve satış yönetim uygulaması.",
        "FireSync": "Counter-Strike 2 silah dengesi simülatörü.",
        "GameTrailTales": "Oyun tematikli web sitesi şablonu.",
        "Java-76questions": "76 Java egzersizi ve algoritma sorusu.",
        "K-LAN": "Yerel ağ oyun partileri için çok oyunculu tarayıcı oyun platformu.",
        "KanTahlil": "Kan testi PDA'larından veri okuyan ve analiz eden sistem.",
        "LnkJump": "Kısa bağlantıları açan ve ön izleme gösteren Chrome eklentisi.",
        "LostlyMemories": "Gizemli ormanda geçen metin tabanlı macera oyunu.",
        "Mpalmun": "Uzun soluklu yaratıcı web projesi.",
        "MyBots": "Discord ve chat bot otomasyon aracı.",
        "MyHackerFiles": "Siber güvenlik ve ağ testi komut dosyaları seti.",
        "NeYenir": "Yapay zeka destekli yemek ve içecek tavsiye sistemi.",
        "NostalgiKit": "Klasik oyunlarla retro el konsolu emulatörü.",
        "Processing": "The Coding Train ile yaratıcı kodlama deneyleri.",
        "PythonCity": "Modüler Python ile şehir simülasyon projeleri.",
        "TersineMuhendislik": "Yazılım güvenliği ve ters mühendislik öğrenme projesi.",
        "TraffiVid": "Trafik güvenliği eğitim platformu.",
        "TurkeyElectionGenerator": "Seçim simülasyonu ve veri analiz sistemi.",
        "Unschooledd": "Startup tanıtım sayfası.",
        "ValueVault": "Finansal analiz ve borsa araçları.",
        "Yemezler": "Yapay zeka ile gerçek zamanlı yemek tavsiyesi.",
        "Farm Weather App": "Tarım hava durumu izleme ve tahmin uygulaması.",
        "Fifa World Cup 2026": "FIFA Dünya Kupası 2026 turnuva simülatörü ve istatistikleri."
    }
};

function getProjectDescription(projectName) {
    return projectDescriptions[currentLanguage]?.[projectName] || projectDescriptions.en[projectName] || '';
}

function t(key) {
    return translations[currentLanguage]?.[key] || translations.en[key] || key;
}

function setLanguage(lang) {
    if (!translations[lang]) return;
    
    currentLanguage = lang;
    localStorage.setItem('siteLanguage', lang);
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Update language toggle text
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.textContent = lang === 'en' ? 'ENG' : 'TR';
    }
    
    // Update all translatable elements
    updatePageTranslations();
}

function updatePageTranslations() {
    // Navigation
    document.querySelector('.i18n-nav-projects').textContent = t('nav_projects');
    document.querySelector('.i18n-nav-skills').textContent = t('nav_skills');
    document.querySelector('.i18n-nav-about').textContent = t('nav_about');
    document.querySelector('.i18n-nav-contact').textContent = t('nav_contact');
    
    // Hero Section
    const heroValue = document.querySelector('.hero-value');
    if (heroValue) heroValue.textContent = t('hero_value');
    
    const heroBtn = document.querySelector('.btn-primary');
    if (heroBtn) heroBtn.textContent = t('hero_view_github') + ' →';
    
    const contactBtn = document.querySelector('.btn-secondary');
    if (contactBtn) contactBtn.textContent = t('hero_contact');
    
    const cvButtons = document.querySelectorAll('.btn-secondary');
    cvButtons.forEach(btn => {
        if (btn.href && btn.href.includes('TamerAkipek_Cv.pdf')) {
            btn.textContent = t('hero_download_cv');
        }
    });
    
    // Statusbar
    const statusbarLabels = document.querySelectorAll('.statusbar-label');
    const statusbarValues = document.querySelectorAll('.statusbar-value');
    
    if (statusbarLabels.length > 0) {
        statusbarLabels[0].textContent = t('hero_location');
        // Use default translation unless custom value is set
        const defaultLocationEn = 'Northern Cyprus Famagusta / Turkey Samsun';
        statusbarValues[0].textContent = (heroLocationValue === defaultLocationEn) ? t('hero_location_value') : heroLocationValue;
    }
    if (statusbarLabels.length > 1) {
        statusbarLabels[1].textContent = t('hero_open_to');
        const defaultOpportunitiesEn = 'Opportunities';
        statusbarValues[1].textContent = (heroOpenToValue === defaultOpportunitiesEn) ? t('hero_opportunities') : heroOpenToValue;
    }
    if (statusbarLabels.length > 2) {
        statusbarLabels[2].textContent = t('hero_email');
    }
    
    // Code Editor Section
    const codeLabel = document.querySelector('.code-editor-label');
    if (codeLabel) codeLabel.textContent = t('code_editor_label');
    
    const editorInfo = document.querySelector('.editor-info p');
    if (editorInfo) editorInfo.innerHTML = t('code_editor_info');
    
    // Projects Section
    const projectsHeading = document.querySelector('.projects .section-heading');
    if (projectsHeading) projectsHeading.textContent = t('projects_heading');
    
    const projectsIntro = document.querySelector('.projects-intro');
    if (projectsIntro) projectsIntro.textContent = t('projects_intro');
    
    // Re-render projects with translated descriptions
    renderProjects();
    
    // About Section
    const aboutHeading = document.querySelector('.about .section-heading');
    if (aboutHeading) aboutHeading.textContent = t('about_heading');
    
    const aboutText = document.querySelector('.about-text');
    if (aboutText) aboutText.textContent = t('about_text');
    
    const aboutGroups = document.querySelectorAll('.about-tech-group h3');
    if (aboutGroups.length > 0) aboutGroups[0].textContent = t('about_languages');
    if (aboutGroups.length > 1) aboutGroups[1].textContent = t('about_focus');
    if (aboutGroups.length > 2) aboutGroups[2].textContent = t('about_licenses');
    
    // Update about chips
    const aboutChipsContainers = document.querySelectorAll('.about-tech-group');
    if (aboutChipsContainers.length > 0) {
        const chipsArray = aboutChips[currentLanguage];
        const keys = Object.keys(chipsArray);
        aboutChipsContainers.forEach((group, index) => {
            if (index < keys.length) {
                const key = keys[index];
                const chipsDiv = group.querySelector('.about-chips');
                if (chipsDiv) {
                    chipsDiv.innerHTML = '';
                    chipsArray[key].forEach(chip => {
                        const span = document.createElement('span');
                        span.className = 'about-chip';
                        span.textContent = chip;
                        chipsDiv.appendChild(span);
                    });
                }
            }
        });
    }
    
    // Skills Section
    const skillsHeading = document.querySelector('.skills .section-heading');
    if (skillsHeading) skillsHeading.textContent = t('skills_heading');
    
    const skillCategories = document.querySelectorAll('.skill-category h3');
    if (skillCategories.length > 0) skillCategories[0].textContent = t('skills_languages');
    if (skillCategories.length > 1) skillCategories[1].textContent = t('skills_frameworks');
    if (skillCategories.length > 2) skillCategories[2].textContent = t('skills_specializations');
    
    // Contact Section
    const contactHeading = document.querySelector('.contact-headline');
    if (contactHeading) contactHeading.textContent = t('contact_heading');
    
    const contactSubtext = document.querySelector('.contact-subtext');
    if (contactSubtext) contactSubtext.textContent = t('contact_subtext');
    
    const contactLinks = document.querySelectorAll('.contact-social-link');
    contactLinks.forEach(link => {
        if (link.href.includes('github')) link.textContent = t('contact_github');
        if (link.href.includes('linkedin')) link.textContent = t('contact_linkedin');
    });
    
    // Footer
    const footer = document.querySelector('footer p');
    if (footer) footer.textContent = t('footer_copyright');
}

// Typing animation for nav brand
const typingTexts = {
    en: ['B. Tamer Akipek', 'Developer', 'Software Engineer'],
    tr: ['B. Tamer Akipek', 'Geliştirici', 'Yazılım Mühendisi']
};

let textIndexTyping = 0;
let charIndexTyping = 0;
let animationEnabled = true;
let typingTimeout = null;
const typeElement = document.querySelector('.type-text');

function typeText() {
    if (!animationEnabled) return;
    
    const currentText = typingTexts[currentLanguage][textIndexTyping];
    
    if (charIndexTyping < currentText.length) {
        typeElement.textContent += currentText[charIndexTyping];
        charIndexTyping++;
        typingTimeout = setTimeout(typeText, 80); // Typing speed
    } else {
        // Pause before deleting
        typingTimeout = setTimeout(deleteText, 1500);
    }
}

function deleteText() {
    if (!animationEnabled) return;
    
    const currentText = typeElement.textContent;
    
    if (currentText.length > 0) {
        typeElement.textContent = currentText.slice(0, -1);
        typingTimeout = setTimeout(deleteText, 60); // Deleting speed
    } else {
        // Move to next text
        charIndexTyping = 0;
        textIndexTyping = (textIndexTyping + 1) % typingTexts[currentLanguage].length;
        typingTimeout = setTimeout(typeText, 300);
    }
}

// Start typing animation
typeText();

// Close editor info box
function closeEditorInfoBox() {
    const editorInfo = document.querySelector('.editor-info');
    if (editorInfo) {
        editorInfo.style.transition = 'all 0.3s ease';
        editorInfo.style.opacity = '0';
        editorInfo.style.maxHeight = '0';
        editorInfo.style.padding = '0';
        editorInfo.style.overflow = 'hidden';
        setTimeout(() => {
            editorInfo.style.display = 'none';
        }, 300);
    }
}

// Close editor info when clicking on the text
const editorInfo = document.querySelector('.editor-info');
if (editorInfo) {
    editorInfo.addEventListener('click', (e) => {
        if (e.target.tagName === 'P' || e.target.tagName === 'STRONG') {
            closeEditorInfoBox();
        }
    });
}

// Code snippets
const codeSnippets = {
    'index-config.js': `<span class="comment">/* Portfolio Content Configuration */</span>
<span class="keyword">headline</span>: <span class="string">Tamer Akipek</span>;
<span class="keyword">value</span>: <span class="string">Software Engineer. I build real-world apps: system tools, data-driven software, desktop & mobile projects.</span>;
<span class="keyword">location</span>: <span class="string">Northern Cyprus Famagusta / Turkey Samsun</span>;
<span class="keyword">open_to</span>: <span class="string">Opportunities</span>;
<span class="keyword">email</span>: <span class="string">tamerakipek@gmail.com</span>;
<span class="keyword">language</span>: <span class="string">eng</span>;
<span class="keyword">typing_animation</span>: <span class="string">true</span>;`,
    'style-config.css': `<span class="comment">/* Portfolio Style Configuration */</span>
<span class="keyword">background-color</span>: <span class="string">white</span>;
<span class="keyword">text-color</span>: <span class="string">#1d1d1f</span>;
<span class="keyword">accent-color</span>: <span class="string">#1d1d1f</span>;
<span class="keyword">border-color</span>: <span class="string">#e5e5ea</span>;
<span class="keyword">accent-hover</span>: <span class="string">#333333</span>;`,
    'config.json': `{
  <span class="string">"expertise"</span>: [
    <span class="string">"Desktop Applications"</span>,
    <span class="string">"Data Analysis"</span>,
    <span class="string">"System Tools"</span>,
    <span class="string">"AI-Powered Solutions"</span>
  ],
  <span class="string">"languages"</span>: [
    <span class="string">"Python"</span>, <span class="string">"C"</span>, <span class="string">"Java"</span>, 
    <span class="string">"JavaScript"</span>, <span class="string">"SQL"</span>, <span class="string">"C++"</span>
  ]
}`,
};

function renderCodeSnippet(filename) {
    const codeDisplay = document.getElementById('codeDisplay');
    const code = codeSnippets[filename];
    codeDisplay.innerHTML = '';
    
    // If it's an interactive config file
    if (filename === 'style-config.css' || filename === 'index-config.js' || filename === 'config.json') {
        let configText = code
            .replace(/<span class="comment">.*?<\/span>/g, '')
            .replace(/<span class="keyword">(.*?)<\/span>/g, '$1')
            .replace(/<span class="string">(.*?)<\/span>/g, '$1')
            .trim();
        
        // Create colored HTML for config
        let coloredHTML;
        
        if (filename === 'config.json') {
            // JSON-specific coloring - only mark values as editable
            coloredHTML = configText.split('\n').map(line => {
                const trimmed = line.trim();
                if (!trimmed) return line;
                
                // Color JSON syntax: keys in blue, values in orange (values are editable)
                return line.replace(/"([^"]+)"\s*:/g, '<span class="config-key">"$1"</span><span class="config-colon">:</span>')
                          .replace(/:\s*"([^"]*)"/g, ': <span class="config-value" style="cursor: pointer; padding: 2px 4px; border-radius: 3px; transition: background 0.2s;">"$1"</span>')
                          .replace(/:\s*(true|false)/g, ': <span style="color: #6a9955; font-weight: 600;">$1</span>')
                          .replace(/:\s*\[/g, ': <span style="color: #d4d4d4;">[</span>')
                          .replace(/\]/g, '<span style="color: #d4d4d4;">]</span>');
            }).join('\n');
        } else {
            // Regular config coloring
            coloredHTML = configText.split('\n').map(line => {
                const trimmed = line.trim();
                if (trimmed && trimmed.includes(':')) {
                    const [key, ...valueParts] = trimmed.split(':');
                    const cleanKey = key.trim();
                    const cleanValue = valueParts.join(':').replace(/;$/, '').trim();
                    return `<span class="config-key">${cleanKey}</span><span class="config-colon">:</span> <span class="config-value">${cleanValue}</span>;`;
                }
                return line;
            }).join('\n');
        }
        
        const editableArea = document.createElement('div');
        editableArea.className = 'code-content editable-config';
        editableArea.contentEditable = true;
        editableArea.innerHTML = coloredHTML;
        editableArea.style.padding = 'calc(var(--spacing, 8px) * 2) calc(var(--spacing, 8px) * 3)';
        editableArea.style.whiteSpace = 'pre-wrap';
        editableArea.style.wordBreak = 'break-word';
        editableArea.style.outline = '1px solid #3e3e3e';
        editableArea.style.marginLeft = '40px';
        editableArea.style.cursor = 'text';
        
        editableArea.addEventListener('input', () => {
            if (filename === 'style-config.css') {
                applyStyleConfig(editableArea.textContent);
            } else if (filename === 'index-config.js') {
                applyIndexConfig(editableArea.textContent);
            } else if (filename === 'config.json') {
                applyConfigJson(editableArea.textContent);
            }
        });
        
        // Initial apply
        if (filename === 'style-config.css') {
            applyStyleConfig(configText);
        } else if (filename === 'index-config.js') {
            applyIndexConfig(configText);
        } else if (filename === 'config.json') {
            applyConfigJson(configText);
        }
        
        codeDisplay.appendChild(editableArea);
        document.getElementById('lineCount').textContent = `Live Config`;
    } else {
        // Normal code rendering for other files
        const lines = code.split('\n');
        const lineCount = lines.length;
        document.getElementById('lineCount').textContent = `${lineCount} lines`;
        
        lines.forEach((line, index) => {
            const lineEl = document.createElement('div');
            lineEl.className = 'code-line';
            
            const lineNum = document.createElement('span');
            lineNum.className = 'code-line-number';
            lineNum.textContent = (index + 1).toString().padStart(2, '0');
            
            const lineContent = document.createElement('span');
            lineContent.className = 'code-content';
            lineContent.innerHTML = line || '&nbsp;';
            
            lineEl.appendChild(lineNum);
            lineEl.appendChild(lineContent);
            codeDisplay.appendChild(lineEl);
        });
    }
}

function applyStyleConfig(configText) {
    const configLines = configText.split('\n');
    const styles = {};
    
    configLines.forEach(line => {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('/*') && trimmed.includes(':')) {
            const [key, ...valueParts] = trimmed.split(':');
            const cleanKey = key.trim();
            const cleanValue = valueParts.join(':').replace(/;$/, '').trim();
            styles[cleanKey] = cleanValue;
        }
    });
    
    // Apply styles to the site
    const root = document.documentElement;
    const body = document.body;
    
    if (styles['background-color']) {
        root.style.setProperty('--bg-primary', styles['background-color']);
        body.style.backgroundColor = styles['background-color'];
    }
    
    if (styles['text-color']) {
        root.style.setProperty('--text-primary', styles['text-color']);
        body.style.color = styles['text-color'];
    }
    
    if (styles['accent-color']) {
        root.style.setProperty('--accent-blue', styles['accent-color']);
    }
    
    if (styles['border-color']) {
        root.style.setProperty('--border-light', styles['border-color']);
    }
    
    if (styles['accent-hover']) {
        root.style.setProperty('--accent-blue-hover', styles['accent-hover']);
    }
}

function applyIndexConfig(configText) {
    const configLines = configText.split('\n');
    const config = {};
    
    configLines.forEach(line => {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('/*') && trimmed.includes(':')) {
            const [key, ...valueParts] = trimmed.split(':');
            const cleanKey = key.trim();
            const cleanValue = valueParts.join(':').replace(/;$/, '').trim();
            config[cleanKey] = cleanValue;
        }
    });
    
    // Update hero section
    if (config['headline']) {
        const headline = document.querySelector('.hero-headline');
        if (headline) {
            headline.textContent = config['headline'];
        }
    }
    
    if (config['value']) {
        const heroValue = document.querySelector('.hero-value');
        if (heroValue) {
            heroValue.textContent = config['value'];
        }
    }
    
    // Update status bar items by label matching
    if (config['location'] || config['open_to'] || config['email']) {
        const statusbarItems = document.querySelectorAll('.statusbar-item');
        statusbarItems.forEach(item => {
            const label = item.querySelector('.statusbar-label');
            const value = item.querySelector('.statusbar-value');
            
            if (label && value) {
                const labelText = label.textContent.toLowerCase();
                
                if (labelText.includes('location') && config['location']) {
                    value.textContent = config['location'];
                    heroLocationValue = config['location'];
                } else if (labelText.includes('open') && config['open_to']) {
                    value.textContent = config['open_to'];
                    heroOpenToValue = config['open_to'];
                } else if (labelText.includes('email') && config['email']) {
                    value.textContent = config['email'];
                }
            }
        });
    }
    
    // Update email links
    if (config['email']) {
        document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
            link.href = `mailto:${config['email']}`;
            if (link.classList.contains('contact-email') || link.classList.contains('contact-email')) {
                link.textContent = config['email'];
            }
        });
        
        // Update contact email display
        const contactEmail = document.querySelector('.contact-email');
        if (contactEmail) {
            contactEmail.textContent = config['email'];
            contactEmail.href = `mailto:${config['email']}`;
        }
    }
    
    // Control typing animation
    if (config['typing_animation'] !== undefined) {
        const enabled = config['typing_animation'].toLowerCase() === 'true' || config['typing_animation'] === true;
        
        if (!enabled) {
            // Clear any pending timeouts only when disabling
            if (typingTimeout) clearTimeout(typingTimeout);
            // Disable animation and show static text
            animationEnabled = false;
            typeElement.textContent = '';
        } else {
            // Enable animation
            if (!animationEnabled) {
                animationEnabled = true;
                textIndexTyping = 0;
                charIndexTyping = 0;
                typeElement.textContent = '';
                typeText();
            }
        }
    }
    
    // Control language
    if (config['language'] !== undefined) {
        const langValue = config['language'].toLowerCase().trim();
        if (langValue === 'eng' || langValue === 'en') {
            setLanguage('en');
        } else if (langValue === 'tr' || langValue === 'turk' || langValue === 'turkish') {
            setLanguage('tr');
        }
    }
}

function applyConfigJson(configText) {
    try {
        // Remove any extra whitespace and parse JSON
        const cleanJson = configText.replace(/[\n\r]/g, ' ').trim();
        const config = JSON.parse(cleanJson);
        
        if (config.developer) {
            // Update hero section with developer name
            if (config.developer.name) {
                const headline = document.querySelector('.hero-headline');
                if (headline) {
                    headline.textContent = config.developer.name;
                }
            }
            
            // Update statusbar with developer info
            const statusbarItems = document.querySelectorAll('.statusbar-item');
            statusbarItems.forEach(item => {
                const label = item.querySelector('.statusbar-label');
                const value = item.querySelector('.statusbar-value');
                
                if (label && value) {
                    const labelText = label.textContent.toLowerCase();
                    
                    if (labelText.includes('location') && config.developer.location) {
                        value.textContent = config.developer.location;
                    } else if (labelText.includes('role') && config.developer.role) {
                        value.textContent = config.developer.role;
                    }
                }
            });
        }
        
        // Update expertise on the site
        if (config.expertise && Array.isArray(config.expertise)) {
            const skillCategories = document.querySelectorAll('.skill-category');
            skillCategories.forEach(category => {
                const heading = category.querySelector('h3');
                if (heading && heading.textContent.toLowerCase() === 'specializations') {
                    const skillList = category.querySelector('.skill-list');
                    if (skillList) {
                        skillList.innerHTML = '';
                        config.expertise.forEach(skill => {
                            const li = document.createElement('li');
                            li.className = 'skill-item';
                            li.textContent = skill.trim();
                            skillList.appendChild(li);
                        });
                    }
                }
            });
        }
        
        // Update languages on the site
        if (config.languages && Array.isArray(config.languages)) {
            const skillCategories = document.querySelectorAll('.skill-category');
            skillCategories.forEach(category => {
                const heading = category.querySelector('h3');
                if (heading && heading.textContent.toLowerCase() === 'languages') {
                    const skillList = category.querySelector('.skill-list');
                    if (skillList) {
                        skillList.innerHTML = '';
                        config.languages.forEach(lang => {
                            const li = document.createElement('li');
                            li.className = 'skill-item';
                            li.textContent = lang.trim();
                            skillList.appendChild(li);
                        });
                    }
                }
            });
        }
    } catch (e) {
        // Silently fail if JSON is invalid during editing
        console.log('JSON parse error (editing):', e);
    }
}

// Tab switching for code editor
document.querySelectorAll('.editor-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.editor-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const filename = tab.getAttribute('data-file');
        if (filename && codeSnippets[filename]) {
            renderCodeSnippet(filename);
            
            // Update file language in footer
            const languageSpan = document.getElementById('fileLanguage');
            if (languageSpan) {
                if (filename.endsWith('.js')) {
                    languageSpan.textContent = 'JavaScript';
                } else if (filename.endsWith('.css')) {
                    languageSpan.textContent = 'CSS';
                } else if (filename.endsWith('.json')) {
                    languageSpan.textContent = 'JSON';
                }
            }
        }
    });
});

// Project data with LinkedIn embeds
const projects = [
    {
        name: "30Day-30Sql-Project",
        description: "30 SQL projects designed to master SQL concepts through real-world use cases.",
        language: "SQL",
        category: "Database",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_sql-oracle-plsql-activity-7363620747199619072-CWqt/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/30Day-30Sql-Project",
        icon: "assets/icon/30sql.png",
        screenshots: ["30sql.png"]
    },
    {
        name: "82-C-Project",
        description: "82 beginner-friendly C programming projects.",
        language: "C",
        category: "Learning",
        linkedin: "https://www.linkedin.com/embed/feed/update/urn:li:share:7355646025136541698",
        github: "https://github.com/Tamerefe/82-C-Project",
        icon: "assets/icon/82c.png",
        screenshots: ["82c.png"]
    },
    {
        name: "ArdunioCodes",
        description: "Arduino experiments and embedded systems projects.",
        language: "C++",
        category: "Embedded",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_30gaesnde30proje-arduino-stem-activity-7358444319344627712-7FIs?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/ArdunioCodes",
        icon: "assets/icon/arduino.png",
        screenshots: ["Arduniocodes.png"]
    },
    {
        name: "AzGelir",
        description: "Modern income/expense tracking desktop app with PyQt.",
        language: "Python",
        category: "Desktop",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_python-pyqt5-desktopapp-activity-7370189654676914177-toS-?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/AzGelir",
        icon: "assets/icon/azgelir.png",
        screenshots: ["Azgelir.png"]
    },
    {
        name: "CarzMella",
        description: "Car sales website template in modern automotive style.",
        language: "CSS",
        category: "Web",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_nodejs-express-javascript-activity-7364230751397027843-LmP8?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/CarzMella",
        icon: "assets/icon/carzmella.png",
        screenshots: ["Carzmella.png"]
    },
    {
        name: "CasinoGames",
        description: "Probability-based casino games collection.",
        language: "Python",
        category: "Games",
        linkedin: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7357810540372496384",
        github: "https://github.com/Tamerefe/CasinoGames",
        icon: "assets/icon/casinogames.png",
        screenshots: ["CasinoGames.png"]
    },
    {
        name: "Checktifly",
        description: "Windows system monitoring and analytics desktop application.",
        language: "Python",
        category: "Tools",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_python-systemmonitoring-windows-activity-7423762345274990592-wFpf?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/Checktifly",
        icon: "assets/icon/checktifly.png",
        screenshots: ["Checktifly.png"]
    },
    {
        name: "Driveva",
        description: "Vehicle rental and sales management terminal application.",
        language: "C",
        category: "Desktop",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_araaexgalerisi-kiralamasistemi-yazaftlaftmgeliagntirme-activity-7356998286651625472-oBzE?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/Driveva",
        icon: "assets/icon/driveva.png",
        screenshots: ["driveva.png"]
    },
    {
        name: "FireSync",
        description: "Counter-Strike 2 weapon balance simulation engine.",
        language: "Ruby",
        category: "Games",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_30gaesnde30proje-18of30-gamedev-activity-7362820532100104192-5DuI?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/FireSync",
        icon: "assets/icon/firesync.png",
        screenshots: ["firesync.png"]
    },
    {
        name: "GameTrailTales",
        description: "Gaming-themed website template.",
        language: "EJS",
        category: "Web",
        linkedin: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7356344878827462659",
        github: "https://github.com/Tamerefe/GameTrailTales",
        icon: "🎮",
        screenshots: ["gametales.png"]
    },
    {
        name: "Java-76questions",
        description: "76 Java programming exercises and algorithm problems.",
        language: "Java",
        category: "Learning",
        linkedin: "https://www.linkedin.com/embed/feed/update/urn:li:share:7361437457906647042",
        github: "https://github.com/Tamerefe/Java-76questions",
        icon: "assets/icon/java-76.png",
        screenshots: ["Java76.png"]
    },
    {
        name: "K-LAN",
        description: "LAN multiplayer browser game platform for local network parties.",
        language: "Python",
        category: "Games",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_python-websocket-gamedev-activity-7422992542792605696-KzzP?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/K-LAN",
        icon: "assets/icon/kkmlan.png",
        screenshots: ["Klan.png"]
    },
    {
        name: "KanTahlil",
        description: "Medical blood test analyzer reading PDFs and detecting critical values.",
        language: "Python",
        category: "AI",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_yapayzeka-saafblaftkteknolojisi-python-activity-7350439906332090368-Ob2j?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/KanTahlil",
        icon: "assets/icon/kantahlil.png",
        screenshots: ["Kantahlil.png"]
    },
    {
        name: "LnkJump",
        description: "Chrome extension expanding shortened links with instant previews.",
        language: "JavaScript",
        category: "Web",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_chromeextension-websecurity-safebrowsing-activity-7370880244028948480-rJCs?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/LnkJump",
        icon: "assets/icon/lnkjump.png",
        screenshots: ["Lnkjump.png"]
    },
    {
        name: "LostlyMemories",
        description: "Text-based adventure game set in a mysterious forest.",
        language: "Java",
        category: "Games",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_gamedevelopment-java-textbasedgames-activity-7359258959397953536-pq3u?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/LostlyMemories",
        icon: "assets/icon/lostlymemories.png",
        screenshots: ["lostlymemories.png"]
    },
    {
        name: "Mpalmun",
        description: "Long-term creative web project.",
        language: "HTML",
        category: "Web",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_de%C4%9Ferli-ba%C4%9Flant%C4%B1lar%C4%B1m-30-g%C3%BCnde-30-proje-activity-7365666574168428545-D_Su?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/Mpalmun",
        icon: "assets/icon/Mpal.png",
        screenshots: ["Mpalmun.png"]
    },
    {
        name: "MyBots",
        description: "Discord and chat bot automation suite.",
        language: "JavaScript",
        category: "Web",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_30gaesnde30proje-6of30-botgeliagntirme-activity-7354128042509697025-U-zT?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/MyBots",
        icon: "assets/icon/mybots.png",
        screenshots: ["Mybots.png"]
    },
    {
        name: "MyHackerFiles",
        description: "Cybersecurity scripts for network testing and vulnerability analysis.",
        language: "Python",
        category: "Tools",
        linkedin: "https://www.linkedin.com/embed/feed/update/urn:li:share:7359980353983246336",
        github: "https://github.com/Tamerefe/MyHackerFiles",
        icon: "assets/icon/myhacker.png",
        screenshots: ["Myhackerfiles.png"]
    },
    {
        name: "NeYenir",
        description: "AI-powered food and drink pairing recommendation system.",
        language: "HTML",
        category: "AI",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_softwaredevelopment-python-flask-activity-7422339106023821312-ByyV?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/NeYenir",
        icon: "assets/icon/neyenir.png",
        screenshots: ["Neyenir.png"]
    },
    {
        name: "NostalgiKit",
        description: "Retro handheld console simulator with classic games.",
        language: "Python",
        category: "Games",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_30gaesnde30proje-5of30-python-activity-7353486449666654208-aGk5?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/NostalgiKit",
        icon: "assets/icon/nostalgi.png",
        screenshots: ["nostalgi.png"]
    },
    {
        name: "Processing",
        description: "Creative coding experiments from The Coding Train.",
        language: "Processing",
        category: "Creative",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_de%C4%9Ferli-ba%C4%9Flant%C4%B1lar%C4%B1m-30-g%C3%BCnde-30-proje-activity-7366509317492998144-mvug?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/Processing",
        icon: "assets/icon/processing.png",
        screenshots: ["Processing.png"]
    },
    {
        name: "PythonCity",
        description: "Modular Python city simulation projects.",
        language: "Python",
        category: "Simulation",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_simulation-citysimulation-lifesimulator-activity-7354925535061254144-XrGq?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/PythonCity",
        icon: "assets/icon/pythoncity.png",
        screenshots: ["pythoncity.png"]
    },
    {
        name: "TersineMuhendislik",
        description: "Software protection and reverse engineering learning project.",
        language: "Python",
        category: "Tools",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_de%C4%9Ferli-ba%C4%9Flant%C4%B1lar%C4%B1m-30-g%C3%BCnde-30-proje-activity-7365013345294319616-wCsz?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/TersineMuhendislik",
        icon: "assets/icon/tersinemuhendislik.png",
        screenshots: ["Tersinemühendislik.png"]
    },
    {
        name: "TraffiVid",
        description: "Traffic safety education platform project.",
        language: "JavaScript",
        category: "Web",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_webdevelopment-javascript-trafficsafety-activity-7426571969715859456-1trZ?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/TraffiVid",
        icon: "assets/icon/traffivid.png",
        screenshots: ["TraffiVid.png"]
    },
    {
        name: "TurkeyElectionGenerator",
        description: "Election prediction and data simulation system.",
        language: "Python",
        category: "Data",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_datascience-machinelearning-python-activity-7360725219096817664-oahx?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/TurkeyElectionGenerator",
        icon: "assets/icon/turkeyelection.png",
        screenshots: ["Turkeyelection.png"]
    },
    {
        name: "Unschooledd",
        description: "Startup landing page.",
        language: "PHP",
        category: "Web",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_edtech-alternativeeducation-webdevelopment-activity-7369335156437983233-I8cy?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/Unschooledd",
        icon: "assets/icon/unschooledd.png",
        screenshots: ["Unschooledd.png"]
    },
    {
        name: "ValueVault",
        description: "Financial analysis and stock market data tools.",
        language: "Python",
        category: "Data",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_30gaesnde30proje-17of30-fintech-activity-7362162740469063680-wOnd?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/ValueVault",
        icon: "assets/icon/valuevault.png",
        screenshots: ["Valuevault.png"]
    },
    {
        name: "Yemezler",
        description: "AI-powered food recommendation system with real-time suggestions.",
        language: "Python",
        category: "AI",
        linkedin: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7351161621655785472",
        github: "https://github.com/Tamerefe/Yemezler",
        icon: "assets/icon/yemezler.png",
        screenshots: ["Yemezler.png"]
    },
    {
        name: "Farm Weather App",
        description: "Agricultural weather monitoring and prediction application.",
        language: "JavaScript",
        category: "Web",
        linkedin: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7351914469062500353",
        github: "https://github.com/Tamerefe/Weather_Forecast_System_for_Agriculture",
        icon: "assets/icon/farmweather.png",
        screenshots: ["farmweather.png"]
    },
    {
        name: "Fifa World Cup 2026",
        description: "Interactive FIFA World Cup 2026 tournament simulation and statistics.",
        language: "Python",
        category: "Games",
        linkedin: "https://www.linkedin.com/posts/tamerakipek_fifaworldcup-worldcup2026-fifa2026-activity-7401357248318525440-bb3a?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTG4GsBYXtoh5w0GB_V5RWQKyTTfw55jyI",
        github: "https://github.com/Tamerefe/World_Cup_Draw_Simulation_2026",
        icon: "assets/icon/fifa.png",
        screenshots: ["Fifa.png"]
    }
];

// Filter categories
const filterCategories = ['All', 'Python', 'Web', 'C/C++', 'Java', 'SQL', 'Tools/AI'];

let activeFilter = 'All';

// Initialize filters
function renderFilters() {
    const filterContainer = document.getElementById('filterContainer');
    filterCategories.forEach(category => {
        const btn = document.createElement('button');
        btn.className = 'filter-btn';
        if (category === 'All') btn.classList.add('active');
        btn.textContent = category;
        btn.setAttribute('data-filter', category);
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = category;
            renderProjects();
        });
        filterContainer.appendChild(btn);
    });
}

// Filter projects
function getFilteredProjects() {
    if (activeFilter === 'All') return projects;
    
    const filterMap = {
        'Python': ['Python'],
        'Web': ['JavaScript', 'CSS', 'HTML', 'EJS', 'PHP'],
        'C/C++': ['C', 'C++'],
        'Java': ['Java'],
        'SQL': ['SQL'],
        'Tools/AI': ['AI', 'Tools']
    };

    const allowedLanguages = filterMap[activeFilter] || [];
    const allowedCategories = filterMap[activeFilter] || [];

    return projects.filter(p => 
        allowedLanguages.includes(p.language) || 
        allowedCategories.includes(p.category)
    );
}

// Render projects
function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = '';
    const filtered = getFilteredProjects();
    
    filtered.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        
        const iconHTML = project.icon.startsWith('assets/') ? 
            `<img src="${project.icon}" alt="${project.name} icon" class="project-icon-image">` : 
            project.icon;
        
        const description = getProjectDescription(project.name);
        
        card.innerHTML = `
            <div class="project-logo-container" data-linkedin="${project.linkedin}" style="cursor: pointer;">
                <div class="project-icon">${iconHTML}</div>
            </div>
            <h3 class="project-title">${project.name}</h3>
            <p class="project-description">${description}</p>
            <div class="project-meta">
                <span class="project-chip language">${project.language}</span>
                <span class="project-chip">${project.category}</span>
            </div>
        `;
        
        // Add click listener to logo
        card.querySelector('.project-logo-container').addEventListener('click', () => {
            openLinkedInModal(project.linkedin);
        });
        
        grid.appendChild(card);
    });
}

// LinkedIn Modal Functions
function openLinkedInModal(linkedInId) {
    let modal = document.getElementById('linkedinModal');
    
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'linkedinModal';
        modal.className = 'linkedin-modal';
        document.body.appendChild(modal);
    }
    
    // Find the project from the projects array
    const currentProject = projects.find(p => p.linkedin === linkedInId);
    const projectIndex = projects.indexOf(currentProject);
    
    // Use the LinkedIn URL directly
    const linkedInUrl = linkedInId;
    
    // Get random 1-3 screenshots for this project
    const screenshots = getRandomScreenshots(projectIndex);
    const screenshotsHTML = screenshots.map(img => 
        `<img src="assets/project/${img}" alt="Project screenshot" class="linkedin-screenshot">`
    ).join('');
    
    const description = getProjectDescription(currentProject.name);
    
    modal.innerHTML = `
        <div class="linkedin-modal-content">
            <button class="linkedin-modal-close" onclick="closeLinkedInModal()">✕</button>
            <div class="linkedin-modal-body">
                <div class="linkedin-project-header">
                    <div class="linkedin-project-icon">
                        ${currentProject.icon.startsWith('assets/') ? 
                            `<img src="${currentProject.icon}" alt="${currentProject.name} icon" class="project-icon-img">` : 
                            currentProject.icon
                        }
                    </div>
                    <div class="linkedin-project-info">
                        <h2 class="linkedin-project-title">${currentProject.name}</h2>
                        <p class="linkedin-project-description">${description}</p>
                        <div class="linkedin-project-meta">
                            <span class="linkedin-chip">${currentProject.language}</span>
                            <span class="linkedin-chip">${currentProject.category}</span>
                        </div>
                    </div>
                </div>
                
                ${screenshots.length > 0 ? `
                <div class="linkedin-screenshots">
                    <h3 class="linkedin-screenshots-title">${t('linkedin_screenshots')}</h3>
                    <div class="linkedin-screenshots-grid">
                        ${screenshotsHTML}
                    </div>
                </div>
                ` : ''}
                
                <div class="linkedin-modal-links">
                    <div class="linkedin-link-section">
                        <h3 class="linkedin-link-title">${t('linkedin_post_title')}</h3>
                        <p class="linkedin-link-description">${t('linkedin_post_desc')}</p>
                        <a href="${linkedInUrl}" target="_blank" class="linkedin-modal-button linkedin-btn">
                            <span class="button-icon">in</span>
                            ${t('linkedin_open_linkedin')}
                        </a>
                    </div>
                    
                    <div class="linkedin-link-section">
                        <h3 class="linkedin-link-title">${t('linkedin_repo_title')}</h3>
                        <p class="linkedin-link-description">${t('linkedin_repo_desc')}</p>
                        <a href="${currentProject.github}" target="_blank" class="linkedin-modal-button github-btn">
                            <span class="button-icon">⚙</span>
                            ${t('linkedin_open_github')}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Get random screenshots - evenly distributed
function getRandomScreenshots(projectIndex) {
    // Get screenshots for the specific project from the projects array
    const project = projects[projectIndex];
    if (!project || !project.screenshots) {
        return [];
    }
    return project.screenshots;
}

function closeLinkedInModal() {
    const modal = document.getElementById('linkedinModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal on outside click
document.addEventListener('click', (e) => {
    const modal = document.getElementById('linkedinModal');
    if (modal && e.target === modal) {
        closeLinkedInModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLinkedInModal();
    }
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('is-scrolled');
    } else {
        navbar.classList.remove('is-scrolled');
    }
});

// Smooth scroll for nav links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Initialize
document.getElementById('langToggle').addEventListener('click', () => {
    const newLang = currentLanguage === 'en' ? 'tr' : 'en';
    setLanguage(newLang);
    
    // Reset typing animation when language changes
    charIndexTyping = 0;
    textIndexTyping = 0;
    if (typingTimeout) clearTimeout(typingTimeout);
    typeElement.textContent = '';
    animationEnabled = true;
    typeText();
});

// Update language toggle text
function updateLangToggle() {
    const langToggle = document.getElementById('langToggle');
    langToggle.textContent = currentLanguage === 'en' ? 'ENG' : 'TR';
}

// Set initial state
updateLangToggle();
document.documentElement.lang = currentLanguage;

// Initialize page with current language
updatePageTranslations();

renderFilters();
renderProjects();
renderCodeSnippet('index-config.js');

// Set initial language for footer
const languageSpan = document.getElementById('fileLanguage');
if (languageSpan) {
    languageSpan.textContent = 'JavaScript';
}

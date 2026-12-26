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
        hero_value: 'Software Engineering student building desktop tools and web apps with Python and JavaScript.',
        hero_contact: 'Contact',
        hero_download_cv: 'Download CV',
        hero_location: 'Location',
        hero_location_value: 'Northern Cyprus Famagusta / Turkey Samsun',
        hero_open_to: 'Open to',
        hero_opportunities: 'Opportunities',
        hero_email: 'Email',

        // Code Editor
        code_editor_label: 'Live Configuration System',

        // About Section
        about_heading: 'About',
        about_text: 'I study Software Engineering at Eastern Mediterranean University. I enjoy building small tools that solve everyday problems, from tracking expenses to choosing a drink with dinner. I also experiment with data analysis and computer vision.',

        // Contact Section
        contact_heading: 'Let\'s Talk',
        contact_subtext: 'Always interested in new projects. Feel free to reach out.',
        contact_github: 'GitHub',
        contact_linkedin: 'LinkedIn',

        // Footer
        footer_copyright: '© 2026 Tamer Akipek. All rights reserved.',

    },
    tr: {
        // Navigation
        nav_projects: 'Projeler',
        nav_skills: 'Yetenekler',
        nav_about: 'Hakkında',
        nav_contact: 'İletişim',

        // Hero Section
        hero_value: 'Yazılım mühendisliği öğrencisiyim. Python ve JavaScript ile masaüstü araçları ve web uygulamaları geliştiriyorum.',
        hero_contact: 'İletişim',
        hero_download_cv: 'CV İndir',
        hero_location: 'Konum',
        hero_location_value: 'Kuzey Kıbrıs Gazimağusa / Türkiye Samsun',
        hero_open_to: 'Açık',
        hero_opportunities: 'Fırsatlar',
        hero_email: 'E-posta',

        // Code Editor
        code_editor_label: 'Canlı Yapılandırma Sistemi',

        // About Section
        about_heading: 'Hakkında',
        about_text: 'Doğu Akdeniz Üniversitesinde Yazılım Mühendisliği okuyorum. Harcamaları takip etmekten yemekle birlikte içecek seçmeye kadar günlük işleri kolaylaştıran araçlar geliştiriyorum. Veri analizi ve bilgisayarlı görü üzerine de denemeler yapıyorum.',

        // Contact Section
        contact_heading: 'Konuşalım',
        contact_subtext: 'Her zaman yeni projelerle ilgileniyorum. Bana ulaşmaktan çekinmeyin.',
        contact_github: 'GitHub',
        contact_linkedin: 'LinkedIn',

        // Footer
        footer_copyright: '© 2026 Tamer Akipek. Tüm Hakları Saklıdır.',

    }
};

let currentLanguage = localStorage.getItem('siteLanguage') === 'tr' ? 'tr' : 'en';

// Store config values to preserve them
let heroLocationValue = 'Northern Cyprus Famagusta / Turkey Samsun';
let heroOpenToValue = 'Opportunities';

// About section chips translations
function t(key) {
    return translations[currentLanguage]?.[key] || translations.en[key] || key;
}

function setLanguage(lang) {
    if (!translations[lang]) return;

    if (lang === currentLanguage) return;
    currentLanguage = lang;
    codeSnippets['index-config.js'] = codeSnippets['index-config.js'].replace(
        /(language<\/span>: <span class="string">)(en|tr)/, '$1' + lang);
    const key = Array.from(document.querySelectorAll('.config-key')).find(el => el.textContent === 'language');
    if (key && !key.closest('.editable-config')?.matches(':focus')) {
        key.nextElementSibling.nextElementSibling.textContent = lang;
    }
    localStorage.setItem('siteLanguage', lang);

    // Update HTML lang attribute
    document.documentElement.lang = lang;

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
    if (heroBtn) heroBtn.textContent = local('View projects ↓', 'Projeleri gör ↓');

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
    if (editorInfo) editorInfo.innerHTML = local('Edit the values to preview changes. Refresh to reset.', 'Değerleri değiştirerek sonucu gör. Sıfırlamak için sayfayı yenile.');

    // Projects Section
    const projectsHeading = document.querySelector('.projects .section-heading');
    if (projectsHeading) projectsHeading.textContent = t('nav_projects');

    const projectsIntro = document.querySelector('.projects-intro');
    if (projectsIntro) projectsIntro.textContent = local('Try a mini demo or open a project for details and source code.', 'Mini demoları dene veya detaylar ve kaynak kodu için bir proje seç.');

    renderFilters();
    renderProjects();

    // About Section
    const aboutHeading = document.querySelector('.about .section-heading');
    if (aboutHeading) aboutHeading.textContent = t('about_heading');

    const aboutText = document.querySelector('.about-text');
    if (aboutText) aboutText.textContent = t('about_text');

    renderSkills();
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
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { typeElement.textContent = 'Tamer Akipek'; return; }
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
<span class="keyword">value</span>: <span class="string">Software Engineering student building desktop tools and web apps with Python and JavaScript.</span>;
<span class="keyword">location</span>: <span class="string">Northern Cyprus Famagusta / Turkey Samsun</span>;
<span class="keyword">open_to</span>: <span class="string">Opportunities</span>;
<span class="keyword">email</span>: <span class="string">tamerakipek@gmail.com</span>;
<span class="keyword">language</span>: <span class="string">${currentLanguage}</span>;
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
    <span class="string">"Web Development"</span>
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

        for (const key of ['expertise', 'languages']) {
            if (Array.isArray(config[key])) {
                document.getElementById(key).replaceChildren(...config[key].map(item => {
                    const li = document.createElement('li');
                    li.textContent = item;
                    return li;
                }));
            }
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
// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('is-scrolled');
    } else {
        navbar.classList.remove('is-scrolled');
    }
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

function local(en, tr) {
    return currentLanguage === 'tr' ? tr : en;
}

const menu = document.getElementById('navToggle');
const navigation = document.getElementById('navigation');
function toggleMenu(open) {
    menu.setAttribute('aria-expanded', open);
    navigation.classList.toggle('open', open);
}
menu.onclick = () => toggleMenu(!navigation.classList.contains('open'));
document.addEventListener('click', event => {
    if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
        toggleMenu(false);
        menu.focus();
    }
});
document.querySelectorAll('.editor-tab').forEach(tab => {
    tab.onkeydown = event => {
        if (['Enter', ' '].includes(event.key)) {
            event.preventDefault();
            tab.click();
        }
    };
});

function renderSkills() {
    menu.textContent = local('Menu', 'Menü');
    const language = document.getElementById('langToggle');
    language.textContent = local('TR', 'EN');
    language.setAttribute('aria-label', local('Türkçeye geç', 'Switch to English'));
    document.getElementById('licenses').textContent = local(
        'English B2 · Commercial drone pilot (İHA-1) · Driving licence',
        'İngilizce B2 · Ticari İHA pilotu (İHA-1) · Sürücü belgesi');
    document.querySelector('.skills .section-heading').textContent = local('Skills in practice', 'Projelerde kullandığım beceriler');
    const groups = [
        ['languages', local('Languages', 'Programlama dilleri'), ['Python', 'JavaScript', 'C', 'Java', 'SQL'], '30day-30sql-project'],
        ['tools', local('Tools & frameworks', 'Araçlar ve kütüphaneler'), ['Git', 'PyQt', 'Flask', 'HTML', 'CSS'], 'azgelir'],
        ['expertise', local('Areas of practice', 'Çalışma alanları'), local(['Desktop apps', 'Web development', 'Data analysis'], ['Masaüstü', 'Web geliştirme', 'Veri analizi']), 'valuevault']
    ];
    document.querySelector('.skills-grid').innerHTML = groups.map(([id, title, items, example], i) => {
        const project = projects.find(p => p.id === example);
        return `<article><span class="skill-symbol" aria-hidden="true">${['&lt;/&gt;', '{ }', '∑'][i]}</span>
            <h3>${title}</h3><ul id="${id}">${items.map(item => `<li>${item}</li>`).join('')}</ul>
            <a href="#project/${example}">${local('Example', 'Örnek')} · ${project.name} ↗</a></article>`;
    }).join('');
}

let activeFilter = featuredProjects.length ? 'featured' : 'all';
function projectFilters() {
    return [
        ['featured', local('Featured', 'Öne çıkanlar'), p => featuredProjects.includes(p)],
        ['demo', 'Mini demo', p => p.demo],
        ['all', local('All', 'Tümü'), () => true],
        ['web', 'Web', p => p.category === 'Web'],
        ['python', 'Python', p => p.language === 'Python'],
        ['games', local('Games', 'Oyunlar'), p => p.category === 'Games'],
        ['c', 'C/C++', p => ['C', 'C++'].includes(p.language)],
        ['java', 'Java', p => p.language === 'Java'],
        ['sql', 'SQL', p => p.language === 'SQL'],
        ['tools', local('Tools / AI', 'Araçlar / YZ'), p => ['Tools', 'AI'].includes(p.category)]
    ];
}

function renderFilters() {
    const filters = projectFilters();
    const container = document.getElementById('filterContainer');
    container.replaceChildren();
    for (const [id, label, test] of filters) {
        if (id === 'featured' && !featuredProjects.length) continue;
        const button = document.createElement('button');
        button.textContent = label + ' · ' + projects.filter(test).length;
        button.setAttribute('aria-pressed', id === activeFilter);
        button.onclick = () => {
            activeFilter = id;
            for (const item of container.children) item.setAttribute('aria-pressed', item === button);
            renderProjects();
        };
        container.append(button);
    }
}

function projectPreview(p) {
    if (p.image) return `<img loading="lazy" decoding="async" alt="" src="assets/project/${p.image}">`;
    return `<div class="repo-cover" aria-hidden="true"><b>&lt;/&gt;</b>${p.name}<small>${p.language} · GitHub</small></div>`;
}

function renderProjects() {
    const [, , matches] = projectFilters().find(([id]) => id === activeFilter);
    const visible = activeFilter === 'featured' ? featuredProjects : projects.filter(matches);
    document.getElementById('projectsGrid').innerHTML = visible.map(p =>
        `<article class="work">
            <div class="cover">${projectPreview(p)}</div>
            <div class="work-content">
                <small>${p.language} · ${categoryLabel(p.category)}</small>
                <h3><a href="#project/${p.id}">${p.name}</a></h3>
                <p>${local(...p.description)}</p>
                <div class="actions">
                    ${p.demo ? demoLink(p) : `<span>${local('Details', 'Detaylar')} →</span>`}
                    <a href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>
                </div>
            </div>
        </article>`).join('');
}

function categoryLabel(category) {
    return local(category, ({Repository:'Depo', Database:'Veritabanı', Learning:'Alıştırmalar', Embedded:'Gömülü sistemler',
        Desktop:'Masaüstü', Games:'Oyunlar', Tools:'Araçlar', AI:'Yapay zekâ', Creative:'Yaratıcı kodlama',
        Simulation:'Simülasyon', Data:'Veri', Mobile:'Mobil'})[category] || category);
}

function demoLink(p) {
    return `<a class="try" href="#demo/${p.id}">${local('Try demo', 'Demoyu dene')} ↗</a>`;
}

// Hash routes also work under a GitHub Pages repository subdirectory.
const detail = document.getElementById('projectDialog');
const detailBody = document.getElementById('detailBody');
function showRoute() {
    const route = location.hash.match(/^#(project|demo)\/([^/]+)$/);
    const p = route && projects.find(item => item.id === route[2]);
    if (!p) {
        detail.close();
        return;
    }
    const demo = route[1] === 'demo' && p.demo;
    detail.querySelector('.dismiss').setAttribute('aria-label', local('Close', 'Kapat'));
    detailBody.innerHTML = `<small>${p.language} · ${categoryLabel(p.category)}</small>
        <h2 id="detailTitle">${p.name}</h2><p>${local(...p.description)}</p>
        ${demo ? '<section id="demo"></section>' :
            projectPreview(p)}
        <div class="actions">
            ${demo ? `<a href="#project/${p.id}">${local('Screenshot','Ekran görüntüsü')}</a>` : p.demo ? demoLink(p) : ''}
            <a href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>
            ${p.linkedin ? `<a href="${p.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>` : ''}
        </div>`;
    if (demo) demos[p.demo](document.getElementById('demo'));
    if (!detail.open) detail.showModal();
    detail.scrollTop = 0;
    detail.querySelector('.dismiss').focus();
}
detail.addEventListener('click', event => {
    if (event.target === detail) detail.close();
});
detail.onclose = () => {
    if (/^#(project|demo)\//.test(location.hash)) {
        history.replaceState(null, '', location.pathname + location.search + '#projects');
        if (scrollY < 10) document.getElementById('projects').scrollIntoView();
    }
};
window.addEventListener('hashchange', showRoute);
document.documentElement.lang = currentLanguage;
updatePageTranslations();
renderCodeSnippet('index-config.js');
showRoute();

async function refreshFeatured() {
    if (!await syncPins()) return;
    if (activeFilter === 'featured' && !featuredProjects.length) activeFilter = 'all';
    renderFilters();
    renderProjects();
    if (!detail.open) showRoute();
}
refreshFeatured();

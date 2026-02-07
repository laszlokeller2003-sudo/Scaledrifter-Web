document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Dark Mode Logic ---
    const themeToggle = document.createElement('div');
    themeToggle.className = 'lang-toggle';
    themeToggle.id = 'theme-toggle';
    themeToggle.textContent = '🌙';
    themeToggle.style.marginLeft = '10px';
    
    // Add to navbar
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) navLinks.appendChild(themeToggle);

    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const newTheme = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });

    // --- 2. Language Logic ---
    const langSwitch = document.getElementById('lang-switch');
    // Check if ID is 'lang-toggle' or 'lang-switch' based on HTML
    const toggleBtn = document.getElementById('lang-toggle') || document.getElementById('lang-switch');
    let currentLang = 'de'; // Default to DE for DACH market

    const translations = {
        en: {
            nav: { home: 'Home', features: 'Features', pricing: 'Pricing', dashboard: 'Dashboard' },
            hero: { title: 'Real Estate Intelligence.<br>Elevated.', subtitle: 'AI solutions for everybody. The most advanced bot for lead qualification and market analysis.', cta_primary: 'Get Started', cta_secondary: 'View Demo' },
            features: {
                title: 'The Future of Sales',
                f1_title: 'Smart Lead Scoring', f1_desc: 'Our Purchase Potential Score (e.g. 85/100) instantly shows you who is ready to buy.',
                f2_title: 'Real-time Market Intel', f2_desc: 'Use real-time data to give buyers confidence and accelerate decisions.',
                f3_title: 'Financial Pre-Check', f3_desc: 'Integrated financial calculator checks creditworthiness beforehand.'
            },
            pricing: {
                title: 'Pricing that Scales',
                standard: { name: 'Standard', price: '€149', f1: '1 Property Bot', f2: 'Standard Qualification', f3: 'Email Support', cta: 'Select' },
                professional: { name: 'Professional', price: '€349', badge: 'Popular', f1: 'Unlimited Bots', f2: 'Full Purchase Score', f3: 'Real-time Market Analysis', f4: 'Priority Support', cta: 'Upgrade Now' },
                enterprise: { name: 'Enterprise', price: 'Custom', f1: 'Full CRM Integration', f2: 'Custom AI Persona', f3: 'API Access', cta: 'Contact Us' }
            },
            bot: {
                intro: "Hello! I'm ScaleDrifter. Looking for a property or selling?",
                looking: "I am looking to buy.",
                budget: "Great! What is your approximate budget?",
                budget_response: "Around €500k - €700k.",
                qualify: "Understood. I have found 3 matches with high ROI potential. Shall I send them?",
                done: "Perfect. I've prepared the exposé for you."
            },
            footer: { rights: '© 2026 ScaleDrifter. All rights reserved.' },
            testimonials: {
                title: 'What our partners say',
                t1: '"ScaleDrifter has completely transformed how we qualify leads. The bot feels incredibly human."',
                t2: '"The financial pre-check saves us hours every week. A game changer for high-end real estate."'
            },
            faq: {
                title: "Frequently Asked Questions",
                q1: "Can I cancel anytime?", a1: "Yes, all plans are monthly subscriptions. You can cancel or upgrade at any time with no hidden fees.",
                q2: "How accurate is the AI scoring?", a2: "Our AI analyzes over 50 data points per interaction. In A/B tests, leads with a score >80 convert 3x faster.",
                q3: "Is my data secure?", a3: "Absolutely. We are GDPR compliant and host all data on encrypted servers in Frankfurt, Germany."
            }
        },
        de: {
            nav: { home: 'Startseite', features: 'Funktionen', pricing: 'Preise', dashboard: 'Dashboard' },
            hero: { title: 'Immobilien Intelligenz.<br>Erhöht.', subtitle: 'KI-Lösungen für alle. Der fortschrittlichste Bot für Lead-Qualifizierung und Marktanalyse.', cta_primary: 'Loslegen', cta_secondary: 'Demo ansehen' },
            features: {
                title: 'Die Zukunft des Vertriebs',
                f1_title: 'Smart Lead Scoring', f1_desc: 'Unser Kaufpotenzial-Score (z.B. 85/100) zeigt Ihnen sofort, wer wirklich bereit ist zu kaufen.',
                f2_title: 'Real-time Market Intel', f2_desc: 'Nutzen Sie Echtzeit-Marktdaten, um Käufern Sicherheit zu geben.',
                f3_title: 'Finanzcheck', f3_desc: 'Der integrierte Finanzierungs-Rechner prüft die Bonität vorab.'
            },
            pricing: {
                title: 'Preise, die skalieren',
                standard: { name: 'Standard', price: '€149', f1: '1 Objekt-Bot', f2: 'Standard-Qualifizierung', f3: 'E-Mail Support', cta: 'Wählen' },
                professional: { name: 'Professional', price: '€349', badge: 'Meistgewählt', f1: 'Unbegrenzte Bots', f2: 'Voller Kaufpotenzial-Score', f3: 'Echtzeit-Marktanalyse', f4: 'Prio-Support', cta: 'Jetzt Upgraden' },
                enterprise: { name: 'Enterprise', price: 'Individuell', f1: 'Volle CRM-Integration', f2: 'Eigene KI-Persona', f3: 'API-Zugriff', cta: 'Kontaktieren' }
            },
            bot: {
                intro: "Hallo! Ich bin ScaleDrifter. Suchen Sie eine Immobilie oder verkaufen Sie?",
                looking: "Ich suche zum Kauf.",
                budget: "Verstehe. Wie hoch ist Ihr ungefähres Budget?",
                budget_response: "Etwa 500.000€ - 700.000€.",
                qualify: "Alles klar. Ich habe 3 passende Objekte mit hohem Wertsteigerungspotenzial gefunden.",
                done: "Perfekt. Das Exposé ist unterwegs."
            },
            footer: { rights: '© 2026 ScaleDrifter. Alle Rechte vorbehalten.' },
            testimonials: {
                title: 'Was unsere Partner sagen',
                t1: '"ScaleDrifter hat unsere Lead-Qualifizierung komplett verändert. Der Bot fühlt sich unglaublich menschlich an."',
                t2: '"Der Finanz-Check spart uns jede Woche Stunden. Ein Game Changer für High-End Immobilien."'
            },
            faq: {
                title: "Häufig gestellte Fragen",
                q1: "Kann ich jederzeit kündigen?", a1: "Ja, alle Pläne sind monatlich kündbar. Keine versteckten Gebühren.",
                q2: "Wie genau ist das Scoring?", a2: "Unsere KI analysiert über 50 Datenpunkte. Leads mit Score >80 konvertieren 3x schneller.",
                q3: "Sind meine Daten sicher?", a3: "Absolut. Wir sind GDPR-konform und hosten alle Daten verschlüsselt in Frankfurt."
            }
        }
    };

    function updateLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const keys = key.split('.');
            let value = translations[lang];
            keys.forEach(k => { if (value) value = value[k]; });
            if (value) element.innerHTML = value;
        });
        if (toggleBtn) toggleBtn.textContent = lang === 'de' ? 'DE | EN' : 'EN | DE';
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            currentLang = currentLang === 'de' ? 'en' : 'de';
            updateLanguage(currentLang);
            // Restart Bot if on Home
            if(window.location.pathname.endsWith('index.html') || window.location.pathname === '/' ) {
                startBotDemo(currentLang);
            }
        });
    }

    // --- 3. Chat Bot Logic (Hero) ---
    let botTimeouts = []; // Store timeouts to clear them on language switch

    function startBotDemo(lang) {
        const botBody = document.querySelector('.bot-body');
        if (!botBody) return;

        // STOP existing sequence
        botTimeouts.forEach(t => clearTimeout(t));
        botTimeouts = [];
        
        botBody.innerHTML = ''; // Reset UI
        
        const t = translations[lang].bot; // Strict language selection
        const sequence = [
            { text: t.intro, sender: 'bot', delay: 500 },
            { text: t.looking, sender: 'user', delay: 2000 },
            { text: t.budget, sender: 'bot', delay: 3500 },
            { text: t.budget_response, sender: 'user', delay: 5500 },
            { text: t.qualify, sender: 'bot', delay: 7000 },
            { type: 'widget', sender: 'bot', delay: 7500 }
        ];

        let i = 0;
        function playStep() {
            if (i >= sequence.length) return;
            const step = sequence[i];
            
            const timerId = setTimeout(() => {
                if (step.type === 'widget') {
                    // Inject the visual widget
                    const widgetHTML = `
                     <div class="widget" style="animation: fadeIn 0.5s">
                        <div class="widget-title">Market Analysis</div>
                         <div class="score-display">
                            <div class="score-value">94</div>
                            <div class="score-total">/100</div>
                         </div>
                         <div style="margin-top: 10px;">
                            <span class="market-status"><span class="status-dot"></span>High Demand</span>
                         </div>
                     </div>`;
                    botBody.insertAdjacentHTML('beforeend', widgetHTML);
                    
                    // SAVE LEAD TO LOCAL STORAGE
                    const lead = {
                        name: "Potential Buyer (Demo)",
                        desc: step.text || "High Budget Inquiry",
                        score: 94,
                        status: "New Lead",
                        timestamp: new Date().toISOString()
                    };
                    const existing = JSON.parse(localStorage.getItem('leads') || '[]');
                    if(!existing.some(l => l.timestamp > new Date(Date.now() - 60000).toISOString())) {
                        existing.unshift(lead);
                        localStorage.setItem('leads', JSON.stringify(existing));
                    }

                } else {
                    // Chat Bubble
                    const bubble = document.createElement('div');
                    bubble.style.cssText = `
                        padding: 10px 15px; 
                        border-radius: 12px; 
                        margin-bottom: 10px; 
                        max-width: 80%; 
                        font-size: 0.9rem;
                        line-height: 1.4;
                        animation: fadeIn 0.3s;
                        ${step.sender === 'user' 
                            ? 'background: var(--primary-color); color: var(--bg-color); align-self: flex-end; margin-left: auto;' 
                            : 'background: var(--bg-color); border: 1px solid var(--border-color); color: var(--text-color);'}
                    `;
                    bubble.textContent = step.text;
                    botBody.appendChild(bubble);
                }
                botBody.scrollTo(0, botBody.scrollHeight);
                i++;
                playStep();
            }, step.delay);
            
            botTimeouts.push(timerId);
        }
        playStep();
    }


    // --- 4. Cookie Consent Logic ---
    const cookieBanner = document.createElement('div');
    cookieBanner.id = 'cookie-banner';
    cookieBanner.style.cssText = `
        position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
        background: var(--card-bg); padding: 16px 24px; border-radius: 50px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1); border: 1px solid var(--border-color);
        display: none; align-items: center; gap: 20px; z-index: 2000;
        width: 90%; max-width: 500px;
    `;
    cookieBanner.innerHTML = `
        <span style="font-size: 0.9rem; color: var(--text-color);">We use cookies to enhance your experience.</span>
        <button id="accept-cookies" style="
            background: var(--primary-color); color: var(--bg-color);
            border: none; padding: 8px 20px; border-radius: 20px;
            cursor: pointer; font-weight: 600; font-size: 0.85rem;
        ">Accept</button>
    `;
    document.body.appendChild(cookieBanner);
    
    if(!localStorage.getItem('cookiesAccepted')) {
        setTimeout(() => { cookieBanner.style.display = 'flex'; }, 2000);
    }
    
    document.getElementById('accept-cookies').addEventListener('click', () => {
        localStorage.setItem('cookiesAccepted', 'true');
        cookieBanner.style.display = 'none';
    });

    // Initialize
    updateLanguage(localStorage.getItem('lang') || 'de');
    if(document.querySelector('.bot-body')) startBotDemo(localStorage.getItem('lang') || 'de');

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
});

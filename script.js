// script.js - Gustavo Goedert Portfolio

document.addEventListener('DOMContentLoaded', function () {

    // =============================================
    // 1. Inicialização do AOS (Animate On Scroll)
    // =============================================
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-quart',
            once: true,
            offset: 100
        });
    }

    // =============================================
    // 2. Partículas de fundo no Hero
    // =============================================
    if (document.getElementById('particles-js')) {
        tsParticles.load("particles-js", {
            background: { color: { value: "transparent" } },
            fpsLimit: 60,
            particles: {
                color: { value: ["#0ea5ff", "#ffffff"] },
                links: { enable: false },
                move: { enable: true, speed: 0.7, direction: "none", random: true, straight: false, outModes: "out" },
                number: { density: { enable: true, area: 1200 }, value: 32 },
                opacity: { value: 0.16, random: true },
                shape: { type: "circle" },
                size: { value: { min: 0.7, max: 2.4 }, random: true }
            },
            detectRetina: true
        });

        // Reduce intensity on small screens
        function throttleParticlesForMobile(){
            if(window.innerWidth < 600){
                tsParticles.domItem(0)?.refresh();
                tsParticles.domItem(0)?.options.particles.number.value = 18;
            }
        }
        window.addEventListener('resize', throttleParticlesForMobile);
        throttleParticlesForMobile();
    }

    // =============================================
    // 3. Sistema de Idiomas
    // =============================================
    const languageSelector = document.getElementById('languageSelector');

    function changeLanguage(lang) {
        // Atualiza todos os elementos com data-pt, data-en ou data-es
        document.querySelectorAll('[data-pt], [data-en], [data-es]').forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text !== null) {
                el.textContent = text.trim();
            }
        });

        // Atualiza o atributo lang da página
        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;

        // Salva a preferência do usuário
        localStorage.setItem('preferredLang', lang);
    }

    // Detecta o idioma do navegador
    function detectBrowserLanguage() {
        const browserLang = (navigator.language || navigator.userLanguage || 'pt').toLowerCase();

        if (browserLang.startsWith('pt')) return 'pt';
        if (browserLang.startsWith('en')) return 'en';
        if (browserLang.startsWith('es')) return 'es';

        return 'pt'; // fallback
    }

    // Ao carregar a página
    const savedLang = localStorage.getItem('preferredLang');
    const initialLang = savedLang || detectBrowserLanguage();

    languageSelector.value = initialLang;
    changeLanguage(initialLang);

    // Evento de mudança no seletor
    languageSelector.addEventListener('change', function () {
        changeLanguage(this.value);
    });

    // =============================================
    // 4. Scroll suave para Serviços
    // =============================================
    const scrollButtons = document.querySelectorAll('[onclick="scrollToServices()"]');
    scrollButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            document.getElementById('services').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});

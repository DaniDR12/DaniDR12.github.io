// ============================================================
// i18n — ES / EN. Each key maps to the element id of the same
// name (camelCase -> kebab-case). Keys ending in "Html" use innerHTML.
// ============================================================
const translations = {
    es: {
        navFocus: 'enfoque',
        navAbout: 'perfil',
        navProjects: 'proyectos',
        navStatus: 'estado',
        navContact: 'contacto',

        heroKicker: 'Disponible para prácticas / Erasmus · Otoño 2026',
        heroTitleHtml: 'Construyo y aseguro infraestructura <span class="hl">de verdad</span>.',
        heroSub: 'Estudiante de Ingeniería Informática enfocado en seguridad, administración de sistemas y automatización. Diseño, despliego y endurezco mi propia infraestructura para entender cómo se ataca y, sobre todo, cómo se defiende.',
        ctaCv: 'Descargar CV',
        ctaContact: 'Contacto',
        termHintHtml: 'escribe <kbd>help</kbd> para ver comandos · <kbd>Tab</kbd> autocompleta',

        m1Label: 'Homelab',
        m1Value: 'Proxmox · 24/7',
        m2Label: 'Monitorización',
        m2Value: 'Grafana + Prometheus',
        m3Label: 'Acceso remoto',
        m3Value: 'VPN mesh (Tailscale)',
        m4Label: 'Plataformas',

        focusEyebrow: 'Áreas de enfoque',
        focusTitle: 'Qué hago',
        f1Title: 'Hardening de sistemas',
        f1Desc: 'Reducción de superficie de ataque en servicios expuestos: autenticación por clave, mínimos privilegios y configuración segura por defecto.',
        f2Title: 'Redes y acceso seguro',
        f2Desc: 'Acceso remoto sin exponer puertos mediante VPN mesh, segmentación de servicios y control de quién llega a qué.',
        f3Title: 'Monitorización y detección',
        f3Desc: 'Visibilidad completa del entorno: métricas, alertas y comprobaciones de disponibilidad para detectar anomalías antes de que escalen.',
        f4Title: 'Automatización',
        f4Desc: 'Infraestructura reproducible y tareas repetitivas convertidas en código: despliegues con contenedores, scripts y pipelines.',

        aboutEyebrow: 'Perfil',
        aboutTitle: 'Sobre mí',
        aboutP1Html: '<strong>Estudio Ingeniería Informática</strong> y dedico buena parte de mi tiempo libre a levantar y mantener infraestructura propia: un homelab con Proxmox, contenedores Docker, monitorización (Grafana, Prometheus, Uptime Kuma) y una VPN mesh con Tailscale para acceder a todo de forma segura desde cualquier sitio.',
        aboutP2Html: 'Me interesa especialmente el <strong>lado ofensivo y defensivo de la seguridad</strong>: redes, hardening de servicios expuestos y buenas prácticas de despliegue. Aprendo rompiendo mis propios sistemas y documentando cómo protegerlos.',
        aboutP3Html: 'También desarrollo un <strong>bot de trading algorítmico</strong> sobre Freqtrade con modelos propios de machine learning (LightGBM), lo que me ha dado disciplina en automatización, gestión de datos y operación continua de servicios.',
        skillsLegend: 'nivel / 10',
        stackInfra: 'Infraestructura & Self-Hosting',
        stackDev: 'Desarrollo & Automatización',
        stackSec: 'Seguridad',
        skillHardening: 'Hardening & despliegue seguro',

        projectsEyebrow: 'Trabajo',
        projectsTitle: 'Proyectos',
        gasTitle: 'Monitor de Consumo de Combustible',
        gasDesc: 'Aplicación web full-stack (frontend, backend y base de datos) construida íntegramente con IA como ejercicio controlado de "vibecoding", evaluando sus límites y riesgos.',
        grouptaskTitle: 'Group Task',
        grouptaskDesc: 'Gestor de proyectos colaborativo con usuarios, invitaciones, asignación de tareas y seguimiento de progreso en equipo.',
        menuTitle: 'Menú Digital de Restaurante',
        menuDesc: 'Maqueta de digitalización de carta para un restaurante ficticio, con modo oscuro, pensada como plantilla reutilizable para clientes reales.',
        cvTitle: 'Curriculum Vitae',
        cvDesc: 'Formación, proyectos y experiencia, siempre actualizado.',

        statusEyebrow: 'Telemetría',
        statusTitle: 'Estado en tiempo real',
        statusNote: 'Presencia en directo obtenida por WebSocket desde la API de Lanyard. Un pequeño ejemplo de integración en tiempo real con un servicio externo, sin backend propio.',
        activityLabel: 'Actualmente',
        spotifyLabel: 'Escuchando en Spotify',

        contactEyebrow: 'Canal seguro',
        contactTitle: 'Hablemos',
        contactSub: '¿Prácticas, colaboración o una conversación sobre seguridad e infraestructura? Escríbeme y te respondo lo antes posible.',
        ctaCv2: 'Curriculum (PDF)',
        footerText: '© 2026 Dani · Desplegado con GitHub Pages',

        _levels: { adv: 'avanzado', int: 'intermedio', learn: 'en progreso' },
    },
    en: {
        navFocus: 'focus',
        navAbout: 'profile',
        navProjects: 'projects',
        navStatus: 'status',
        navContact: 'contact',

        heroKicker: 'Open to internships / Erasmus · Fall 2026',
        heroTitleHtml: 'I build and secure infrastructure <span class="hl">for real</span>.',
        heroSub: 'Computer Engineering student focused on security, systems administration and automation. I design, deploy and harden my own infrastructure to understand how it gets attacked and, above all, how it gets defended.',
        ctaCv: 'Download CV',
        ctaContact: 'Contact',
        termHintHtml: 'type <kbd>help</kbd> to list commands · <kbd>Tab</kbd> autocompletes',

        m1Label: 'Homelab',
        m1Value: 'Proxmox · 24/7',
        m2Label: 'Monitoring',
        m2Value: 'Grafana + Prometheus',
        m3Label: 'Remote access',
        m3Value: 'Mesh VPN (Tailscale)',
        m4Label: 'Platforms',

        focusEyebrow: 'Focus areas',
        focusTitle: 'What I do',
        f1Title: 'System hardening',
        f1Desc: 'Shrinking the attack surface of exposed services: key-based authentication, least privilege and secure-by-default configuration.',
        f2Title: 'Networking & secure access',
        f2Desc: 'Remote access without exposing ports through a mesh VPN, service segmentation and control over who reaches what.',
        f3Title: 'Monitoring & detection',
        f3Desc: 'Full visibility of the environment: metrics, alerts and uptime checks to catch anomalies before they escalate.',
        f4Title: 'Automation',
        f4Desc: 'Reproducible infrastructure and repetitive tasks turned into code: container deployments, scripts and pipelines.',

        aboutEyebrow: 'Profile',
        aboutTitle: 'About me',
        aboutP1Html: '<strong>I study Computer Engineering</strong> and spend a good part of my free time building and maintaining my own infrastructure: a Proxmox homelab, Docker containers, monitoring (Grafana, Prometheus, Uptime Kuma) and a Tailscale mesh VPN to reach everything securely from anywhere.',
        aboutP2Html: 'I\'m especially interested in <strong>both the offensive and defensive sides of security</strong>: networking, hardening exposed services and secure deployment practices. I learn by breaking my own systems and documenting how to protect them.',
        aboutP3Html: 'I also build an <strong>algorithmic trading bot</strong> on Freqtrade with my own machine learning models (LightGBM), which has taught me discipline in automation, data handling and running services continuously.',
        skillsLegend: 'level / 10',
        stackInfra: 'Infrastructure & Self-Hosting',
        stackDev: 'Development & Automation',
        stackSec: 'Security',
        skillHardening: 'Hardening & secure deployment',

        projectsEyebrow: 'Work',
        projectsTitle: 'Projects',
        gasTitle: 'Fuel Consumption Monitor',
        gasDesc: 'Full-stack web app (frontend, backend and database) built entirely with AI as a controlled "vibecoding" exercise, assessing its limits and risks.',
        grouptaskTitle: 'Group Task',
        grouptaskDesc: 'Collaborative project manager with users, invitations, task assignment and team progress tracking.',
        menuTitle: 'Digital Restaurant Menu',
        menuDesc: 'Menu digitization mockup for a fictional restaurant, with dark mode, built as a reusable template for real clients.',
        cvTitle: 'Curriculum Vitae',
        cvDesc: 'Background, projects and experience, always up to date.',

        statusEyebrow: 'Telemetry',
        statusTitle: 'Live status',
        statusNote: 'Live presence streamed over WebSocket from the Lanyard API. A small example of real-time integration with an external service, with no backend of my own.',
        activityLabel: 'Currently',
        spotifyLabel: 'Listening on Spotify',

        contactEyebrow: 'Secure channel',
        contactTitle: "Let's talk",
        contactSub: 'Internships, collaboration or a conversation about security and infrastructure? Reach out and I\'ll get back to you as soon as possible.',
        ctaCv2: 'Résumé (PDF)',
        footerText: '© 2026 Dani · Deployed on GitHub Pages',

        _levels: { adv: 'advanced', int: 'intermediate', learn: 'in progress' },
    }
};

let currentLanguage = 'es';

function keyToId(key) {
    return key.replace(/Html$/, '').replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z])/g, '$1-$2').toLowerCase();
}

function applyLanguage(lang) {
    const t = translations[lang];
    document.documentElement.lang = lang;

    Object.keys(t).forEach((key) => {
        if (key.startsWith('_')) return;
        const node = document.getElementById(keyToId(key));
        if (!node) { console.warn(`[lang.js] No existe #${keyToId(key)} en el DOM`); return; }
        if (key.endsWith('Html')) node.innerHTML = t[key];
        else node.textContent = t[key];
    });

    Object.entries(t._levels).forEach(([lvl, label]) => {
        document.querySelectorAll(`.lvl-${lvl}`).forEach((n) => { n.textContent = label; });
    });

    const btn = document.getElementById('lang-toggle-btn');
    if (btn) btn.textContent = lang === 'es' ? 'EN' : 'ES';

    document.dispatchEvent(new CustomEvent('languagechange', { detail: lang }));
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'es' ? 'en' : 'es';
    applyLanguage(currentLanguage);
}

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

        heroKicker: "Abierto a oportunidades en ciberseguridad",
        heroTitleHtml: "Seguridad e infraestructura, <span class=\"hl\">desde el diseño</span>.",
        heroSub: "Ingeniero Informático recién graduado, orientado a la ciberseguridad defensiva y la administración de sistemas. Aplico en un laboratorio propio las prácticas de un entorno profesional: bastionado, control de accesos, monitorización y automatización.",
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
        focusTitle: "Qué aporto",
        f1Title: "Bastionado de sistemas",
        f1Desc: "Configuración segura de sistemas Linux y servicios expuestos: autenticación por clave, principio de mínimo privilegio y reducción de la superficie de ataque.",
        f2Title: "Seguridad de red y acceso",
        f2Desc: "Acceso remoto sin exposición directa a Internet mediante VPN, segmentación de servicios y políticas de firewall restrictivas.",
        f3Title: "Monitorización y detección",
        f3Desc: "Métricas, alertas y comprobaciones de disponibilidad para identificar comportamientos anómalos y actuar antes de que se conviertan en incidentes.",
        f4Title: "Automatización",
        f4Desc: "Despliegues reproducibles con contenedores y scripts que reducen el error humano y mantienen configuraciones coherentes entre servicios.",

        aboutEyebrow: 'Perfil',
        aboutTitle: 'Sobre mí',
        aboutP1Html: "Soy <strong>Ingeniero Informático</strong> recién graduado y quiero desarrollar mi carrera profesional en ciberseguridad. Mi interés se centra en sistemas, redes y seguridad defensiva, y complemento la formación académica con un laboratorio propio donde pongo en práctica lo aprendido.",
        aboutP2Html: "Ese <strong>homelab</strong> funciona de forma continua sobre Proxmox y Docker, con monitorización centralizada (Grafana, Prometheus, Uptime Kuma) y acceso remoto a través de una VPN mesh con Tailscale. Lo utilizo para aplicar bastionado, probar configuraciones y analizar cómo responde cada servicio ante fallos o accesos no autorizados.",
        aboutP3Html: "También mantengo un <strong>sistema de trading algorítmico</strong> basado en Freqtrade y modelos de machine learning (LightGBM), que me ha aportado rigor en automatización, tratamiento de datos y operación de servicios 24/7. Busco incorporarme a un equipo donde seguir creciendo en seguridad defensiva, SOC o administración segura de sistemas.",
        skillsLegend: 'nivel / 10',
        stackInfra: 'Infraestructura & Self-Hosting',
        stackDev: 'Desarrollo & Automatización',
        stackSec: 'Seguridad',
        skillHardening: "Bastionado y despliegue seguro",

        projectsEyebrow: 'Trabajo',
        projectsTitle: 'Proyectos',
        gasTitle: 'Monitor de Consumo de Combustible',
        gasDesc: "Aplicación web full-stack (frontend, backend y base de datos) desarrollada íntegramente con asistencia de IA, con el objetivo de evaluar de forma crítica la calidad, la mantenibilidad y la seguridad del código generado.",
        grouptaskTitle: 'Group Task',
        grouptaskDesc: "Aplicación web colaborativa para la gestión de proyectos en equipo: registro de usuarios, invitaciones, asignación de tareas y seguimiento del progreso.",
        menuTitle: 'Menú Digital de Restaurante',
        menuDesc: "Carta digital para restaurante con diseño adaptable y modo oscuro, planteada como plantilla reutilizable para negocios de hostelería.",
        cvTitle: 'Curriculum Vitae',
        cvDesc: "Formación académica, competencias técnicas y proyectos.",

        statusEyebrow: 'Telemetría',
        statusTitle: 'Estado en tiempo real',
        statusNote: "Presencia en tiempo real obtenida por WebSocket desde la API pública de Lanyard. Sirve como ejemplo de integración con un servicio externo sin necesidad de backend propio.",
        activityLabel: 'Actualmente',
        spotifyLabel: 'Escuchando en Spotify',

        contactEyebrow: 'Canal seguro',
        contactTitle: 'Hablemos',
        contactSub: "¿Tienes una vacante o un proyecto relacionado con ciberseguridad o sistemas? Estaré encantado de hablar contigo.",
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

        heroKicker: "Open to cybersecurity roles",
        heroTitleHtml: "Security and infrastructure, <span class=\"hl\">by design</span>.",
        heroSub: "Recent Computer Engineering graduate focused on defensive security and systems administration. In my own lab I apply the practices of a professional environment: hardening, access control, monitoring and automation.",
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
        focusTitle: "What I bring",
        f1Title: "System hardening",
        f1Desc: "Secure configuration of Linux systems and exposed services: key-based authentication, least privilege and a reduced attack surface.",
        f2Title: "Network security & access",
        f2Desc: "Remote access with no direct exposure to the Internet through VPN, service segmentation and restrictive firewall policies.",
        f3Title: "Monitoring & detection",
        f3Desc: "Metrics, alerts and uptime checks to spot anomalous behaviour and act before it turns into an incident.",
        f4Title: "Automation",
        f4Desc: "Reproducible deployments with containers and scripts that reduce human error and keep configurations consistent across services.",

        aboutEyebrow: 'Profile',
        aboutTitle: 'About me',
        aboutP1Html: "I am a recent <strong>Computer Engineering graduate</strong> building a career in cybersecurity. My focus is on systems, networking and defensive security, and I complement my degree with a personal lab where I put what I learn into practice.",
        aboutP2Html: "That <strong>homelab</strong> runs continuously on Proxmox and Docker, with centralised monitoring (Grafana, Prometheus, Uptime Kuma) and remote access through a Tailscale mesh VPN. I use it to apply hardening, test configurations and analyse how each service responds to failures or unauthorised access.",
        aboutP3Html: "I also maintain an <strong>algorithmic trading system</strong> built on Freqtrade and machine learning models (LightGBM), which has given me rigour in automation, data handling and running services 24/7. I am looking to join a team where I can keep growing in defensive security, SOC work or secure systems administration.",
        skillsLegend: 'level / 10',
        stackInfra: 'Infrastructure & Self-Hosting',
        stackDev: 'Development & Automation',
        stackSec: 'Security',
        skillHardening: "Hardening & secure deployment",

        projectsEyebrow: 'Work',
        projectsTitle: 'Projects',
        gasTitle: 'Fuel Consumption Monitor',
        gasDesc: "Full-stack web app (frontend, backend and database) built entirely with AI assistance to critically assess the quality, maintainability and security of generated code.",
        grouptaskTitle: 'Group Task',
        grouptaskDesc: "Collaborative web app for team project management: user registration, invitations, task assignment and progress tracking.",
        menuTitle: 'Digital Restaurant Menu',
        menuDesc: "Digital restaurant menu with responsive design and dark mode, conceived as a reusable template for hospitality businesses.",
        cvTitle: 'Curriculum Vitae',
        cvDesc: "Education, technical skills and projects.",

        statusEyebrow: 'Telemetry',
        statusTitle: 'Live status',
        statusNote: "Live presence streamed over WebSocket from the public Lanyard API. An example of integrating an external service without a backend of my own.",
        activityLabel: 'Currently',
        spotifyLabel: 'Listening on Spotify',

        contactEyebrow: 'Secure channel',
        contactTitle: "Let's talk",
        contactSub: "Have an opening or a project related to cybersecurity or systems? I would be glad to talk.",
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

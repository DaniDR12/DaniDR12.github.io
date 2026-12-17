// ============================================================
// dani // sec-lab — interactive terminal
// Secure-session boot sequence + command handling (ES / EN)
// ============================================================

(function () {
    const L = () => (typeof currentLanguage !== 'undefined' ? currentLanguage : 'es');
    const tr = (es, en) => (L() === 'en' ? en : es);

    const bootLines = () => [
        { text: tr('Estableciendo sesión segura con sec-lab...', 'Establishing secure session with sec-lab...'), cls: 'muted', delay: 14 },
        { text: '[  OK  ] host key verified (ED25519)', cls: 'ok', delay: 10 },
        { text: '[  OK  ] sshd: PasswordAuthentication=no · PermitRootLogin=no', cls: 'ok', delay: 10 },
        { text: '[  OK  ] firewall: default deny incoming', cls: 'ok', delay: 10 },
        { text: '[  OK  ] tailscale0: mesh up', cls: 'ok', delay: 10 },
        { text: '[  OK  ] monitoring: grafana · prometheus · uptime-kuma', cls: 'ok', delay: 10 },
        { text: '[ INFO ] audit log enabled for this session', cls: 'alt', delay: 8 },
        { text: '', cls: '', delay: 4 },
        { text: tr('Acceso concedido. Escribe "help" para ver los comandos.', 'Access granted. Type "help" to list commands.'), cls: 'accent', delay: 6 },
    ];

    const commands = {
        help: () => [
            { text: tr('Comandos disponibles:', 'Available commands:'), cls: 'accent' },
            { text: tr('  whoami        perfil resumido', '  whoami        short profile'), cls: 'dim' },
            { text: tr('  focus         áreas de enfoque', '  focus         focus areas'), cls: 'dim' },
            { text: tr('  skills        matriz de habilidades', '  skills        skills matrix'), cls: 'dim' },
            { text: tr('  ls projects   listar proyectos', '  ls projects   list projects'), cls: 'dim' },
            { text: tr('  cat cv.txt    abrir el CV', '  cat cv.txt    open the CV'), cls: 'dim' },
            { text: tr('  status        presencia en tiempo real', '  status        live presence'), cls: 'dim' },
            { text: tr('  contact       canal de contacto', '  contact       contact channel'), cls: 'dim' },
            { text: tr('  clear         limpiar la terminal', '  clear         clear the terminal'), cls: 'dim' },
        ],
        whoami: () => [
            { text: tr('dani — Ingeniero Informático (recién graduado)', 'dani — Computer Engineering graduate'), cls: 'accent' },
            { text: tr('objetivo: ciberseguridad defensiva · administración de sistemas', 'target: defensive security · systems administration'), cls: '' },
            { text: tr('ubicación: España · abierto a oportunidades', 'location: Spain · open to opportunities'), cls: 'muted' },
        ],
        focus: () => (scrollToId('focus'), [
            { text: 'SEC-01  hardening', cls: 'alt' },
            { text: 'NET-02  secure access', cls: 'alt' },
            { text: 'MON-03  monitoring & detection', cls: 'alt' },
            { text: 'OPS-04  automation', cls: 'alt' },
        ]),
        skills: () => (scrollToId('about'), [
            { text: 'proxmox/docker      ████████░░', cls: 'ok' },
            { text: 'grafana/prometheus  ████████░░', cls: 'ok' },
            { text: 'python              ████████░░', cls: 'ok' },
            { text: 'bash                ████████░░', cls: 'ok' },
            { text: 'networking          ███████░░░', cls: 'ok' },
            { text: 'hardening           █████░░░░░', cls: 'alt' },
        ]),
        about: () => (scrollToId('about'), [{ text: '→ #about', cls: 'ok' }]),
        contact: () => (scrollToId('contact'), [{ text: '→ #contact', cls: 'ok' }]),
        status: () => (scrollToId('status'), [{ text: '→ #status', cls: 'ok' }]),
        projects: () => (scrollToId('projects'), [{ text: '→ #projects', cls: 'ok' }]),
        ls: (args) => {
            if (args[0] === 'projects' || !args.length) {
                scrollToId('projects');
                return [
                    { text: 'drwxr-x---  fuel-monitor/', cls: 'alt' },
                    { text: 'drwxr-x---  group-task/', cls: 'alt' },
                    { text: 'drwxr-x---  menu-app/', cls: 'alt' },
                    { text: '-rw-r-----  cv.pdf', cls: 'dim' },
                ];
            }
            return [{ text: tr(`ls: no se puede acceder a '${args.join(' ')}': No existe el archivo o directorio`, `ls: cannot access '${args.join(' ')}': No such file or directory`), cls: 'warn' }];
        },
        cat: (args) => {
            const target = args.join(' ');
            if (target === 'cv.txt' || target === 'cv' || target === 'cv.pdf') {
                window.open('./docs/cv.pdf', '_blank', 'noopener');
                return [{ text: tr('Abriendo cv.pdf...', 'Opening cv.pdf...'), cls: 'ok' }];
            }
            return [{ text: `cat: ${target || '(null)'}: ${tr('No existe el archivo o directorio', 'No such file or directory')}`, cls: 'warn' }];
        },
        sudo: () => [
            { text: tr('dani no está en el archivo sudoers. Este intento ha quedado registrado.', 'dani is not in the sudoers file. This attempt has been logged.'), cls: 'err' },
        ],
        clear: () => 'CLEAR',
    };

    function scrollToId(id) {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    document.addEventListener('DOMContentLoaded', () => {
        const body = document.getElementById('term-body');
        const input = document.getElementById('term-input');
        if (!body || !input) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function printLine(line) {
            const p = document.createElement('p');
            p.className = 'term-line';
            if (line.cls) {
                const span = document.createElement('span');
                span.className = line.cls;
                span.textContent = line.text;
                p.appendChild(span);
            } else {
                p.textContent = line.text;
            }
            body.appendChild(p);
            body.scrollTop = body.scrollHeight;
        }

        function runBoot(lines) {
            if (prefersReducedMotion) { lines.forEach(printLine); return; }
            let i = 0;
            (function next() {
                if (i >= lines.length) return;
                printLine(lines[i]);
                setTimeout(next, lines[i++].delay * 10);
            })();
        }

        runBoot(bootLines());

        const history = [];
        let historyIndex = -1;

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const raw = input.value.trim();
                if (!raw) return;
                printLine({ text: `dani@sec-lab:~$ ${raw}`, cls: 'dim' });
                history.unshift(raw);
                historyIndex = -1;
                input.value = '';

                const parts = raw.split(/\s+/);
                const cmd = parts[0].toLowerCase();
                const args = parts.slice(1);

                if (cmd === 'clear') { body.innerHTML = ''; return; }

                if (Object.prototype.hasOwnProperty.call(commands, cmd)) {
                    const result = commands[cmd](args);
                    if (Array.isArray(result)) result.forEach(printLine);
                } else {
                    printLine({ text: tr(`bash: ${cmd}: orden no encontrada. Escribe "help".`, `bash: ${cmd}: command not found. Type "help".`), cls: 'warn' });
                }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (!history.length) return;
                historyIndex = Math.min(historyIndex + 1, history.length - 1);
                input.value = history[historyIndex] || '';
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                historyIndex = Math.max(historyIndex - 1, -1);
                input.value = historyIndex === -1 ? '' : history[historyIndex];
            } else if (e.key === 'Tab') {
                e.preventDefault();
                const partial = input.value.toLowerCase();
                if (!partial) return;
                const match = Object.keys(commands).find(c => c.startsWith(partial));
                if (match) input.value = match;
            }
        });

        document.getElementById('terminal').addEventListener('click', () => input.focus({ preventScroll: true }));
    });
})();

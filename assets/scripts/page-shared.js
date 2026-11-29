/**
 * FOOTLEL — Shared Page Components & Session/Stats Helpers
 * assets/scripts/page-shared.js
 *
 * Centralizes shared header, stats bar, expired-session handling, stats fetching,
 * password visibility toggles, and backend error formatting across pages.
 */
(function (global) {
    'use strict';

    var AVATAR_FALLBACK_DATA_URI =
        'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 40%22%3E' +
        '%3Ccircle cx=%2220%22 cy=%2220%22 r=%2220%22 fill=%22%23292929%22/%3E' +
        '%3Ccircle cx=%2220%22 cy=%2215%22 r=%226%22 fill=%22%239E9E9E%22/%3E' +
        '%3Cellipse cx=%2220%22 cy=%2232%22 rx=%2210%22 ry=%228%22 fill=%22%239E9E9E%22/%3E%3C/svg%3E';

    var EYE_CLOSED_SVG =
        '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94' +
        'M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19' +
        'm-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';

    var EYE_OPEN_SVG =
        '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';

    var DROPDOWN_LINKS = [
        {
            key: 'configuracion',
            href: 'configuracion.html',
            label: 'Configuración',
            icon: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'
        },
        {
            key: 'editar-cuenta',
            id: 'ddEditAccount',
            href: 'editar-cuenta.html',
            label: 'Editar Cuenta',
            icon: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>'
        },
        {
            key: 'amigos',
            id: 'ddFriends',
            href: 'amigos.html',
            label: 'Mis Amigos',
            icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'
        },
        {
            key: 'ayuda',
            href: 'ayuda.html',
            label: 'Ayuda',
            icon: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
        }
    ];

    function buildDropdownLinkHtml(item, activePage) {
        var isActive = activePage === item.key;
        var cls = isActive ? 'dropdown-item active' : 'dropdown-item';
        var idAttr = item.id ? ' id="' + item.id + '"' : '';
        var ariaAttr = isActive ? ' aria-current="page"' : '';
        return (
            '<a href="' + item.href + '" class="' + cls + '" role="menuitem"' + idAttr + ariaAttr + '>' +
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" ' +
                     'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
                     'stroke-linejoin="round" aria-hidden="true">' + item.icon + '</svg>' +
                item.label +
            '</a>'
        );
    }

    function renderSiteHeader(containerId, options) {
        var host = document.getElementById(containerId);
        if (!host) return;
        var opts = options || {};
        var avatarId = opts.avatarId || 'profileAvatar';
        var defaultAvatar = opts.defaultAvatar || 'https://api.dicebear.com/8.x/bottts/svg?seed=footlel-1&backgroundColor=292929';
        var activePage = opts.activePage || '';
        var menuHtml = DROPDOWN_LINKS.map(function (item) {
            return buildDropdownLinkHtml(item, activePage);
        }).join('');

        host.innerHTML = `<a href="menu.html" class="logo-link" aria-label="Footlel — Inicio">
    <img src="../../assets/images/logo-oscuro.png" alt="Logo Footlel" class="logo-img" id="main-logo">
    <span class="logo-text">FOOT<span>LEL</span></span>
</a>
<div class="header-actions">
    <div class="notif-wrapper" id="notifWrapper">
        <button class="notif-btn" id="notifBtn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="notifDropdown" aria-label="Notificaciones">
            <svg class="notif-bell-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span class="notif-badge" id="notifBadge" hidden style="display: none;"></span>
        </button>
        <div class="notif-dropdown" id="notifDropdown" role="region" aria-label="Notificaciones">
            <div class="notif-dropdown-header"><span class="notif-dropdown-title">Notificaciones</span></div>
            <ul class="notif-list" id="notifList"><li class="notif-empty">No tienes notificaciones nuevas</li></ul>
        </div>
    </div>
    <div class="profile-wrapper" id="profileWrapper">
        <button class="profile-btn" id="profileBtn" aria-haspopup="true" aria-expanded="false" aria-controls="profileDropdown" type="button">
            <img src="${defaultAvatar}" alt="Avatar de usuario" class="profile-avatar" id="${avatarId}" onerror="this.src='${AVATAR_FALLBACK_DATA_URI}'">
            <span class="profile-username" id="profileUsername">nombre_usuario</span>
            <svg class="profile-chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9"/>
            </svg>
        </button>
        <nav class="profile-dropdown" id="profileDropdown" role="menu" aria-label="Opciones de cuenta">
            ${menuHtml}
            <div class="dropdown-divider" role="separator" aria-hidden="true"></div>
            <a href="login.html" class="dropdown-item item-danger" role="menuitem" id="ddSessionAction">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" id="ddSessionIcon">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16 17 21 12 16 7"/>
                    <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
                <span id="ddSessionLabel">Cerrar Sesión</span>
            </a>
        </nav>
    </div>
</div>`;
    }

    function buildFractionStatColHtml(label, infoAria, title, numId, numText, denId, denText, valueId, defaultVal) {
        return `<div class="stat-col">
    <div class="stat-label-row">
        <span class="stat-label">${label}</span>
        <span class="stat-info" tabindex="0" aria-label="${infoAria}">i<span class="stat-tooltip" role="tooltip">
            <span class="tooltip-formula-title">${title}</span>
            <span class="tooltip-formula-row">
                <span class="tooltip-fraction">
                    <span class="tooltip-numerator" id="${numId}">${numText}</span>
                    <span class="tooltip-denominator" id="${denId}">${denText}</span>
                </span>
                <span class="tooltip-multiplier">× 100</span>
            </span>
        </span></span>
    </div>
    <span class="stat-value" id="${valueId}">${defaultVal}</span>
</div>`;
    }

    function renderStatsBar(containerId) {
        var host = document.getElementById(containerId);
        if (!host) return;
        var woodShield = '<svg class="rank-shield-svg rank-shield--wood" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2L4 5.5v6.1C4 16.9 7.4 21.6 12 23c4.6-1.4 8-6.1 8-11.4V5.5L12 2z" fill="#8D5B4C" stroke="#5D3A2E" stroke-width="1.6"/><path d="M12 4.2L6.2 6.8v4.7c0 4.1 2.5 7.9 5.8 9.1 3.3-1.2 5.8-5 5.8-9.1V6.8L12 4.2z" fill="#A4705E" opacity="0.55"/><path d="M9.5 5.8v13.2M14.5 5.8v13.2M12 4.2v16.4" stroke="#5D3A2E" stroke-width="1" stroke-linecap="round" opacity="0.65"/></svg>';
        var accHtml = buildFractionStatColHtml('PORCENTAJE DE ACIERTOS', 'Información sobre Porcentaje de Aciertos', 'Porcentaje de Aciertos =', 'tooltipCorrectGuesses', '0 aciertos', 'tooltipTotalGuesses', '0 intentos', 'statAccuracy', '🎯 0%');
        var winHtml = buildFractionStatColHtml('PORCENTAJE DE VICTORIAS', 'Información sobre Porcentaje de Victorias', 'Porcentaje de Victorias =', 'tooltipMatchesWon', '0 ganadas', 'tooltipMatchesPlayed', '0 jugadas', 'statWins', '📈 0%');

        host.innerHTML = `${accHtml}
<div class="stat-col">
    <div class="stat-label-row">
        <span class="stat-label">TU RACHA</span>
        <span class="stat-info" tabindex="0" aria-label="Información sobre Tu Racha">i<span class="stat-tooltip" role="tooltip">Tu racha aumenta por cada victoria consecutiva. ¡Recibís +10 puntos extra por cada victoria de racha acumulada!</span></span>
    </div>
    <span class="stat-value" id="statStreak">🔥 0 Días</span>
</div>
<div class="stat-col">
    <div class="stat-label-row">
        <span class="stat-label">PUNTOS TOTALES</span>
        <span class="stat-info" tabindex="0" aria-label="Información sobre Puntos Totales">i<span class="stat-tooltip" role="tooltip">Suma total de los puntos obtenidos en todas tus partidas y bonificaciones.<br><span class="tooltip-ranks-scale">Rangos: Madera (0-299), Hierro (300-599), Bronce (600-899), Plata (900-1199), Oro (1200-1499), Diamante (1500+).</span></span></span>
    </div>
    <span class="stat-value stat-value--rank" id="statPoints">${woodShield}<span class="rank-stat-text">0 pts · Madera III</span></span>
</div>
${winHtml}`;
    }

    var sessionExpiredRedirecting = false;

    function handleExpiredSession() {
        if (sessionExpiredRedirecting) return;
        sessionExpiredRedirecting = true;
        try {
            ['footlel_token', 'footlel_guest', 'footlel_username', 'footlel_user_id', 'footlel_user_strid', 'footlel_email']
                .forEach(function (k) { localStorage.removeItem(k); });
        } catch (_) {}
        window.location.replace('login.html?expired=1');
    }

    function isSessionExpiredRedirecting() {
        return sessionExpiredRedirecting;
    }

    async function fetchProtectedJson(apiBaseUrl, path) {
        var token = localStorage.getItem('footlel_token');
        if (!token) return null;
        var res = await fetch(apiBaseUrl + path, {
            headers: { 'Authorization': 'Bearer ' + token }
        });
        if (res.status === 401) {
            handleExpiredSession();
            return null;
        }
        return res.ok ? res.json() : null;
    }

    async function fetchUserStats(apiBaseUrl, isGuest) {
        var token = localStorage.getItem('footlel_token');
        if (!token || isGuest) return null;
        try {
            var data = await fetchProtectedJson(apiBaseUrl, '/stat/get-user-stats');
            return data && typeof data === 'object' ? data : null;
        } catch (_) {
            return null;
        }
    }

    function formatTotalPoints(pts) {
        var n = Math.max(0, Math.round(Number(pts) || 0));
        var isEng = localStorage.getItem('footlel_is_english') === 'true' || localStorage.getItem('footlel_lang') === 'en';
        if (typeof global.getRankInfo === 'function') {
            var rank = global.getRankInfo(n, isEng);
            return rank.svg + '<span class="rank-stat-text">' + n.toLocaleString('en-US') + ' pts · ' + rank.name + '</span>';
        }
        return n.toLocaleString('en-US') + ' pts · ' + (isEng ? 'Wood III' : 'Madera III');
    }

    function renderStatPoints(statPointsEl, pts, isGuest) {
        if (!statPointsEl || isGuest) return;
        statPointsEl.dataset.points = String(Math.max(0, Math.round(Number(pts) || 0)));
        statPointsEl.innerHTML = formatTotalPoints(pts);
    }

    function bindStatPointsLanguageSync(statPointsEl, isGuest) {
        if (!statPointsEl || isGuest) return;
        window.addEventListener('footlel:language-changed', function () {
            if (statPointsEl.dataset.points !== undefined) {
                renderStatPoints(statPointsEl, Number(statPointsEl.dataset.points) || 0, isGuest);
            }
        });
    }

    function bindPasswordToggles(root) {
        var scope = root || document;
        scope.querySelectorAll('.toggle-visibility').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var input = document.getElementById(btn.dataset.target);
                var svg = document.getElementById('eye-' + btn.dataset.target);
                if (!input || !svg) return;
                var showing = input.type === 'text';
                input.type = showing ? 'password' : 'text';
                svg.innerHTML = showing ? EYE_CLOSED_SVG : EYE_OPEN_SVG;
                btn.setAttribute('aria-label', showing ? 'Mostrar contraseña' : 'Ocultar contraseña');
            });
        });
    }

    function extractBackendErrorDetail(data, fallbackMsg) {
        if (!data) return fallbackMsg || 'No se pudo completar la operación.';
        if (typeof data === 'string') return data.trim() || fallbackMsg;
        if (typeof data.detail === 'string' && data.detail.trim()) return data.detail.trim();
        if (Array.isArray(data.detail) && data.detail.length > 0) {
            var first = data.detail[0];
            if (typeof first === 'string') return first;
            if (first && typeof first.msg === 'string') return first.msg;
        }
        if (typeof data.message === 'string' && data.message.trim()) return data.message.trim();
        return fallbackMsg || 'No se pudo completar la operación.';
    }

    function formatBackendError(rawMsg) {
        if (global.FootlelPrefs && typeof global.FootlelPrefs.formatBackendError === 'function') {
            return global.FootlelPrefs.formatBackendError(rawMsg);
        }
        return rawMsg ? String(rawMsg).trim() : 'Ocurrió un error inesperado.';
    }

    global.FootlelPageShared = {
        renderSiteHeader: renderSiteHeader,
        renderStatsBar: renderStatsBar,
        handleExpiredSession: handleExpiredSession,
        isSessionExpiredRedirecting: isSessionExpiredRedirecting,
        fetchProtectedJson: fetchProtectedJson,
        fetchUserStats: fetchUserStats,
        formatTotalPoints: formatTotalPoints,
        renderStatPoints: renderStatPoints,
        bindStatPointsLanguageSync: bindStatPointsLanguageSync,
        bindPasswordToggles: bindPasswordToggles,
        extractBackendErrorDetail: extractBackendErrorDetail,
        formatBackendError: formatBackendError
    };
})(window);

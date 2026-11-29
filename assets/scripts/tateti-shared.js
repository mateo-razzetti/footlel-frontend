/**
 * FOOTLEL — Shared Tateti Game Data & UI/API Helpers
 * assets/scripts/tateti-shared.js
 *
 * Centralizes catalogs, player roster, reactions, round-start API helpers,
 * feedback popups, board marks, and player autocomplete loading for
 * tateti-local.html, tateti-diario.html, and tateti-online.html.
 */
(function (global) {
    'use strict';

    var IMAGES_BASE_PATH = '../../assets/images';
    var CLUB_LEAGUE_FOLDERS = ['Equipos - Premier League', 'Equipo - Bundesliga', 'Equipos - La Liga', 'Equipos - Serie A'];

    function resolveAssetUrl(relPath) {
        try {
            return new URL(IMAGES_BASE_PATH + '/' + relPath, window.location.href).href;
        } catch (_) {
            return IMAGES_BASE_PATH + '/' + relPath;
        }
    }

    function buildCatalogEntry(tuple) {
        return {
            id: tuple[0],
            name: tuple[1],
            aliases: tuple[2],
            relPath: tuple[3],
            img: resolveAssetUrl(tuple[3])
        };
    }

    var CLUB_TUPLES = [
        ['bayer-leverkusen', 'Bayer Leverkusen', ['Bayer Leverkusen', 'Bayer 04 Leverkusen', 'Leverkusen'], 'Equipo - Bundesliga/bayer-leverkusen-logo-footylogos.png'],
        ['bayern-munich', 'Bayern Munich', ['Bayern Múnich', 'Bayern Munich', 'FC Bayern Munich', 'FC Bayern München', 'Bayern'], 'Equipo - Bundesliga/bayern-munich-logo-footylogos.png'],
        ['borussia-dortmund', 'Borussia Dortmund', ['Borussia Dortmund', 'Dortmund', 'BVB'], 'Equipo - Bundesliga/borussia-dortmund-logo-footylogos.png'],
        ['atletico-madrid', 'Atlético Madrid', ['Atlético de Madrid', 'Atlético Madrid', 'Atletico de Madrid', 'Atletico Madrid'], 'Equipos - La Liga/atletico-madrid-logo-footylogos.png'],
        ['fc-barcelona', 'FC Barcelona', ['FC Barcelona', 'Barcelona', 'Barça'], 'Equipos - La Liga/fc-barcelona-logo-footylogos.png'],
        ['real-madrid', 'Real Madrid', ['Real Madrid', 'Real Madrid CF'], 'Equipos - La Liga/real-madrid-logo-footylogos.png'],
        ['arsenal', 'Arsenal', ['Arsenal', 'Arsenal FC'], 'Equipos - Premier League/arsenal-logo-footylogos.png'],
        ['chelsea', 'Chelsea', ['Chelsea', 'Chelsea FC'], 'Equipos - Premier League/chelsea-logo-footylogos.png'],
        ['liverpool-fc', 'Liverpool FC', ['Liverpool', 'Liverpool FC'], 'Equipos - Premier League/liverpool-fc-logo-footylogos.png'],
        ['manchester-city', 'Manchester City', ['Manchester City', 'Man City'], 'Equipos - Premier League/manchester-city-logo-footylogos.png'],
        ['manchester-united', 'Manchester United', ['Manchester United', 'Man United', 'Man Utd'], 'Equipos - Premier League/manchester-united-logo-footylogos.png'],
        ['tottenham-hotspur', 'Tottenham Hotspur', ['Tottenham', 'Tottenham Hotspur', 'Spurs'], 'Equipos - Premier League/tottenham-hotspur-logo-footylogos.png'],
        ['inter-milan', 'Inter de Milán', ['Inter de Milán', 'Inter de Milan', 'Inter Milan', 'FC Internazionale', 'Internazionale', 'Inter'], 'Equipos - Serie A/inter-milan-logo-footylogos.png'],
        ['ac-milan', 'AC Milan', ['AC Milan', 'A.C. Milan', 'AC Milán'], 'Equipos - Serie A/ac-milan-logo-footylogos.png'],
        ['juventus', 'Juventus', ['Juventus', 'Juventus FC'], 'Equipos - Serie A/juventus-logo-footylogos.png'],
        ['lazio', 'Lazio', ['Lazio', 'SS Lazio'], 'Equipos - Serie A/lazio-logo-footylogos.png'],
        ['roma', 'Roma', ['AS Roma', 'Roma'], 'Equipos - Serie A/roma-logo-footylogos.png']
    ];

    var NATION_TUPLES = [
        ['argentina', 'Argentina', ['Argentina'], 'Selecciones/argentina-national-team-logo-footylogos.png'],
        ['england', 'Inglaterra', ['Inglaterra', 'England'], 'Selecciones/england-national-team-logo-footylogos.png'],
        ['france', 'Francia', ['Francia', 'France'], 'Selecciones/france-national-team-logo-footylogos.png'],
        ['italy', 'Italia', ['Italia', 'Italy'], 'Selecciones/italy-national-team-logo-footylogos.png'],
        ['spain', 'España', ['España', 'Espana', 'Spain'], 'Selecciones/spain-national-team-logo-footylogos.png'],
        ['brazil', 'Brasil', ['Brasil', 'Brazil', 'brazil', 'brasil'], 'Selecciones/brazil-national-team-logo-footylogos.png']
    ];

    var PLAYERS_BY_CLUB = {
        'Chelsea': [['Fernando Torres', 'España'], ['Hernán Crespo', 'Argentina'], ['Frank Lampard', 'Inglaterra'], ['Gianfranco Zola', 'Italia'], ['Claude Makélélé', 'Francia'], ['Thiago Silva', 'Brasil']],
        'Manchester City': [['David Silva', 'España'], ['Sergio Agüero', 'Argentina'], ['Joe Hart', 'Inglaterra'], ['Mario Balotelli', 'Italia'], ['Bacary Sagna', 'Francia'], ['Ederson', 'Brasil']],
        'Manchester United': [['Juan Mata', 'España'], ['Juan Sebastián Verón', 'Argentina'], ['Wayne Rooney', 'Inglaterra'], ['Matteo Darmian', 'Italia'], ['Patrice Evra', 'Francia'], ['Antony', 'Brasil']],
        'Liverpool': [['Javier Mascherano', 'Argentina'], ['Pepe Reina', 'España'], ['Steven Gerrard', 'Inglaterra'], ['Andrea Dossena', 'Italia'], ['Djibril Cissé', 'Francia'], ['Alisson Becker', 'Brasil']],
        'Arsenal': [['Emiliano Martínez', 'Argentina'], ['Ian Wright', 'Inglaterra'], ['Riccardo Calafiori', 'Italia'], ['Thierry Henry', 'Francia'], ['Cesc Fàbregas', 'España'], ['Gabriel Martinelli', 'Brasil']],
        'Tottenham': [['Roberto Soldado', 'España'], ['Osvaldo Ardiles', 'Argentina'], ['Gary Lineker', 'Inglaterra'], ['Guglielmo Vicario', 'Italia'], ['David Ginola', 'Francia'], ['Richarlison', 'Brasil']],
        'FC Barcelona': [['Xavi Hernández', 'España'], ['Lionel Messi', 'Argentina'], ['Marcus Rashford', 'Inglaterra'], ['Demetrio Albertini', 'Italia'], ['Samuel Umtiti', 'Francia'], ['Raphinha', 'Brasil']],
        'Real Madrid': [['Sergio Ramos', 'España'], ['Ángel Di María', 'Argentina'], ['David Beckham', 'Inglaterra'], ['Fabio Cannavaro', 'Italia'], ['Karim Benzema', 'Francia'], ['Vinícius Júnior', 'Brasil']],
        'Atlético de Madrid': [['Koke', 'España'], ['Ángel Correa', 'Argentina'], ['Kieran Trippier', 'Inglaterra'], ['Giacomo Raspadori', 'Italia'], ['Antoine Griezmann', 'Francia'], ['Samuel Lino', 'Brasil']],
        'Inter de Milán': [['Josep Martínez', 'España'], ['Javier Zanetti', 'Argentina'], ['Ashley Young', 'Inglaterra'], ['Nicolò Barella', 'Italia'], ['Marcus Thuram', 'Francia'], ['Adriano', 'Brasil']],
        'AC Milan': [['Samu Castillejo', 'España'], ['Lucas Biglia', 'Argentina'], ['Alessandro Nesta', 'Italia'], ['Mathieu Flamini', 'Francia'], ['Kyle Walker', 'Inglaterra'], ['Kaká', 'Brasil']],
        'Juventus': [['Álvaro Morata', 'España'], ['Paulo Dybala', 'Argentina'], ['David Platt', 'Inglaterra'], ['Gianluigi Buffon', 'Italia'], ['Paul Pogba', 'Francia'], ['Alex Sandro', 'Brasil']],
        'AS Roma': [['Iago Falque', 'España'], ['Erik Lamela', 'Argentina'], ['Chris Smalling', 'Inglaterra'], ['Francesco Totti', 'Italia'], ['Steven Nzonzi', 'Francia'], ['Marquinhos', 'Brasil']],
        'Lazio': [['Mario Gila', 'España'], ['Valentín "Taty" Castellanos', 'Argentina'], ['Paul Gascoigne', 'Inglaterra'], ['Ciro Immobile', 'Italia'], ['Matteo Guendouzi', 'Francia'], ['Felipe Anderson', 'Brasil']],
        'Bayern Múnich': [['Javi Martínez', 'España'], ['Martín Demichelis', 'Argentina'], ['Owen Hargreaves', 'Inglaterra'], ['Luca Toni', 'Italia'], ['Franck Ribéry', 'Francia'], ['Philippe Coutinho', 'Brasil']],
        'Borussia Dortmund': [['Paco Alcácer', 'España'], ['Leonardo Balerdi', 'Argentina'], ['Jude Bellingham', 'Inglaterra'], ['Luca Reggiani', 'Italia'], ['Ousmane Dembélé', 'Francia'], ['Reinier', 'Brasil']],
        'Bayer Leverkusen': [['Álex Grimaldo', 'España'], ['Exequiel Palacios', 'Argentina'], ['Jarell Quansah', 'Inglaterra'], ['Andrea Natali', 'Italia'], ['Martin Terrier', 'Francia'], ['Paulinho', 'Brasil']]
    };

    var PLAYERS_DATABASE = [];
    Object.keys(PLAYERS_BY_CLUB).forEach(function (club) {
        PLAYERS_BY_CLUB[club].forEach(function (pair) {
            PLAYERS_DATABASE.push({ name: pair[0], nat: pair[1], clubs: [club] });
        });
    });

    var FALLBACK_PLAYERS_ROSTER = PLAYERS_DATABASE.map(function (entry) { return entry.name; });

    var SUCCESS_REACTIONS = [
        { src: IMAGES_BASE_PATH + '/Festejo/CR7-festejo.png', text: '¡SIUUU! Adentro y a cobrar' },
        { src: IMAGES_BASE_PATH + '/Festejo/Julian-festejo.png', text: '¡Pica la Araña! Qué pedazo de acierto' },
        { src: IMAGES_BASE_PATH + '/Festejo/Messi-festejo.png', text: '¡Golazo! La clavaste en el ángulo' },
        { src: IMAGES_BASE_PATH + '/Festejo/Neymar-festejo.png', text: '¡Ousadia e Alegria! Adentro' },
        { src: IMAGES_BASE_PATH + '/Festejo/Riquelme-festejo.png', text: '¡Fútbol champagne! Qué bien la viste' }
    ];

    var ERROR_REACTIONS = [
        { src: IMAGES_BASE_PATH + '/Errado/Asamoah-erra.png', text: '¡Nooo Gyan! Reventaste el travesaño...' },
        { src: IMAGES_BASE_PATH + '/Errado/Baggio-erra.png', text: '¡La mandaste a las nubes como Baggio!' },
        { src: IMAGES_BASE_PATH + '/Errado/Cavani-erra.png', text: '¡No se puede creer el gol que erraste abajo del arco!' },
        { src: IMAGES_BASE_PATH + '/Errado/Fabbiani-erra.png', text: '¡Ta tan ta tan... Nooo Fabbiani!' },
        { src: IMAGES_BASE_PATH + '/Errado/Higuan-erra.png', text: '¡Nooo Pipa! Era por abajo...' }
    ];

    function translateText(text) {
        return (global.FootlelPrefs && typeof global.FootlelPrefs.t === 'function')
            ? global.FootlelPrefs.t(text)
            : text;
    }

    function formatBackendError(rawMsg) {
        if (global.FootlelPrefs && typeof global.FootlelPrefs.formatBackendError === 'function') {
            return global.FootlelPrefs.formatBackendError(rawMsg);
        }
        return rawMsg ? String(rawMsg).trim() : 'Ocurrió un error inesperado.';
    }

    async function ensureAuthToken(apiBaseUrl) {
        var token = localStorage.getItem('footlel_token');
        if (token && token !== 'null' && token !== 'undefined') return token;
        if (localStorage.getItem('footlel_guest') === 'true') {
            try {
                var res = await fetch(apiBaseUrl + '/auth/guest-login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' }
                });
                if (res.ok) {
                    var data = await res.json();
                    var newToken = data && (data.access_token || data.token || data.jwt || (typeof data === 'string' ? data : null));
                    if (newToken) {
                        localStorage.setItem('footlel_token', newToken);
                        return newToken;
                    }
                }
            } catch (e) {
                console.warn('No se pudo renovar el token de invitado:', e);
            }
        }
        return localStorage.getItem('footlel_token');
    }

    async function postStartGame(endpoints, options) {
        var response = await fetch(endpoints.START_GAME, options);
        if (response.status === 404) {
            console.warn('/game/start returned 404, falling back to /game/start-game');
            return fetch(endpoints.START_GAME_ALT, options);
        }
        return response;
    }

    async function startRoundRequest(endpoints, token, isDailyChallenge) {
        var dailyFlag = Boolean(isDailyChallenge);
        var attempts = [
            { headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token }, body: JSON.stringify({ is_last_round: false, is_daily_challenge: dailyFlag }) },
            { headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token }, body: JSON.stringify({ is_daily_challenge: dailyFlag }) },
            { headers: { 'Authorization': 'Bearer ' + token } }
        ];
        var response = await postStartGame(endpoints, Object.assign({ method: 'POST' }, attempts[0]));
        for (var i = 1; i < attempts.length && response.status === 422; i++) {
            console.warn('/game/start returned 422, retrying fallback schema #' + i);
            response = await postStartGame(endpoints, Object.assign({ method: 'POST' }, attempts[i]));
        }
        return response;
    }

    function showReactionPopup(popupElement, isSuccess, durationMs) {
        if (!popupElement) return;
        var list = isSuccess ? SUCCESS_REACTIONS : ERROR_REACTIONS;
        var reaction = list[Math.floor(Math.random() * list.length)];
        var imgEl = popupElement.querySelector('.reaction-img');
        var textEl = popupElement.querySelector('.reaction-text');
        if (textEl && reaction) textEl.textContent = translateText(reaction.text);

        var reveal = function () {
            popupElement.classList.add('show');
            setTimeout(function () {
                popupElement.classList.remove('show');
                if (imgEl) {
                    imgEl.onload = null;
                    imgEl.onerror = null;
                    imgEl.removeAttribute('src');
                }
            }, durationMs || 2800);
        };

        if (imgEl && reaction) {
            imgEl.onload = function () { imgEl.style.display = ''; reveal(); };
            imgEl.onerror = function () { imgEl.style.display = 'none'; reveal(); };
            imgEl.src = reaction.src;
        } else {
            reveal();
        }
    }

    function showButtonError(btnConfirm, message, durationMs) {
        if (!btnConfirm) return;
        btnConfirm.textContent = translateText(message);
        btnConfirm.style.backgroundColor = '#F44336';
        btnConfirm.style.transform = 'scale(1.05)';
        setTimeout(function () {
            btnConfirm.textContent = translateText('Confirmar Jugada');
            btnConfirm.style.backgroundColor = '';
            btnConfirm.style.transform = '';
        }, durationMs || 2000);
    }

    function renderPlayerMark(cell, player) {
        if (!cell || cell.querySelector('.cell-mark')) return;
        var mark = document.createElement('span');
        mark.className = 'cell-mark ' + (player === 1 ? 'mark-x' : 'mark-o');
        mark.textContent = player === 1 ? 'X' : 'O';
        cell.appendChild(mark);
    }

    function normalizeSearchText(str) {
        return String(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    }

    function parsePlayerRosterText(rawText) {
        return Array.from(new Set(
            String(rawText).split(/\r?\n/).map(function (line) {
                var trimmed = line.trim();
                if (!trimmed) return '';
                var firstCol = trimmed.indexOf(',') !== -1 ? trimmed.split(',')[0] : trimmed;
                return firstCol.trim().replace(/^"|"$/g, '').trim();
            }).filter(function (name) {
                return name.length > 0 && name.toLowerCase().indexOf('player_name') !== 0;
            })
        ));
    }

    async function loadPlayerRoster(primaryPath, altPath) {
        if (window.location.protocol === 'file:') return FALLBACK_PLAYERS_ROSTER.slice();
        var urls = Array.from(new Set([
            new URL(primaryPath, window.location.href).href,
            primaryPath,
            new URL(altPath, window.location.href).href,
            altPath,
            '/assets/data/data-jugadores.txt',
            '/assets/data/data-1790367964874.csv'
        ]));
        for (var i = 0; i < urls.length; i++) {
            try {
                var response = await fetch(urls[i]);
                if (!response.ok) continue;
                var text = await response.text();
                if (text.trim().charAt(0) === '<') continue;
                var parsed = parsePlayerRosterText(text);
                if (parsed.length > 0) return parsed;
            } catch (err) {
                console.warn('Intento de carga de jugadores falló para ' + urls[i] + ':', err);
            }
        }
        return FALLBACK_PLAYERS_ROSTER.slice();
    }

    function showFatalStartErrorNotice(mainEl, titleText, subtitleText, options) {
        var opts = options || {};
        var container = mainEl || document.querySelector('.main-content') || document.body;
        var existing = container.querySelector('.connection-error-notice');
        if (existing) existing.remove();

        var primaryBtn = opts.primaryActionHtml || '<button type="button" class="connection-error-btn" onclick="location.reload()">Reintentar</button>';
        var backHref = opts.backHref || 'modalidades.html';
        var backLabel = opts.backLabel || 'Volver';

        var notice = document.createElement('div');
        notice.className = 'connection-error-notice';
        notice.setAttribute('role', 'alert');
        notice.innerHTML =
            '<div class="connection-error-header">' +
                '<svg class="error-alert-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                    '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>' +
                '</svg>' +
                '<p class="connection-error-title"></p>' +
            '</div>' +
            '<p class="connection-error-subtitle"></p>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">' +
                primaryBtn +
                '<a href="' + backHref + '" class="connection-error-btn" style="background:transparent;border:1px solid rgba(255,255,255,0.28);">' + backLabel + '</a>' +
            '</div>';
        notice.querySelector('.connection-error-title').textContent = titleText;
        notice.querySelector('.connection-error-subtitle').textContent = subtitleText;
        container.prepend(notice);
    }

    function buildStandardConfig(apiBaseUrl) {
        var base = String(apiBaseUrl || 'https://footlel-backend.onrender.com').replace(/\/+$/, '');
        return {
            RESULT_DISPLAY_DELAY_MS: 3000,
            REACTION_POPUP_DURATION_MS: 2800,
            BUTTON_ERROR_DURATION_MS: 2000,
            AUTOCOMPLETE_MIN_CHARS: 2,
            AUTOCOMPLETE_MAX_RESULTS: 50,
            AUTOCOMPLETE_DEBOUNCE_MS: 100,
            DAILY_MODE_STORAGE_KEY: 'footlel_diario_jugado',
            PLAYERS_CSV_PATH: '../../assets/data/data-jugadores.txt',
            PLAYERS_CSV_ALT_PATH: '../../assets/data/data-1790367964874.csv',
            FALLBACK_SHIELD_IMG: resolveAssetUrl('logo-oscuro.png'),
            API_BASE_URL: base,
            API_ENDPOINTS: {
                START_GAME: base + '/game/start',
                START_GAME_ALT: base + '/game/start-game',
                FINISH_GAME: base + '/game/finish',
                PLAYER_ONE_GUESS: base + '/game/player-guess',
                PLAYER_TWO_GUESS: base + '/game/player2-guess',
                AI_GUESS: base + '/game/ai-guess'
            }
        };
    }

    global.FootlelTateti = {
        IMAGES_BASE_PATH: IMAGES_BASE_PATH,
        CLUB_LEAGUE_FOLDERS: CLUB_LEAGUE_FOLDERS,
        resolveAssetUrl: resolveAssetUrl,
        buildStandardConfig: buildStandardConfig,
        getClubCatalog: function () { return CLUB_TUPLES.map(buildCatalogEntry); },
        getNationCatalog: function () { return NATION_TUPLES.map(buildCatalogEntry); },
        PLAYERS_DATABASE: PLAYERS_DATABASE,
        FALLBACK_PLAYERS_ROSTER: FALLBACK_PLAYERS_ROSTER,
        SUCCESS_REACTIONS: SUCCESS_REACTIONS,
        ERROR_REACTIONS: ERROR_REACTIONS,
        translateText: translateText,
        formatBackendError: formatBackendError,
        ensureAuthToken: ensureAuthToken,
        postStartGame: postStartGame,
        startRoundRequest: startRoundRequest,
        showReactionPopup: showReactionPopup,
        showButtonError: showButtonError,
        renderPlayerMark: renderPlayerMark,
        normalizeSearchText: normalizeSearchText,
        parsePlayerRosterText: parsePlayerRosterText,
        loadPlayerRoster: loadPlayerRoster,
        showFatalStartErrorNotice: showFatalStartErrorNotice
    };
})(window);

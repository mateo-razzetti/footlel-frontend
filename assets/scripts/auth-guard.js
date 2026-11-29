/**
 * FOOTLEL — Registered Session Access Guard
 * assets/scripts/auth-guard.js
 *
 * Blocks guest or unauthenticated users from pages restricted to registered accounts.
 * Must be loaded synchronously in <head> before page scripts execute.
 */
(function (global) {
    'use strict';

    function isRegisteredSession() {
        try {
            var isGuest = localStorage.getItem('footlel_guest') === 'true';
            var token = (localStorage.getItem('footlel_token') || '').trim();
            return !isGuest && Boolean(token) && token !== 'null' && token !== 'undefined';
        } catch (_) {
            return false;
        }
    }

    function enforceRegisteredAccess(redirectUrl) {
        if (!isRegisteredSession()) {
            window.location.replace(redirectUrl || 'menu.html');
            return false;
        }
        return true;
    }

    global.FootlelAuthGuard = {
        isRegisteredSession: isRegisteredSession,
        enforceRegisteredAccess: enforceRegisteredAccess
    };

    enforceRegisteredAccess('menu.html');
})(window);

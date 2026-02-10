/**
 * @file utils.js
 * @description Unified utility functions. Single authoritative implementations.
 * Replaces 3-5 duplicate copies of clamp/lerp/safeGet from the original monolith.
 */

'use strict';

// ═══════════════════════════════════════════════════════════════════════
//                           Core Utilities
// ═══════════════════════════════════════════════════════════════════════

const Utils = {
    clamp(val, min, max) {
        return val < min ? min : val > max ? max : val;
    },

    lerp(a, b, t) {
        return a + (b - a) * t;
    },

    isMobile() {
        return /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
            (navigator.maxTouchPoints > 1);
    },

    nightFactor(time) {
        if (time < 0.22 || time > 0.78) return 1;
        if (time < 0.3) return 1 - (time - 0.22) / 0.08;
        if (time > 0.7) return (time - 0.7) / 0.08;
        return 0;
    },

    lerpColor(c1, c2, t) {
        const p = (c, i) => parseInt(c.slice(i, i + 2), 16);
        const r = Math.round(Utils.lerp(p(c1, 1), p(c2, 1), t));
        const g = Math.round(Utils.lerp(p(c1, 3), p(c2, 3), t));
        const b = Math.round(Utils.lerp(p(c1, 5), p(c2, 5), t));
        return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    },

    resetGameInput(game) {
        if (!game || !game.input) return;
        const inp = game.input;
        inp.left = false;
        inp.right = false;
        inp.jump = false;
        inp.sprint = false;
        inp.mouseLeft = false;
        inp.mouseRight = false;
    }
};

// ═══════════════════════════════════════════════════════════════════════
//                        DOM Utilities
// ═══════════════════════════════════════════════════════════════════════

const DOM = {
    byId(id) { return document.getElementById(id); },
    qs(sel) { return document.querySelector(sel); },
    qsa(sel) { return document.querySelectorAll(sel); }
};

const UI_IDS = Object.freeze({
    loading: 'loading',
    loadProgress: 'load-progress',
    loadStatus: 'load-status',
    game: 'game',
    hotbar: 'hotbar',
    fps: 'fps',
    healthFill: 'health-fill',
    healthValue: 'health-value',
    manaFill: 'mana-fill',
    manaValue: 'mana-value',
    minimap: 'minimap',
    minimapCanvas: 'minimap-canvas',
    miningBar: 'mining-bar',
    miningName: 'mining-name',
    miningPercent: 'mining-percent',
    miningIcon: 'mining-icon',
    timeIcon: 'time-icon',
    timeText: 'time-text',
    info: 'info'
});

// ═══════════════════════════════════════════════════════════════════════
//                        Safe Access Helpers
// (Single authoritative version - eliminates 3+ duplicates)
// ═══════════════════════════════════════════════════════════════════════

function safeGet(arr, index, defaultValue) {
    if (!arr || index < 0 || index >= arr.length) return defaultValue;
    return arr[index];
}

function safeGetProp(obj, prop, defaultValue) {
    if (!obj || typeof obj !== 'object') return defaultValue;
    return obj[prop] !== undefined ? obj[prop] : defaultValue;
}

function safeJSONParse(str, defaultValue) {
    try { return JSON.parse(str); } catch (e) { return defaultValue; }
}

function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
    return a + (b - a) * t;
}

// ═══════════════════════════════════════════════════════════════════════
//                        Event Utilities
// ═══════════════════════════════════════════════════════════════════════

const EventUtils = {
    throttle(fn, delay) {
        let last = 0;
        let timer = null;
        return function (...args) {
            const now = Date.now();
            if (now - last >= delay) {
                last = now;
                fn.apply(this, args);
            } else if (!timer) {
                timer = setTimeout(() => {
                    timer = null;
                    last = Date.now();
                    fn.apply(this, args);
                }, delay - (now - last));
            }
        };
    },

    debounce(fn, delay) {
        let timer = null;
        return function (...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), delay);
        };
    },

    rafThrottle(fn) {
        if (typeof fn !== 'function') return () => {};
        let scheduled = false;
        let lastArgs = null;
        return function (...args) {
            lastArgs = args;
            if (!scheduled) {
                scheduled = true;
                requestAnimationFrame(() => {
                    scheduled = false;
                    try { fn.apply(this, lastArgs); } catch (e) { console.error('[rafThrottle]', e); }
                    lastArgs = null;
                });
            }
        };
    }
};

// ═══════════════════════════════════════════════════════════════════════
//                    Event Manager (lifecycle-managed listeners)
// ═══════════════════════════════════════════════════════════════════════

class EventManager {
    constructor() {
        this.listeners = [];
        this._destroyed = false;
    }
    add(target, event, handler, options) {
        if (this._destroyed) return;
        target.addEventListener(event, handler, options);
        this.listeners.push({ target, event, handler, options });
    }
    removeAll() {
        for (const { target, event, handler } of this.listeners) {
            try { target.removeEventListener(event, handler); } catch (e) { /* noop */ }
        }
        this.listeners = [];
    }
    destroy() {
        this.removeAll();
        this._destroyed = true;
    }
}

// ── Exports ──
window.Utils = Utils;
window.DOM = DOM;
window.UI_IDS = UI_IDS;
window.EventUtils = EventUtils;
window.safeGet = safeGet;
window.safeGetProp = safeGetProp;
window.safeJSONParse = safeJSONParse;
window.clamp = clamp;
window.lerp = lerp;

window.TU = window.TU || {};
Object.assign(window.TU, { EventManager, EventUtils });

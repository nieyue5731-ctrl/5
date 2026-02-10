/**
 * @file defensive.js
 * @description Defensive infrastructure - type guards, assertions, safe math,
 * boundary checks, input validation. Consolidated from TU_Defensive IIFE.
 * Stripped of dead code (RingBuffer, BatchRenderer, LazyLoader, OptimizedLighting removed).
 */

'use strict';

(function(global) {
    // ─── Constants ───
    const WorkerState = Object.freeze({
        IDLE: 'idle', INITIALIZING: 'initializing', READY: 'ready',
        GENERATING: 'generating', RENDERING: 'rendering',
        ERROR: 'error', TERMINATED: 'terminated'
    });

    const ErrorSeverity = Object.freeze({
        DEBUG: 'debug', INFO: 'info', WARN: 'warn', ERROR: 'error', FATAL: 'fatal'
    });

    const EventTypes = Object.freeze({
        TILE_CHANGED: 'tile:changed', LIGHT_UPDATED: 'light:updated',
        PLAYER_MOVED: 'player:moved', WEATHER_CHANGED: 'weather:changed',
        WORLD_LOADED: 'world:loaded', WORKER_ERROR: 'worker:error',
        RENDER_FRAME: 'render:frame'
    });

    // ─── Global Error Tracking ───
    global.__TU_ERROR_COUNT__ = 0;
    global.__TU_MAX_ERRORS__ = 100;
    global.__TU_FATAL_ERROR__ = false;

    global.onerror = function(msg, url, line, col, error) {
        global.__TU_ERROR_COUNT__++;
        console.error('[Global Error #' + global.__TU_ERROR_COUNT__ + ']', { msg, url, line, col, error });
        if (global.__TU_ERROR_COUNT__ > global.__TU_MAX_ERRORS__) {
            global.__TU_FATAL_ERROR__ = true;
            console.error('[CRITICAL] Error count exceeded threshold');
            if (global.game && typeof global.game.pause === 'function') {
                global.game.pause();
            }
        }
        return false;
    };

    global.addEventListener('unhandledrejection', function(event) {
        global.__TU_ERROR_COUNT__++;
        console.error('[Unhandled Rejection #' + global.__TU_ERROR_COUNT__ + ']', event.reason);
        event.preventDefault();
    });

    // ─── Type Guards ───
    const TypeGuards = {
        isValidNumber(val) { return typeof val === 'number' && !isNaN(val) && isFinite(val); },
        isValidInteger(val) { return Number.isInteger(val); },
        isValidPositiveInteger(val) { return Number.isInteger(val) && val >= 0; },
        isValidString(val, maxLength = 10000) { return typeof val === 'string' && val.length <= maxLength; },
        isValidArray(val) { return Array.isArray(val); },
        isValidFunction(val) { return typeof val === 'function'; },
        isValidObject(val) { return val !== null && typeof val === 'object' && !Array.isArray(val); },
        isValidCanvas(canvas) { return canvas && typeof canvas.getContext === 'function'; },
        isValidContext(ctx) { return ctx && typeof ctx.drawImage === 'function'; },
        isValidCoordinate(x, y, w, h) {
            return this.isValidInteger(x) && this.isValidInteger(y) &&
                   this.isValidInteger(w) && this.isValidInteger(h) &&
                   x >= 0 && x < w && y >= 0 && y < h;
        },
        isValidTileId(id, maxId = 256) { return this.isValidInteger(id) && id >= 0 && id < maxId; },
        isGameInstance(g) { return g && typeof g === 'object' && typeof g.loop === 'function'; }
    };

    // ─── Safe Math ───
    const SafeMath = {
        clamp(val, min, max) {
            if (!TypeGuards.isValidNumber(val)) return min;
            return val < min ? min : val > max ? max : val;
        },
        clampInt(val, min, max) {
            if (!TypeGuards.isValidInteger(val)) return min;
            return val < min ? min : val > max ? max : val;
        },
        divFloor(n, d) { return d === 0 ? 0 : Math.floor(n / d); },
        toIndex(x, y, width) { return y * width + x; },
        toInt32(val) {
            const n = Number(val);
            return Number.isFinite(n) ? n | 0 : 0;
        }
    };

    // ─── Boundary Checks ───
    const BoundaryChecks = {
        clamp: SafeMath.clamp,
        clampInt: SafeMath.clampInt,
        safeArrayAccess(arr, index, defaultValue = undefined) {
            if (!Array.isArray(arr)) return defaultValue;
            if (!Number.isInteger(index) || index < 0 || index >= arr.length) return defaultValue;
            return arr[index];
        },
        safe2DArrayAccess(arr, x, y, defaultValue = undefined) {
            if (!Array.isArray(arr)) return defaultValue;
            const col = arr[x];
            if (!col || !Array.isArray(col)) return defaultValue;
            if (!Number.isInteger(y) || y < 0 || y >= col.length) return defaultValue;
            return col[y];
        },
        safeDivide(a, b, defaultValue = 0) {
            if (!TypeGuards.isValidNumber(b) || b === 0) return defaultValue;
            return a / b;
        }
    };

    // ─── Input Validation ───
    const InputValidator = {
        validateCoordinate(x, y, w, h) {
            if (!TypeGuards.isValidCoordinate(x, y, w, h)) {
                return { valid: false, x: SafeMath.clampInt(x | 0, 0, w - 1), y: SafeMath.clampInt(y | 0, 0, h - 1) };
            }
            return { valid: true, x, y };
        },
        sanitizeString(str) {
            if (!TypeGuards.isValidString(str)) return '';
            return str.replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' })[c]);
        },
        sanitizeNumber(num, defaultVal = 0) {
            return TypeGuards.isValidNumber(num) ? num : defaultVal;
        }
    };

    // ─── Safe Error Reporter ───
    const SafeErrorReporter = {
        _history: [],
        _maxHistory: 50,
        report(error, context = {}) {
            const entry = {
                ts: Date.now(),
                msg: (error && error.message) ? error.message : String(error),
                ctx: context
            };
            this._history.push(entry);
            if (this._history.length > this._maxHistory) this._history.shift();
            console.error('[TU Error]', entry.msg, context);
        }
    };

    // ─── Safe World Access ───
    const SafeAccess = {
        getTile(world, x, y) {
            if (!world || !world.tiles) return 0;
            x = x | 0; y = y | 0;
            if (x < 0 || x >= (world.w || 0) || y < 0 || y >= (world.h || 0)) return 0;
            const col = world.tiles[x];
            if (!col) return 0;
            return col[y] | 0;
        },
        getLight(world, x, y) {
            if (!world || !world.light) return 0;
            x = x | 0; y = y | 0;
            if (x < 0 || x >= (world.w || 0) || y < 0 || y >= (world.h || 0)) return 0;
            const col = world.light[x];
            if (!col) return 0;
            return col[y] | 0;
        },
        setTile(world, x, y, val) {
            if (!world || !world.tiles) return false;
            x = x | 0; y = y | 0;
            if (x < 0 || x >= (world.w || 0) || y < 0 || y >= (world.h || 0)) return false;
            const col = world.tiles[x];
            if (!col) return false;
            col[y] = val | 0;
            return true;
        },
        setLight(world, x, y, val) {
            if (!world || !world.light) return false;
            x = x | 0; y = y | 0;
            if (x < 0 || x >= (world.w || 0) || y < 0 || y >= (world.h || 0)) return false;
            const col = world.light[x];
            if (!col) return false;
            col[y] = val | 0;
            return true;
        }
    };

    // ─── Resource Tracking ───
    const ResourceManager = {
        _resources: [],
        track(resource) { this._resources.push(resource); },
        disposeAll() {
            for (const r of this._resources) {
                try {
                    if (r && typeof r.close === 'function') r.close();
                    else if (r && typeof r.terminate === 'function') r.terminate();
                } catch (e) { /* noop */ }
            }
            this._resources = [];
        }
    };

    // ─── Export ───
    const TU_Defensive = {
        WorkerState, ErrorSeverity, EventTypes,
        TypeGuards, SafeMath, BoundaryChecks,
        InputValidator, SafeErrorReporter, SafeAccess,
        ResourceManager
    };

    global.TU_Defensive = TU_Defensive;
    global.TU_SAFE = {
        reportError: SafeErrorReporter.report.bind(SafeErrorReporter),
        SafeAccess
    };

    global.TU = global.TU || {};
    Object.assign(global.TU, {
        TypeGuards, SafeMath, BoundaryChecks,
        InputValidator, SafeAccess, SafeErrorReporter
    });

})(window);

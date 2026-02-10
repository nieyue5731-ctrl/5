/**
 * @file pools.js
 * @description Object/Vector/Array pools and Memory Manager.
 * VecPool.release and ArrayPool.release use O(1) tag-based duplicate prevention
 * (replaces O(n) includes() from original).
 * ObjectPool.get no longer clears all properties (anti-pattern removed).
 * PerfMonitor.getMinFPS uses iterative max instead of Math.max(...arr) to prevent stack overflow.
 */

'use strict';

// ═══════════════════════════════════════════════════════════════════════
//                         Object Pool
// ═══════════════════════════════════════════════════════════════════════

const ObjectPool = {
    _pools: new Map(),
    _typeCount: 0,
    MAX_TYPES: 100,
    MAX_POOL_SIZE: 500,

    get(type, factory) {
        if (typeof type !== 'string' || type.length === 0) return factory();
        let pool = this._pools.get(type);
        if (!pool) {
            if (this._typeCount >= this.MAX_TYPES) return factory();
            pool = [];
            this._pools.set(type, pool);
            this._typeCount++;
        }
        if (pool.length > 0) return pool.pop();
        return factory();
    },

    release(type, obj) {
        if (!obj || typeof obj !== 'object' || typeof type !== 'string') return;
        let pool = this._pools.get(type);
        if (!pool) {
            if (this._typeCount >= this.MAX_TYPES) return;
            pool = [];
            this._pools.set(type, pool);
            this._typeCount++;
        }
        if (pool.length < this.MAX_POOL_SIZE) pool.push(obj);
    },

    clear(type) {
        if (type) {
            if (this._pools.has(type)) {
                this._pools.delete(type);
                this._typeCount = Math.max(0, this._typeCount - 1);
            }
        } else {
            this._pools.clear();
            this._typeCount = 0;
        }
    },

    getStats() {
        let totalObjects = 0;
        this._pools.forEach(pool => { totalObjects += pool.length; });
        return { typeCount: this._typeCount, totalObjects, maxTypes: this.MAX_TYPES, maxPoolSize: this.MAX_POOL_SIZE };
    }
};

// ═══════════════════════════════════════════════════════════════════════
//                     Vector Pool (O(1) release)
// ═══════════════════════════════════════════════════════════════════════

const VecPool = {
    _pool: [],
    _maxSize: 200,

    get(x = 0, y = 0) {
        const safeX = Number.isFinite(x) ? x : 0;
        const safeY = Number.isFinite(y) ? y : 0;
        if (this._pool.length > 0) {
            const v = this._pool.pop();
            if (v && typeof v === 'object') {
                v.x = safeX; v.y = safeY; v._pooled = false;
                return v;
            }
        }
        return { x: safeX, y: safeY, _pooled: false };
    },

    release(v) {
        if (!v || typeof v !== 'object') return;
        if (v._pooled) return; // O(1) duplicate check
        if (this._pool.length < this._maxSize) {
            v.x = 0; v.y = 0; v._pooled = true;
            this._pool.push(v);
        }
    },

    clear() { this._pool = []; }
};

// ═══════════════════════════════════════════════════════════════════════
//                     Array Pool (O(1) release)
// ═══════════════════════════════════════════════════════════════════════

const ArrayPool = {
    _pools: new Map(),
    _typeCount: 0,
    MAX_TYPES: 10,
    MAX_POOL_SIZE: 50,

    get(size = 0) {
        const safeSize = Number.isInteger(size) && size >= 0 ? size : 0;
        const key = safeSize <= 16 ? 16 : safeSize <= 64 ? 64 : safeSize <= 256 ? 256 : 1024;
        let pool = this._pools.get(key);
        if (!pool) {
            if (this._typeCount >= this.MAX_TYPES) return new Array(safeSize);
            pool = [];
            this._pools.set(key, pool);
            this._typeCount++;
        }
        if (pool.length > 0) {
            const arr = pool.pop();
            if (Array.isArray(arr)) { arr.length = 0; arr._pooled = false; return arr; }
        }
        return new Array(safeSize);
    },

    release(arr) {
        if (!Array.isArray(arr)) return;
        if (arr._pooled) return; // O(1) duplicate check
        const len = arr.length;
        const key = len <= 16 ? 16 : len <= 64 ? 64 : len <= 256 ? 256 : 1024;
        let pool = this._pools.get(key);
        if (!pool) {
            if (this._typeCount >= this.MAX_TYPES) return;
            pool = [];
            this._pools.set(key, pool);
            this._typeCount++;
        }
        if (pool.length < this.MAX_POOL_SIZE) {
            arr._pooled = true;
            arr.length = 0;
            pool.push(arr);
        }
    },

    clear() { this._pools.clear(); this._typeCount = 0; }
};

// ═══════════════════════════════════════════════════════════════════════
//                     Memory Manager
// ═══════════════════════════════════════════════════════════════════════

const MemoryManager = {
    _lastCleanup: 0,
    _cleanupInterval: 30000,
    _cleanupCount: 0,
    _maxCleanups: 10000,

    tick(now) {
        if (!Number.isFinite(now) || this._cleanupCount >= this._maxCleanups) return;
        if (now - this._lastCleanup > this._cleanupInterval) {
            this._lastCleanup = now;
            this._cleanupCount++;
            this.cleanup();
        }
    },

    cleanup() {
        try {
            if (window.ObjectPool && window.ObjectPool._pools) {
                window.ObjectPool._pools.forEach((pool) => {
                    if (Array.isArray(pool) && pool.length > 100) pool.length = 100;
                });
            }
            if (window.VecPool && Array.isArray(window.VecPool._pool) && window.VecPool._pool.length > 100) {
                window.VecPool._pool.length = 100;
            }
            if (window.ArrayPool && window.ArrayPool._pools) {
                window.ArrayPool._pools.forEach((pool) => {
                    if (Array.isArray(pool) && pool.length > 20) pool.length = 20;
                });
            }
        } catch (e) { console.error('[MemoryManager]', e); }
    },

    reset() { this._cleanupCount = 0; this._lastCleanup = 0; }
};

// ═══════════════════════════════════════════════════════════════════════
//              Performance Monitor (safe max - no stack overflow)
// ═══════════════════════════════════════════════════════════════════════

const PerfMonitor = {
    _samples: [],
    _maxSamples: 60,
    _lastFrame: 0,
    _frameCount: 0,

    frame(timestamp) {
        if (!Number.isFinite(timestamp)) return;
        this._frameCount++;
        if (this._lastFrame) {
            const delta = timestamp - this._lastFrame;
            if (delta > 0 && delta < 10000) {
                this._samples.push(delta);
                if (this._samples.length > this._maxSamples) this._samples.shift();
            }
        }
        this._lastFrame = timestamp;
    },

    reset() { this._samples = []; this._lastFrame = 0; this._frameCount = 0; },

    getAverageFPS() {
        if (this._samples.length === 0) return 60;
        const valid = this._samples.filter(s => s > 0 && s < 1000);
        if (valid.length === 0) return 60;
        const avg = valid.reduce((a, b) => a + b, 0) / valid.length;
        return Math.max(1, Math.min(999, Math.round(1000 / avg)));
    },

    getMinFPS() {
        if (this._samples.length === 0) return 60;
        const valid = this._samples.filter(s => s > 0 && s < 1000);
        if (valid.length === 0) return 60;
        // Iterative max instead of Math.max(...arr) to prevent stack overflow
        let maxVal = 0;
        for (let i = 0; i < valid.length; i++) {
            if (valid[i] > maxVal) maxVal = valid[i];
        }
        return Math.max(1, Math.min(999, Math.round(1000 / maxVal)));
    },

    getFrameTimeStats() {
        if (this._samples.length === 0) return { avg: '16.67', min: '16.67', max: '16.67' };
        const valid = this._samples.filter(s => s > 0 && s < 1000);
        if (valid.length === 0) return { avg: '16.67', min: '16.67', max: '16.67' };
        const avg = valid.reduce((a, b) => a + b, 0) / valid.length;
        let minVal = Infinity, maxVal = 0;
        for (let i = 0; i < valid.length; i++) {
            if (valid[i] < minVal) minVal = valid[i];
            if (valid[i] > maxVal) maxVal = valid[i];
        }
        return { avg: avg.toFixed(2), min: minVal.toFixed(2), max: maxVal.toFixed(2) };
    }
};

// ═══════════════════════════════════════════════════════════════════════
//              Texture Cache (O(1) LRU using Map order)
// ═══════════════════════════════════════════════════════════════════════

const TextureCache = {
    _cache: new Map(),
    _maxSize: 200,
    _hitCount: 0,
    _missCount: 0,

    get(key) {
        if (key === undefined || key === null) return null;
        const val = this._cache.get(key);
        if (val !== undefined) {
            this._hitCount++;
            this._cache.delete(key);
            this._cache.set(key, val);
            return val;
        }
        this._missCount++;
        return null;
    },

    set(key, value) {
        if (key === undefined || key === null) return;
        if (this._cache.has(key)) {
            this._cache.delete(key);
            this._cache.set(key, value);
            return;
        }
        while (this._cache.size >= this._maxSize) {
            const oldest = this._cache.keys().next().value;
            this._cache.delete(oldest);
        }
        this._cache.set(key, value);
    },

    clear() { this._cache.clear(); this._hitCount = 0; this._missCount = 0; }
};

// ═══════════════════════════════════════════════════════════════════════
//              Particle Pool
// ═══════════════════════════════════════════════════════════════════════

class ParticlePool {
    constructor(maxSize = 500) {
        this.maxSize = maxSize;
        this.pool = [];
        this.active = [];
        for (let i = 0; i < maxSize; i++) {
            this.pool.push({x:0, y:0, vx:0, vy:0, life:0, maxLife:0, color:'', size:0, active:false});
        }
    }
    spawn(x, y, vx, vy, color, size, life) {
        let p = this.pool.length > 0 ? this.pool.pop() : null;
        if (!p && this.active.length > 0) {
            p = this.active[0];
            this.active[0] = this.active[this.active.length - 1];
            this.active.length--;
        }
        if (!p) return null;
        p.x = x; p.y = y; p.vx = vx; p.vy = vy;
        p.color = color; p.size = size; p.life = life;
        p.maxLife = life; p.active = true;
        this.active.push(p);
        return p;
    }
    update(dt) {
        let write = 0;
        for (let i = 0; i < this.active.length; i++) {
            const p = this.active[i];
            p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
            if (p.life > 0) {
                this.active[write++] = p;
            } else {
                p.active = false;
                this.pool.push(p);
            }
        }
        this.active.length = write;
    }
    render(ctx, camX, camY) {
        for (const p of this.active) {
            ctx.globalAlpha = p.life / p.maxLife;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x - camX, p.y - camY, p.size, p.size);
        }
        ctx.globalAlpha = 1;
    }
}

// ── PERF_MONITOR compatibility shim ──
window.PERF_MONITOR = {
    record() { if (window.PerfMonitor) window.PerfMonitor.frame(performance.now()); },
    getAverageFPS() { return window.PerfMonitor ? window.PerfMonitor.getAverageFPS() : 60; }
};

// ── Exports ──
window.ObjectPool = ObjectPool;
window.VecPool = VecPool;
window.ArrayPool = ArrayPool;
window.MemoryManager = MemoryManager;
window.PerfMonitor = PerfMonitor;
window.TextureCache = TextureCache;

window.TU = window.TU || {};
Object.assign(window.TU, { ParticlePool });

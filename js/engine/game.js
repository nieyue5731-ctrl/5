/**
 * @file game.js
 * @description Auto-extracted from monolithic HTML, organized into module.
 */

'use strict';

(function () {
  'use strict';

  if (!window.TU || !window.TU.Game || !window.TU.Game.prototype) return;

  const proto = window.TU.Game.prototype;
  if (proto.__TU_FINAL_SPREADLIGHT_PATCHED__) return;

  const _orig = proto._spreadLight;

  proto._spreadLight = function (sx, sy, level) {
    try {
      const world = this.world;
      if (!world || !world.tiles || !world.light) {
        if (typeof _orig === 'function') return _orig.call(this, sx, sy, level);
        return;
      }

      const w = world.w | 0;
      const h = world.h | 0;
      if (w <= 0 || h <= 0) {
        if (typeof _orig === 'function') return _orig.call(this, sx, sy, level);
        return;
      }

      const tiles = world.tiles;
      const light = world.light;

      // SOLID lookup table（优先使用 TU.BLOCK_SOLID）
      const SOLID = (window.TU && window.TU.BLOCK_SOLID) || window.BLOCK_SOLID;
      const solidArr = (SOLID && typeof SOLID.length === 'number') ? SOLID : null;
      if (!solidArr) {
        if (typeof _orig === 'function') return _orig.call(this, sx, sy, level);
        return;
      }

      // 访问标记数组（避免 Set 分配）
      const size = w * h;
      if (!this._lightVisited || this._lightVisited.length !== size) {
        this._lightVisited = new Uint32Array(size);
        this._lightVisitMark = 1;
      }
      let mark = (++this._lightVisitMark) >>> 0;
      if (mark === 0) {
        this._lightVisited.fill(0);
        mark = 1;
        this._lightVisitMark = 1;
      }
      const visited = this._lightVisited;

      const qx = this._lightQx || (this._lightQx = []);
      const qy = this._lightQy || (this._lightQy = []);
      const ql = this._lightQl || (this._lightQl = []);
      qx.length = 0; qy.length = 0; ql.length = 0;

      sx = sx | 0;
      sy = sy | 0;
      level = level | 0;
      if (level <= 0) return;

      qx.push(sx); qy.push(sy); ql.push(level);

      let head = 0;
      while (head < qx.length) {
        const x = qx[head] | 0;
        const y = qy[head] | 0;
        const l = ql[head] | 0;
        head++;

        if (l <= 0 || x < 0 || x >= w || y < 0 || y >= h) continue;

        const idx = x + y * w;
        if (visited[idx] === mark) continue;
        visited[idx] = mark;

        const colL = light[x];
        if (!colL) continue;
        if (l > colL[y]) colL[y] = l;

        const colT = tiles[x];
        if (!colT) continue;
        const id = colT[y] | 0;

        const nl = l - (solidArr[id] ? 2 : 1);
        if (nl > 0) {
          qx.push(x - 1, x + 1, x, x);
          qy.push(y, y, y - 1, y + 1);
          ql.push(nl, nl, nl, nl);
        }

        // Hard cap: prevent runaway queue growth
        if (qx.length > 12000) break;
      }
    } catch (e) {
      try { if (typeof _orig === 'function') return _orig.call(this, sx, sy, level); } catch (_) {}
    }
  };

  proto.__TU_FINAL_SPREADLIGHT_PATCHED__ = true;
  console.log('🛠️ Final SpreadLight Patch Applied (safe)');
})();/**
 * @file _unmatched.js
 * @description Auto-extracted from monolithic HTML, organized into module.
 */

'use strict';

/**
 * Performance Monitor - delegates to PerfMonitor (defined later) to avoid duplication
 */
window.PERF_MONITOR = {
    record(ft) { if (window.PerfMonitor) window.PerfMonitor.frame(performance.now()); },
    getAverageFPS() { return window.PerfMonitor ? window.PerfMonitor.getAverageFPS() : 60; }
};

// ════════════════ Next Script Block ════════════════


        /**
         * ═══════════════════════════════════════════════════════════════════════════════
         *                    TERRARIA ULTRA - AESTHETIC EDITION
         * ═══════════════════════════════════════════════════════════════════════════════
         *  全面美学优化版 - 玻璃态UI | 渐变色彩 | 粒子特效 | 流畅动画
         * ═══════════════════════════════════════════════════════════════════════════════
         */

        // 初始化加载粒子
        (function initLoadingParticles() {
            const container = document.querySelector('.loading-particles');
            if (!container) return;
            const frag = document.createDocumentFragment();
            const colors = ['#ffeaa7', '#fd79a8', '#a29bfe', '#74b9ff'];
            // 动态粒子数量：综合硬件线程数与 DPR，低端/高 DPR 设备更省电
            const cores = navigator.hardwareConcurrency || 4;
            const dpr = window.devicePixelRatio || 1;
            const reduce = (() => {
                try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch { return false; }
            })();
            let particleCount = Math.round(18 + cores * 2);
            if (dpr >= 2) particleCount -= 4;
            if (dpr >= 3) particleCount -= 6;
            if (reduce) particleCount = Math.min(particleCount, 16);
            particleCount = Math.max(12, Math.min(60, particleCount));
            for (let i = 0; i < particleCount; i++) {
                const p = document.createElement('div');
                p.className = 'particle';
                p.style.left = (Math.random() * 100).toFixed(3) + '%';
                p.style.animationDelay = (Math.random() * 10).toFixed(2) + 's';
                p.style.animationDuration = (8 + Math.random() * 6).toFixed(2) + 's';
                p.style.background = colors[(Math.random() * colors.length) | 0];
                frag.appendChild(p);
            }
            container.appendChild(frag);
        })();

        // ═══════════════════════════════════════════════════════════════════════════════
        //                                  工具函数
        // ═══════════════════════════════════════════════════════════════════════════════

// ════════════════ Next Script Block ════════════════

        const __hexToRgbCache = new Map();
        const __rgb0 = Object.freeze({ r: 0, g: 0, b: 0 });

        const Utils = {
            clamp: (v, min, max) => Math.max(min, Math.min(max, v)),
            lerp: (a, b, t) => a + (b - a) * t,
            smoothstep: (edge0, edge1, x) => {
                if (edge0 === edge1) return x < edge0 ? 0 : 1;
                const t = Utils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
                return t * t * (3 - 2 * t);
            },
            lerpColor: (hexA, hexB, t) => {
                const a = Utils.hexToRgb(hexA);
                const b = Utils.hexToRgb(hexB);
                const r = Math.round(Utils.lerp(a.r, b.r, t));
                const g = Math.round(Utils.lerp(a.g, b.g, t));
                const b2 = Math.round(Utils.lerp(a.b, b.b, t));
                return Utils.rgbToHex(r, g, b2);
            },
            // 0=白天, 1=深夜；在黎明/黄昏附近做 smoothstep 过渡
            nightFactor: (time, dawnStart = 0.18, dawnEnd = 0.28, duskStart = 0.72, duskEnd = 0.82) => {
                const n1 = 1 - Utils.smoothstep(dawnStart, dawnEnd, time);
                const n2 = Utils.smoothstep(duskStart, duskEnd, time);
                return Utils.clamp(n1 + n2, 0, 1);
            },
            dist: (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1),
            isMobile: () => {
                try {
                    // ✅ 手动强制：?forceMobile=1 / ?forceDesktop=1（或 ?mobile=1 / ?desktop=1）
                    const qs = new URLSearchParams(window.location.search);
                    if (qs.get('forceDesktop') === '1' || qs.get('desktop') === '1') return false;
                    if (qs.get('forceMobile') === '1' || qs.get('mobile') === '1') return true;

                    // ✅ 优先：User-Agent Client Hints（Chromium 系内浏览器）
                    if (navigator.userAgentData && typeof navigator.userAgentData.mobile === 'boolean') {
                        return navigator.userAgentData.mobile;
                    }

                    const ua = (navigator.userAgent || '').toLowerCase();
                    const platform = (navigator.platform || '').toLowerCase();

                    // ✅ iPadOS 13+：可能伪装成 “Macintosh”，但通常 platform=MacIntel 且具备多点触控
                    const maxTouchPoints = navigator.maxTouchPoints || navigator.msMaxTouchPoints || 0;
                    const isIPadOS = (platform === 'macintel' || ua.includes('macintosh')) && maxTouchPoints > 1;

                    // ✅ 常见移动/平板/阅读器 UA 关键字（部分“桌面模式”也可能带 Mobile/Tablet）
                    const uaLooksMobile = /android|iphone|ipod|ipad|windows phone|iemobile|blackberry|bb10|opera mini|opera mobi|mobile|webos|silk|kindle|kfapwi|kftt|tablet|playbook/.test(ua);

                    if (isIPadOS || uaLooksMobile) return true;

                    // ✅ 触控能力兜底（有些浏览器 UA 会伪装成桌面）
                    const hasTouch = ('ontouchstart' in window) || maxTouchPoints > 0;

                    // ✅ 媒体查询特征（部分旧 WebView 不支持，做保护）
                    const mql = (q) => (window.matchMedia ? window.matchMedia(q).matches : false);
                    const coarsePointer = mql('(pointer: coarse)') || mql('(any-pointer: coarse)');
                    const noHover = mql('(hover: none)') || mql('(any-hover: none)');

                    // ✅ 视口尺寸兜底：大屏手机横屏时 width 可能 > 768，取“短边”更可靠
                    const vw = window.innerWidth || 0;
                    const vh = window.innerHeight || 0;
                    const minSide = Math.min(vw, vh);
                    const smallViewport = minSide > 0 && minSide <= 900;

                    if (hasTouch && (coarsePointer || noHover)) return true;
                    if (hasTouch && smallViewport) return true;

                    return false;
                } catch (e) {
                    // 最终兜底：只要能触控，就当作需要移动端 UI
                    return ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
                }
            },

            /** 给 <html> 打上 is-mobile / is-desktop，解决部分机型媒体查询/UA 异常导致的“显示电脑端界面” */
            applyDeviceClass: () => {
                const root = document.documentElement;
                if (!root) return;
                const mobile = Utils.isMobile();
                root.classList.toggle('is-mobile', mobile);
                root.classList.toggle('is-desktop', !mobile);
            },

            hexToRgb: (hex) => {
                if (typeof hex !== 'string') return __rgb0;
                // Normalize: '#rrggbb'
                let key = hex;
                if (key[0] !== '#') key = '#' + key;
                if (key.length !== 7) {
                    // best-effort normalize (rare path)
                    key = ('#' + key.replace('#', '').toLowerCase().padStart(6, '0')).slice(0, 7);
                } else {
                    key = key.toLowerCase();
                }
                let c = __hexToRgbCache.get(key);
                if (c) return c;
                const r = parseInt(key.slice(1, 3), 16) || 0;
                const g = parseInt(key.slice(3, 5), 16) || 0;
                const b = parseInt(key.slice(5, 7), 16) || 0;
                c = Object.freeze({ r, g, b });
                __hexToRgbCache.set(key, c);
                return c;
            },
            rgbToHex: (r, g, b) => '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join(''),
            resetGameInput: (game) => {
                try {
                    if (!game || !game.input) return;
                    const inp = game.input;
                    inp.left = false; inp.right = false; inp.jump = false; inp.sprint = false;
                    if ('mouseLeft' in inp) inp.mouseLeft = false;
                    if ('mouseRight' in inp) inp.mouseRight = false;
                    if ('mouseMiddle' in inp) inp.mouseMiddle = false;
                    const im = game.services && game.services.input;
                    if (im) {
                        if ('_holdLeftMs' in im) im._holdLeftMs = 0;
                        if ('_holdRightMs' in im) im._holdRightMs = 0;
                        if ('_holdSprint' in im) im._holdSprint = false;
                        if ('_holdDir' in im) im._holdDir = 0;
                        if ('_holdJustStarted' in im) im._holdJustStarted = false;
                    }
                } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
            },
            easeOutBack: (t) => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2)
        };

        // 设备模式标记：尽早打上 class，兼容部分机型/浏览器“桌面模式”导致的移动端识别异常
        Utils.applyDeviceClass();
        // 旋转/尺寸变化时同步更新（只影响 CSS/UI，不会打断游戏进程）
        // 旋转/尺寸变化时同步更新（节流到 rAF，避免 resize 连续触发导致重复计算）
        let __tuDeviceClassRaf = 0;

        // SafeAccess: delegate to TU_Defensive.WorldAccess (already defined in head)
        // This avoids a duplicate definition while keeping the same API for existing callers
        const SafeAccess = (window.TU_Defensive && window.TU_Defensive.WorldAccess) || {
            getTile(world, x, y, defaultValue = 0) {
                if (!world || !world.tiles) return defaultValue;
                if (x < 0 || y < 0 || x >= world.w || y >= world.h) return defaultValue;
                return world.tiles[x][y];
            },
            setTile(world, x, y, value) {
                if (!world || !world.tiles) return false;
                if (x < 0 || y < 0 || x >= world.w || y >= world.h) return false;
                world.tiles[x][y] = value;
                return true;
            },
            getLight(world, x, y, defaultValue = 0) {
                if (!world || !world.light) return defaultValue;
                if (x < 0 || y < 0 || x >= world.w || y >= world.h) return defaultValue;
                return world.light[x][y];
            },
            setLight(world, x, y, value) {
                if (!world || !world.light) return false;
                if (x < 0 || y < 0 || x >= world.w || y >= world.h) return false;
                world.light[x][y] = value;
                return true;
            }
        };

        const __tuDeviceClassRafCb = () => {
            __tuDeviceClassRaf = 0;
            Utils.applyDeviceClass();
        };
        const __tuScheduleDeviceClass = () => {
            if (__tuDeviceClassRaf) return;
            __tuDeviceClassRaf = requestAnimationFrame(__tuDeviceClassRafCb);
        };
        const __tuScheduleDeviceClassDelayed = () => { setTimeout(__tuScheduleDeviceClass, 50); };
        window.addEventListener('resize', __tuScheduleDeviceClass, { passive: true });
        window.addEventListener('orientationchange', __tuScheduleDeviceClassDelayed, { passive: true });

        // ───────────────────────────────────────────────────────────────────────────────
        //                           DOM 工具与集中常量（可维护性增强）
        // ───────────────────────────────────────────────────────────────────────────────
        /** 统一 DOM 访问，减少散落的 getElementById / querySelector */
        const DOM = Object.freeze({
            byId: (id) => document.getElementById(id),
            qs: (sel, root = document) => root.querySelector(sel),
            qsa: (sel, root = document) => Array.from(root.querySelectorAll(sel)),
        });

        /** 页面元素 ID（集中管理，避免 magic string） */
        const UI_IDS = Object.freeze({
            loading: 'loading',
            loadProgress: 'load-progress',
            loadStatus: 'load-status',
            fullscreenBtn: 'fullscreen-btn',
        });

        /** 输入映射（集中管理，便于扩展/改键） */
        const INPUT_KEYS = Object.freeze({
            LEFT: new Set(['KeyA', 'ArrowLeft']),
            RIGHT: new Set(['KeyD', 'ArrowRight']),
            JUMP: new Set(['KeyW', 'ArrowUp', 'Space']),
            SPRINT: new Set(['ShiftLeft', 'ShiftRight'])
        });

        const MOUSE_BUTTON = Object.freeze({ LEFT: 0, RIGHT: 2 });

        /** 背包限制（集中管理） */
        const INVENTORY_LIMITS = Object.freeze({
            MAX_SIZE: 36,
            MAX_STACK: 999
        });

        // ───────────────────────── Exports ─────────────────────────
        window.TU = window.TU || {};
        Object.assign(window.TU, { Utils, DOM, UI_IDS, INPUT_KEYS, MOUSE_BUTTON, INVENTORY_LIMITS });

        // ───────────────────────────────────────────────────────────────────────────────
        //                               PatchManager（统一补丁/包裹标记）
        // 目的：合并散落的 __tu_xxxWrapped 标志逻辑，提升可维护性；并提供 once/wrap 工具。
        // ───────────────────────────────────────────────────────────────────────────────
        class PatchManager {

            /** 仅执行一次 */
            static once(key, fn) {
                if (PatchManager.flags[key]) return false;
                PatchManager.flags[key] = 1;
                try { fn && fn(); } catch (e) { console.warn('[TU] patch once failed', key, e); }
                return true;
            }
            /** 包裹原型方法，仅一次；wrapper: (orig) => function */
            static wrapProto(proto, method, key, wrapper) {
                if (!proto) return false;
                const orig = proto[method];
                if (typeof orig !== 'function') return false;
                const mark = '__tu_wrap_' + key;
                if (orig[mark]) return false;
                const wrapped = wrapper(orig);
                try { wrapped[mark] = true; } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                proto[method] = wrapped;
                return true;
            }
        }
        PatchManager.flags = (window.__TU_PATCH_ONCE__ = window.__TU_PATCH_ONCE__ || Object.create(null));

        // ───────────────────────────────────────────────────────────────────────────────
        //                    Backdrop-filter 支持检测（无则自动降级）
        // ───────────────────────────────────────────────────────────────────────────────
        (function detectBackdropFilterSupport() {
            try {
                const ok = !!(window.CSS && (CSS.supports('backdrop-filter: blur(1px)') || CSS.supports('-webkit-backdrop-filter: blur(1px)')));
                document.documentElement.classList.toggle('no-backdrop', !ok);
            } catch {
                document.documentElement.classList.add('no-backdrop');
            }
        })();

        // ───────────────────────── Exports ─────────────────────────
        window.TU = window.TU || {};
        Object.assign(window.TU, { PatchManager });

// ════════════════ Next Script Block ════════════════

[
  {
    "id": "dungeon_room_basic",
    "tags": ["dungeon", "room"],
    "weight": 3,
    "depth": [0.62, 0.92],
    "anchor": [0.5, 0.5],
    "placement": { "mode": "underground", "minSolidRatio": 0.55, "defaultWall": 2 },
    "pattern": [
      "#############",
      "#...........#",
      "#..l.....l..#",
      "#...........#",
      "#.....C.....#",
      "#...........#",
      "#..l.....l..#",
      "#...........#",
      "#############"
    ],
    "legend": {
      "#": { "tile": "DUNGEON_BRICK", "replace": "any" },
      ".": { "tile": "AIR", "wall": 2, "replace": "any" },
      "l": { "tile": "LANTERN", "replace": "any" },
      "C": { "tile": "TREASURE_CHEST", "replace": "any" }
    },
    "connectors": [
      { "x": 0, "y": 4, "dir": "left", "len": 18, "carve": true, "wall": 2 },
      { "x": 12, "y": 4, "dir": "right", "len": 18, "carve": true, "wall": 2 }
    ]
  },
  {
    "id": "ruin_shrine",
    "tags": ["ruin", "room"],
    "weight": 2,
    "depth": [0.38, 0.74],
    "anchor": [0.5, 0.5],
    "placement": { "mode": "underground", "minSolidRatio": 0.45, "defaultWall": 1 },
    "pattern": [
      "  #######  ",
      " ##.....## ",
      "##..#.#..##",
      "#...#C#...#",
      "##..#.#..##",
      " ##.....## ",
      "  #######  "
    ],
    "legend": {
      "#": { "tile": "COBBLESTONE" },
      ".": { "tile": "AIR", "wall": 1 },
      "C": { "tile": "TREASURE_CHEST" }
    },
    "connectors": [
      { "x": 5, "y": 6, "dir": "down", "len": 10, "carve": true, "wall": 1 }
    ]
  },
  {
    "id": "ancient_tree",
    "tags": ["tree"],
    "weight": 2,
    "depth": [0.05, 0.35],
    "anchor": [0.5, 1.0],
    "placement": { "mode": "surface" },
    "pattern": [
      "   LLL   ",
      "  LLLLL  ",
      " LLLLLLL ",
      "  LLLLL  ",
      "   LLL   ",
      "    T    ",
      "    T    ",
      "    T    ",
      "    T    "
    ],
    "legend": {
      "L": { "tile": "LEAVES", "replace": "air" },
      "T": { "tile": "WOOD", "replace": "any" }
    }
  }
]

// ════════════════ Next Script Block ════════════════

        // ═══════════════════════════════════════════════════════════════════════════════
        class AmbientParticles {
            constructor(containerId) {
                this.container = document.getElementById(containerId);
                this.particles = [];
                this.mode = 'none';
                this._night = 0;
                this._lastOpacity = -1;
            }

            update(timeOfDay, weather) {
                if (!this.container) return;

                const reducedMotion = !!(window.GAME_SETTINGS && window.GAME_SETTINGS.reducedMotion);
                if (reducedMotion) {
                    if (this.mode !== 'none' || this.particles.length) this._clearAll();
                    this.mode = 'none';
                    return;
                }

                const nightFactor = Utils.nightFactor(timeOfDay);

                const wType = (weather && weather.type) ? weather.type : 'clear';
                const wInt = (weather && Number.isFinite(weather.intensity)) ? weather.intensity : 0;

                let mode = 'none';
                let target = 0;

                // 天气优先：雨/雪会替代夜晚萤火虫
                if ((wType === 'rain' || wType === 'thunder') && wInt > 0.06) {
                    mode = 'rain';
                    target = Math.round(35 + wInt * 95);   // 35 ~ 130
                } else if (wType === 'snow' && wInt > 0.06) {
                    mode = 'snow';
                    target = Math.round(20 + wInt * 70);   // 20 ~ 90
                } else if (nightFactor > 0.25) {
                    mode = 'firefly';
                    target = Math.round(10 + nightFactor * 18); // 10 ~ 28
                }

                // 低画质：适当减量（DOM 粒子更省）
                try {
                    const gs = window.GAME_SETTINGS || {};
                    const cap = (typeof gs.__dprCapEffective === 'number') ? gs.__dprCapEffective : gs.dprCap;
                    if (cap && cap <= 1.25) target = Math.floor(target * 0.75);
                } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                // 切换模式：重建粒子（避免同时存在多种粒子造成冗余开销）
                if (mode !== this.mode) {
                    this._clearAll();
                    this.mode = mode;
                }

                // 容器透明度：只在变化明显时写入，减少 layout/style 抖动
                let opacity = 0;
                if (mode === 'firefly') opacity = 0.25 + nightFactor * 0.75;
                else if (mode === 'rain') opacity = 0.35 + wInt * 0.65;
                else if (mode === 'snow') opacity = 0.25 + wInt * 0.75;
                opacity = Math.min(1, Math.max(0, opacity));
                if (this._lastOpacity < 0 || Math.abs(opacity - this._lastOpacity) > 0.03) {
                    this.container.style.opacity = opacity.toFixed(3);
                    this._lastOpacity = opacity;
                }

                // 数量调整（上限保护）
                target = Math.max(0, Math.min(target, mode === 'rain' ? 140 : 110));
                if (this.particles.length < target) this._spawn(target - this.particles.length, mode, wInt, nightFactor);
                else if (this.particles.length > target) {
                    for (let i = this.particles.length - 1; i >= target; i--) {
                        const p = this.particles.pop();
                        if (p && p.parentNode) p.parentNode.removeChild(p);
                    }
                }

                // 萤火虫：夜晚因子变化时，才更新每个粒子 opacity
                if (mode === 'firefly') {
                    if (Math.abs(nightFactor - this._night) > 0.03) {
                        this._night = nightFactor;
                        for (const p of this.particles) {
                            const o = (p._baseOpacity || 1) * nightFactor;
                            p.style.opacity = o.toFixed(3);
                        }
                    }
                }
            }

            _spawn(n, mode, intensity, nightFactor) {
                const frag = document.createDocumentFragment();

                for (let i = 0; i < n; i++) {
                    const p = document.createElement('div');

                    if (mode === 'firefly') {
                        p.className = 'firefly';
                        p.style.left = (Math.random() * 100).toFixed(2) + '%';
                        p.style.top = (30 + Math.random() * 40).toFixed(2) + '%';
                        p.style.animationDelay = (-Math.random() * 8).toFixed(2) + 's';
                        p.style.animationDuration = (6 + Math.random() * 4).toFixed(2) + 's';
                        const base = 0.2 + Math.random() * 0.8;
                        p._baseOpacity = base;
                        p.style.opacity = (base * nightFactor).toFixed(3);
                    }
                    else if (mode === 'rain') {
                        p.className = 'raindrop';
                        p.style.left = (Math.random() * 100).toFixed(2) + '%';
                        p.style.top = (-20 - Math.random() * 35).toFixed(2) + '%';
                        const len = 10 + Math.random() * 18;
                        p.style.height = len.toFixed(1) + 'px';
                        p.style.opacity = (0.25 + Math.random() * 0.55).toFixed(3);
                        const baseDur = 1.05 - 0.45 * intensity;
                        const dur = Math.max(0.45, baseDur + (Math.random() * 0.35));
                        p.style.animationDuration = dur.toFixed(2) + 's';
                        p.style.animationDelay = (-Math.random() * 1.5).toFixed(2) + 's';
                    }
                    else if (mode === 'snow') {
                        p.className = 'snowflake';
                        p.style.left = (Math.random() * 100).toFixed(2) + '%';
                        p.style.top = (-10 - Math.random() * 25).toFixed(2) + '%';
                        const size = 2 + Math.random() * 3.5;
                        p.style.width = size.toFixed(1) + 'px';
                        p.style.height = size.toFixed(1) + 'px';
                        p.style.opacity = (0.35 + Math.random() * 0.55).toFixed(3);
                        const drift = (Math.random() * 80 - 40).toFixed(0) + 'px';
                        p.style.setProperty('--drift', drift);
                        const baseDur = 6.5 - 2.2 * intensity;
                        const dur = Math.max(3.0, baseDur + (Math.random() * 3.0));
                        p.style.animationDuration = dur.toFixed(2) + 's';
                        p.style.animationDelay = (-Math.random() * 3.5).toFixed(2) + 's';
                    }
                    else {
                        continue;
                    }

                    frag.appendChild(p);
                    this.particles.push(p);
                }

                this.container.appendChild(frag);
            }

            _clearAll() {
                for (const p of this.particles) {
                    if (p && p.parentNode) p.parentNode.removeChild(p);
                }
                this.particles.length = 0;
                this._night = 0;
                this._lastOpacity = -1;
            }
        }

        // ═══════════════════════════════════════════════════════════════════════════════
        //                                      玩家

        // ───────────────────────── Exports ─────────────────────────
        window.TU = window.TU || {};
        Object.assign(window.TU, { AmbientParticles });


// ════════════════ Next Script Block ════════════════

        // ═══════════════════════════════════════════════════════════════════════════════
        class UIManager {
            constructor(player, textures, uiFlush) {
                this.uiFlush = uiFlush || null;
                this.player = player;
                this.textures = textures;

                // 缓存高频 DOM 引用（避免每帧 getElementById/querySelector）
                this.hotbarEl = document.getElementById('hotbar');
                this.miningBarEl = document.getElementById('mining-bar');
                this.itemHintEl = document.getElementById('item-hint');

                this.healthFillEl = document.getElementById('health-fill');
                this.manaFillEl = document.getElementById('mana-fill');
                this.healthValueEl = document.getElementById('health-value');
                this.manaValueEl = document.getElementById('mana-value');

                this.timeTextEl = document.getElementById('time-text');
                this.timeIconEl = document.getElementById('time-icon');

                this.miningFillEl = this.miningBarEl ? this.miningBarEl.querySelector('.fill') : null;

                // 新版挖掘 HUD：名称/百分比/图标（更稳 + 更好看）
                this.miningNameEl = document.getElementById('mining-name');
                this.miningPercentEl = document.getElementById('mining-percent');
                this.miningIconEl = document.getElementById('mining-icon');
                this.miningIconCtx = this.miningIconEl ? this.miningIconEl.getContext('2d', { willReadFrequently: true }) : null;
                if (this.miningIconCtx) this.miningIconCtx.imageSmoothingEnabled = false;

                // 挖掘 HUD 缓存（减少重复写 DOM）
                this._miningVisible = false;
                this._miningLastId = null;
                this._miningLastPct = -1;
                this._miningLastWidth = '';
                this._miningHideTimer = 0;
                this._miningDimW = 200;
                this._miningDimH = 56;
                this._miningDimMeasured = false;

                // 变更检测（不改变显示，只减少重复写 DOM）
                this._lastHp = -1;
                this._lastMaxHp = -1;
                this._lastMp = -1;
                this._lastMaxMp = -1;
                this._lastHpWidth = '';
                this._lastMpWidth = '';
                this._lastHpText = '';
                this._lastMpText = '';

                this._lastTimeStr = '';
                this._lastTimeIcon = '';
                this._hintTimer = 0;
                this._lastHintText = '';

                this.buildHotbar();

                // 移动端：快捷栏支持左右滑动切换（更容易单手操作）
                if (Utils && Utils.isMobile && Utils.isMobile()) {
                    this._bindHotbarSwipe();
                }

                // 首次：同步一次物品提示
                this._updateItemHint(false);
            }

            buildHotbar() {
                const HOTBAR_SIZE = 9; // 快捷栏固定9格

                // 首次构建：创建 DOM，并缓存引用；后续只做“增量更新”，避免频繁 innerHTML/创建 canvas
                if (!this._hotbarSlots) {
                    this._hotbarSlots = new Array(HOTBAR_SIZE);
                    this._hotbarCanvases = new Array(HOTBAR_SIZE);
                    this._hotbarCtx = new Array(HOTBAR_SIZE);
                    this._hotbarCountEls = new Array(HOTBAR_SIZE);
                    this._hotbarLastId = new Array(HOTBAR_SIZE).fill(null);

                    this.hotbarEl.innerHTML = '';

                    for (let i = 0; i < HOTBAR_SIZE; i++) {
                        const slot = document.createElement('div');
                        slot.className = 'slot';

                        if (!Utils.isMobile()) {
                            const key = document.createElement('span');
                            key.className = 'key';
                            key.textContent = String(i + 1);
                            slot.appendChild(key);
                        }

                        // pickaxe icon（复用，不用每次创建）
                        const pickaxeIcon = document.createElement('span');
                        pickaxeIcon.className = 'item-icon';
                        pickaxeIcon.textContent = '⛏️';
                        pickaxeIcon.style.display = 'none';
                        slot.appendChild(pickaxeIcon);
                        slot._pickaxeIcon = pickaxeIcon;

                        // 物品贴图 canvas（复用）
                        const c = document.createElement('canvas');
                        c.width = c.height = 32;
                        c.style.display = 'none';
                        const cx = c.getContext('2d', { willReadFrequently: true });
                        cx.imageSmoothingEnabled = false;
                        slot.appendChild(c);

                        // 数量标签（复用）
                        const count = document.createElement('span');
                        count.className = 'count';
                        count.style.display = 'none';
                        slot.appendChild(count);

                        // 事件绑定一次即可
                        slot.addEventListener('click', () => this.selectSlot(i));
                        slot.addEventListener('touchstart', (e) => {
                            e.preventDefault();
                            this.selectSlot(i);
                        }, { passive: false });

                        this.hotbarEl.appendChild(slot);

                        this._hotbarSlots[i] = slot;
                        this._hotbarCanvases[i] = c;
                        this._hotbarCtx[i] = cx;
                        this._hotbarCountEls[i] = count;
                    }
                }

                for (let i = 0; i < HOTBAR_SIZE; i++) {
                    const item = this.player.inventory[i]; // 可能为 undefined
                    const slot = this._hotbarSlots[i];
                    const canvas = this._hotbarCanvases[i];
                    const cx = this._hotbarCtx[i];
                    const countEl = this._hotbarCountEls[i];
                    const pickaxeIcon = slot._pickaxeIcon;

                    slot.classList.toggle('active', i === this.player.selectedSlot);

                    // 如果没有物品或数量为0，添加empty样式
                    const empty = (!item || (item.count === 0 && item.id !== 'pickaxe'));
                    slot.classList.toggle('empty', empty);

                    if (!item || item.count === 0) {
                        pickaxeIcon.style.display = 'none';
                        canvas.style.display = 'none';
                        countEl.style.display = 'none';
                        this._hotbarLastId[i] = null;
                        continue;
                    }

                    if (item.id === 'pickaxe') {
                        pickaxeIcon.style.display = '';
                        canvas.style.display = 'none';
                        countEl.style.display = 'none';
                        this._hotbarLastId[i] = 'pickaxe';
                        continue;
                    }

                    // 普通方块/物品
                    pickaxeIcon.style.display = 'none';
                    canvas.style.display = '';

                    // 仅在物品类型变化时重绘 icon（count 变化只更新文字）
                    if (this._hotbarLastId[i] !== item.id) {
                        cx.clearRect(0, 0, 32, 32);
                        const tex = this.textures.get(item.id);
                        if (tex) cx.drawImage(tex, 0, 0, 32, 32);
                        this._hotbarLastId[i] = item.id;
                    }

                    if (item.count >= 1) {
                        countEl.textContent = String(item.count);
                        countEl.style.display = '';
                    } else {
                        countEl.style.display = 'none';
                    }
                }

                // 同步选中物品提示（计数变化也会更新，但不强制显示）
                this._updateItemHint(false);

                // 通知背包/其它 UI 刷新（避免直接耦合 Game 实例）
                try {
                    document.dispatchEvent(new CustomEvent('tu:inventoryChanged'));
                } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
            }

            selectSlot(i) {
                this.player.selectedSlot = i;

                // 走缓存引用，避免每次 querySelectorAll
                if (this._hotbarSlots) {
                    for (let j = 0; j < this._hotbarSlots.length; j++) {
                        this._hotbarSlots[j].classList.toggle('active', i === j);
                    }
                } else {
                    this.hotbarEl.querySelectorAll('.slot').forEach((el, j) => el.classList.toggle('active', i === j));
                }
                this._updateItemHint(true);
            }

            _updateItemHint(forceShow) {
                if (!this.itemHintEl) return;

                const item = this.player.getItem();
                let text = '';
                if (!item) {
                    text = '空手';
                } else if (item.id === 'pickaxe') {
                    text = '⛏️ 镐子';
                } else {
                    const meta = (typeof BLOCK_DATA === 'object' && BLOCK_DATA[item.id]) ? BLOCK_DATA[item.id] : null;
                    const name = (meta && meta.name) ? meta.name : ('方块 #' + item.id);
                    const count = (typeof item.count === 'number') ? item.count : 0;
                    text = name + (count >= 1 ? (' ×' + count) : '');
                }

                // 仅当内容变化时写 DOM
                if (text !== this._lastHintText) {
                    this.itemHintEl.textContent = text;
                    this._lastHintText = text;
                }

                // 选中/切换物品时短暂显示一下，避免长期占位
                if (forceShow) {
                    this.itemHintEl.classList.add('show');
                    clearTimeout(this._hintTimer);
                    this._hintTimer = setTimeout(() => {
                        try { this.itemHintEl.classList.remove('show'); } catch { }
                    }, 1400);
                }
            }

            _bindHotbarSwipe() {
                if (!this.hotbarEl) return;

                let active = false;
                let startX = 0;
                let startY = 0;
                const threshold = 22; // px：越小越敏感

                const onStart = (e) => {
                    if (!e.touches || e.touches.length !== 1) return;
                    active = true;
                    const t = e.touches[0];
                    startX = t.clientX;
                    startY = t.clientY;
                };
                const onMove = (e) => {
                    if (!active || !e.touches || e.touches.length !== 1) return;
                    const t = e.touches[0];
                    const dx = t.clientX - startX;
                    const dy = t.clientY - startY;

                    // 明显纵向滑动：放行（避免与页面/面板滚动冲突）
                    if (Math.abs(dy) > Math.abs(dx) * 1.2) return;

                    if (Math.abs(dx) >= threshold) {
                        e.preventDefault();
                        const dir = dx < 0 ? 1 : -1; // 左滑=下一个，右滑=上一个
                        const size = 9;
                        const next = (this.player.selectedSlot + dir + size) % size;
                        this.selectSlot(next);

                        // 轻微震动反馈（可选）
                        try {
                            if (window.GAME_SETTINGS && window.GAME_SETTINGS.vibration && navigator.vibrate) navigator.vibrate(4);
                        } catch { }

                        startX = t.clientX;
                        startY = t.clientY;
                    }
                };
                const onEnd = () => { active = false; };

                this.hotbarEl.addEventListener('touchstart', onStart, { passive: true });
                this.hotbarEl.addEventListener('touchmove', onMove, { passive: false });
                this.hotbarEl.addEventListener('touchend', onEnd, { passive: true });
                this.hotbarEl.addEventListener('touchcancel', onEnd, { passive: true });
            }

            updateStats() {
                const p = this.player;
                const hp = p.health, maxHp = p.maxHealth;
                const mp = p.mana, maxMp = p.maxMana;

                const flush = this.uiFlush;
                const enqueue = (key, fn) => {
                    if (flush && typeof flush.enqueue === 'function') flush.enqueue(key, fn);
                    else fn();
                };

                if (hp !== this._lastHp || maxHp !== this._lastMaxHp) {
                    const w = (hp / maxHp * 100) + '%';
                    if (w !== this._lastHpWidth) {
                        const el = this.healthFillEl;
                        const v = w;
                        enqueue('hud:hp:fill', () => { if (el) el.style.width = v; });
                        this._lastHpWidth = w;
                    }
                    const t = `${hp}/${maxHp}`;
                    if (t !== this._lastHpText) {
                        const el = this.healthValueEl;
                        const v = t;
                        enqueue('hud:hp:text', () => { if (el) el.textContent = v; });
                        this._lastHpText = t;
                    }
                    this._lastHp = hp;
                    this._lastMaxHp = maxHp;
                }

                if (mp !== this._lastMp || maxMp !== this._lastMaxMp) {
                    const w = (mp / maxMp * 100) + '%';
                    if (w !== this._lastMpWidth) {
                        const el = this.manaFillEl;
                        const v = w;
                        enqueue('hud:mp:fill', () => { if (el) el.style.width = v; });
                        this._lastMpWidth = w;
                    }
                    const t = `${mp}/${maxMp}`;
                    if (t !== this._lastMpText) {
                        const el = this.manaValueEl;
                        const v = t;
                        enqueue('hud:mp:text', () => { if (el) el.textContent = v; });
                        this._lastMpText = t;
                    }
                    this._lastMp = mp;
                    this._lastMaxMp = maxMp;
                }
            }

            updateTime(timeOfDay) {
                const hours = Math.floor(timeOfDay * 24);
                const minutes = Math.floor((timeOfDay * 24 - hours) * 60);
                const timeStr = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;

                const flush = this.uiFlush;
                const enqueue = (key, fn) => {
                    if (flush && typeof flush.enqueue === 'function') flush.enqueue(key, fn);
                    else fn();
                };

                if (timeStr !== this._lastTimeStr) {
                    const el = this.timeTextEl;
                    const v = timeStr;
                    enqueue('hud:time:text', () => { if (el) el.textContent = v; });
                    this._lastTimeStr = timeStr;
                }

                const icon = timeOfDay > 0.25 && timeOfDay < 0.75 ? '☀️' : '🌙';
                if (icon !== this._lastTimeIcon) {
                    const el = this.timeIconEl;
                    const v = icon;
                    enqueue('hud:time:icon', () => { if (el) el.textContent = v; });
                    this._lastTimeIcon = icon;
                }
            }

            showMining(x, y, progress, blockId) {
                if (!this.miningBarEl || !this.miningFillEl) return;

                // Clamp progress
                let p = Number(progress);
                if (!Number.isFinite(p)) p = 0;
                if (p < 0) p = 0;
                if (p > 1) p = 1;

                // Show (fade-in)
                if (!this._miningVisible) {
                    this._miningVisible = true;
                    clearTimeout(this._miningHideTimer);
                    this.miningBarEl.style.display = 'block';
                    try { void this.miningBarEl.offsetWidth; } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                    this.miningBarEl.classList.add('show');

                    // Measure once for smarter clamping
                    if (!this._miningDimMeasured) {
                        try {
                            const r = this.miningBarEl.getBoundingClientRect();
                            if (r && r.width) {
                                this._miningDimW = r.width;
                                this._miningDimH = r.height;
                                this._miningDimMeasured = true;
                            }
                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                    }
                }

                // Update label/icon only when target changes
                if (typeof blockId === 'number' && blockId !== this._miningLastId) {
                    this._miningLastId = blockId;

                    // Name
                    let name = '';
                    try {
                        const meta = (typeof BLOCK_DATA === 'object' && BLOCK_DATA && BLOCK_DATA[blockId]) ? BLOCK_DATA[blockId] : null;
                        name = (meta && meta.name) ? meta.name : ('方块 #' + blockId);
                    } catch (_) {
                        name = '方块 #' + blockId;
                    }
                    if (this.miningNameEl) this.miningNameEl.textContent = name;

                    // Accent color based on block
                    try {
                        const col = (typeof BLOCK_COLOR === 'object' && BLOCK_COLOR && BLOCK_COLOR[blockId]) ? BLOCK_COLOR[blockId] : '#ffeaa7';
                        this.miningBarEl.style.setProperty('--mb-accent', col);
                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                    // Icon
                    if (this.miningIconCtx && this.miningIconEl) {
                        try {
                            const w = this.miningIconEl.width || 18;
                            const h = this.miningIconEl.height || 18;
                            this.miningIconCtx.clearRect(0, 0, w, h);

                            const tex = (this.textures && this.textures.get) ? this.textures.get(blockId) : null;
                            if (tex) {
                                this.miningIconCtx.drawImage(tex, 0, 0, w, h);
                            } else {
                                const col = (typeof BLOCK_COLOR === 'object' && BLOCK_COLOR && BLOCK_COLOR[blockId]) ? BLOCK_COLOR[blockId] : '#ffeaa7';
                                this.miningIconCtx.fillStyle = col;
                                this.miningIconCtx.fillRect(0, 0, w, h);
                            }
                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                    }
                }

                // Percent text
                const pct = Math.round(p * 100);
                if (this.miningPercentEl && pct !== this._miningLastPct) {
                    this.miningPercentEl.textContent = pct + '%';
                    this._miningLastPct = pct;
                }

                // Fill width (cache to reduce writes)
                const wStr = (p * 100).toFixed(1) + '%';
                if (wStr !== this._miningLastWidth) {
                    this.miningFillEl.style.width = wStr;
                    this._miningLastWidth = wStr;
                }

                // Position (anchor at bottom-center)
                const vw = window.innerWidth || 0;
                const vh = window.innerHeight || 0;
                const mw = this._miningDimW || 200;
                const mh = this._miningDimH || 56;
                const margin = 10;

                let sx = Number(x);
                let sy = Number(y);
                if (!Number.isFinite(sx)) sx = vw * 0.5;
                if (!Number.isFinite(sy)) sy = vh * 0.5;

                // Slight gap above target tile/cursor
                sy = sy - 8;

                const cx = Math.max(margin + mw * 0.5, Math.min(vw - margin - mw * 0.5, sx));
                const cy = Math.max(margin + mh, Math.min(vh - margin, sy));

                this.miningBarEl.style.left = cx + 'px';
                this.miningBarEl.style.top = cy + 'px';
            }

            hideMining() {
                if (!this.miningBarEl) return;

                if (!this._miningVisible) {
                    this.miningBarEl.style.display = 'none';
                    return;
                }

                this._miningVisible = false;
                this.miningBarEl.classList.remove('show');

                clearTimeout(this._miningHideTimer);
                this._miningHideTimer = setTimeout(() => {
                    if (!this._miningVisible) {
                        try { this.miningBarEl.style.display = 'none'; } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                    }
                }, 160);
            }

        }

        // ═══════════════════════════════════════════════════════════════════════════════
        //                                   小地图 (美化版)

        // ───────────────────────── Exports ─────────────────────────
        window.TU = window.TU || {};
        Object.assign(window.TU, { UIManager });


// ════════════════ Next Script Block ════════════════

        (() => {
            const minimapEl = document.getElementById('minimap');
            if (!minimapEl) return;

            const root = document.documentElement;
            const isMobileNow = () => root.classList.contains('is-mobile');

            window.TU = window.TU || {};

            const computeScale = (state) => {
                // offsetWidth/Height 不受 transform 影响，正好作为“基准尺寸”
                const baseW = minimapEl.offsetWidth || 160;
                const baseH = minimapEl.offsetHeight || 100;

                let targetW = baseW, targetH = baseH;

                if (state === 'collapsed') {
                    targetW = 44; targetH = 44;
                } else if (state === 'expanded') {
                    targetW = Math.min(360, Math.round(window.innerWidth * 0.70));
                    targetH = Math.min(240, Math.round(window.innerHeight * 0.45));
                }

                const sx = Math.max(0.1, targetW / baseW);
                const sy = Math.max(0.1, targetH / baseH);

                minimapEl.style.setProperty('--mm-sx', sx.toFixed(4));
                minimapEl.style.setProperty('--mm-sy', sy.toFixed(4));
            };

            const setState = (state) => {
                minimapEl.dataset.state = state;
                minimapEl.classList.toggle('minimap-collapsed', state === 'collapsed');
                minimapEl.classList.toggle('minimap-expanded', state === 'expanded');

                // 折叠时跳过小地图渲染，省电（尤其移动端）
                window.TU.MINIMAP_VISIBLE = (state !== 'collapsed');

                computeScale(state);
            };

            // 初始化：移动端默认折叠（关闭），桌面端默认正常显示
            setState(isMobileNow() ? 'collapsed' : 'normal');

            const toggle = () => {
                const state = minimapEl.dataset.state || 'normal';
                if (state === 'collapsed') {
                    setState('expanded');
                } else if (state === 'expanded') {
                    setState(isMobileNow() ? 'collapsed' : 'normal');
                } else {
                    setState('expanded');
                }
            };

            // 对外暴露：键盘快捷键 / 其他系统可直接调用
            window.TU.toggleMinimap = toggle;
            window.TU.setMinimapState = setState;

            // resize/orientation 变化时重算缩放（保持展开尺寸一致）
            let raf = 0;
            const sync = () => {
                raf = 0;
                computeScale(minimapEl.dataset.state || 'normal');
            };
            const schedule = () => { if (!raf) raf = requestAnimationFrame(sync); };
            window.addEventListener('resize', schedule, { passive: true });
            window.addEventListener('orientationchange', schedule, { passive: true });

            minimapEl.setAttribute('role', 'button');
            minimapEl.tabIndex = 0;
            minimapEl.setAttribute('aria-label', '小地图（点击展开/收起）');
            minimapEl.setAttribute('aria-keyshortcuts', 'M');

            minimapEl.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                toggle();
            });

            minimapEl.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggle();
                }
            });
        })();

// ════════════════ Next Script Block ════════════════

                                (() => {
                                    'use strict';
                                    const TU = window.TU || {};

                                    // ───────────────────────── Game: simple dynamic weather (rain/snow) + tone
                                    const Game = TU.Game;
                                    if (Game && Game.prototype && !Game.prototype._updateWeather) {
                                        function mulberry32(a) {
                                            return function () {
                                                a |= 0;
                                                a = (a + 0x6D2B79F5) | 0;
                                                let t = Math.imul(a ^ (a >>> 15), 1 | a);
                                                t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
                                                return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
                                            };
                                        }

                                        Game.prototype._updateWeather = function (dtMs) {
                                            const settings = this.settings || {};
                                            const reducedMotion = !!settings.reducedMotion;

                                            // 统一 dt（ms），做上限保护
                                            const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() :
                                                Date.now();
                                            const dt = Math.min(1000, Math.max(0, dtMs || 0));

                                            // 初始化 weather 对象（支持：clear / rain / snow / thunder / bloodmoon）
                                            if (!this.weather) {
                                                this.weather = {
                                                    type: 'clear',
                                                    intensity: 0,
                                                    targetIntensity: 0,
                                                    nextType: 'clear',
                                                    nextIntensity: 0,
                                                    lightning: 0
                                                };
                                            }
                                            const w = this.weather;

                                            if (!Number.isFinite(w.intensity)) w.intensity = 0;
                                            if (!Number.isFinite(w.targetIntensity)) w.targetIntensity = 0;
                                            if (!Number.isFinite(w.nextIntensity)) w.nextIntensity = 0;
                                            if (!Number.isFinite(w.lightning)) w.lightning = 0;
                                            if (!w.type) w.type = 'clear';
                                            if (!w.nextType) w.nextType = w.type;

                                            // 若关闭环境粒子或减少动画：直接清空天气（并同步关闭音效/后期参数）
                                            if (reducedMotion || !settings.ambient) {
                                                w.type = 'clear';
                                                w.intensity = 0;
                                                w.targetIntensity = 0;
                                                w.nextType = 'clear';
                                                w.nextIntensity = 0;
                                                w.lightning = 0;

                                                if (document && document.body) {
                                                    document.body.classList.remove('weather-on', 'weather-rain', 'weather-snow',
                                                        'weather-thunder', 'weather-bloodmoon');
                                                }
                                                if (document && document.documentElement && document.documentElement.style) {
                                                    const st = document.documentElement.style;
                                                    st.setProperty('--weather-hue', '0deg');
                                                    st.setProperty('--weather-sat', '1');
                                                    st.setProperty('--weather-bright', '1');
                                                    st.setProperty('--weather-contrast', '1');
                                                }

                                                // 全局天气后期参数：回到默认
                                                const fx0 = window.TU_WEATHER_FX || (window.TU_WEATHER_FX = {});
                                                fx0.type = 'clear';
                                                fx0.intensity = 0;
                                                fx0.gloom = 0;
                                                fx0.lightning = 0;
                                                fx0.shadowColor = 'rgb(10,5,20)';
                                                fx0.postMode = 'source-over';
                                                fx0.postR = 0; fx0.postG = 0; fx0.postB = 0; fx0.postA = 0;

                                                // 音频（合成雨声）停用
                                                if (this.audio && typeof this.audio.updateWeatherAmbience === 'function') {
                                                    this.audio.updateWeatherAmbience(dt, w);
                                                }
                                                return;
                                            }

                                            // RNG（与 seed 绑定，保持可复现）
                                            if (!this._weatherRng) {
                                                const seed = (Number.isFinite(this.seed) ? this.seed : ((Math.random() * 1e9) | 0)) >>> 0;
                                                this._weatherRng = mulberry32(seed ^ 0x9E3779B9);
                                            }
                                            const rng = this._weatherRng;

                                            if (!this._weatherNextAt) this._weatherNextAt = now + 8000 + rng() * 12000;

                                            const t = this.timeOfDay || 0;
                                            const night = (typeof Utils !== 'undefined' && Utils.nightFactor) ? Utils.nightFactor(t) :
                                                0;

                                            // 血月：只在夜晚触发，触发后尽量持续到天亮
                                            if (w.type === 'bloodmoon') {
                                                w.nextType = 'bloodmoon';
                                                w.nextIntensity = 1;
                                                w.targetIntensity = 1;

                                                // 天亮后开始淡出到 clear
                                                if (night < 0.18) {
                                                    w.nextType = 'clear'; w.nextIntensity = 0; w.targetIntensity = 0; //
                                // 允许后续重新滚天气
 if (!this._weatherNextAt || this._weatherNextAt - now > 15000) {
                                                        this._weatherNextAt = now + 8000 + rng() * 12000;
                                                    }
                                                } else {
                                                    // 血月期间，不频繁重新决策
                                                    if (this._weatherNextAt < now) this._weatherNextAt = now + 60000;
                                                }
                                            } // 决策新的天气目标（非血月时）
 if
                                            (w.type !== 'bloodmoon' && now >= this._weatherNextAt) {
                                                // dawn/dusk 略提高下雨概率；夜晚略提高下雪概率；深夜少量概率触发血月
                                                const dawn = Math.max(0, 1 - Math.abs(t - 0.28) / 0.14);
                                                const dusk = Math.max(0, 1 - Math.abs(t - 0.72) / 0.14);

                                                let pRain = 0.10 + (dawn + dusk) * 0.10;
                                                let pSnow = 0.05 + night * 0.05;

                                                // 血月概率：只在较深夜晚才可能出现
                                                let pBlood = 0;
                                                if (night > 0.55) pBlood = Math.min(0.03, 0.022 * night);

                                                pRain = Math.min(0.28, Math.max(0, pRain));
                                                pSnow = Math.min(0.16, Math.max(0, pSnow));

                                                // 选择类型（血月优先级最高）
                                                const r = rng();
                                                let nextType = 'clear';
                                                if (pBlood > 0 && r < pBlood) { nextType = 'bloodmoon'; } else {
                                                    const rr = r - pBlood;
                                                    if (rr < pSnow) nextType = 'snow'; else if (rr < pSnow + pRain) { // 雷雨：rain
                                                        // 的一个更“压抑”的分支
 const pThunder = 0.38 + night * 0.22; nextType = (rng() < pThunder)
                                                            ? 'thunder' : 'rain';
                                                    }
                                                } const nextIntensity = (nextType === 'clear') ? 0 :
                                                    (nextType === 'bloodmoon') ? 1 : (0.25 + rng() * 0.75); w.nextType = nextType;
                                                w.nextIntensity = nextIntensity; // 换天气：先淡出，再切换类型，再淡入 if (w.type !==nextType)
                                                if (w.type !== nextType) w.targetIntensity = 0; else w.targetIntensity = nextIntensity; // 下一次变更：18~45 秒
                                                this._weatherNextAt = now + 18000 + rng() * 27000;
                                            }
                                            // 当强度足够低时允许切换类型
                                            if (w.type
                                        !== w.nextType && w.intensity < 0.04 && w.targetIntensity === 0) {
                                                w.type = w.nextType; w.targetIntensity = w.nextIntensity;
                                            }
                                            // 平滑插值强度（指数趋近，防止 dt 抖动导致跳变）
                                            const tau = 650; // ms
                                            const k = 1 - Math.exp(-dt / tau);
                                            w.intensity += (w.targetIntensity - w.intensity) * k;
                                            if (Math.abs(w.intensity) < 0.001) w.intensity = 0;
                                            // 雷雨闪电：使用极短的闪光衰减（配合后期 / 光照 LUT）
                                            if (w.type === 'thunder' && w.intensity > 0.12) {
                                                if (!w._lightningNextAt) w._lightningNextAt = now + 1200 + rng() * 2800;
                                                if (now >= w._lightningNextAt) {
                                                    w.lightning = 1;
                                                    w._lightningNextAt = now + 1800 + rng() * 6500;
                                                }
                                            }
                                            if (w.lightning > 0) {
                                                w.lightning -= dt / 220;
                                                if (w.lightning < 0) w.lightning = 0;
                                            } // 应用 UI / CSS 色调（仅 rain/snow 使用轻量 CSS
                                            // filter；血月 / 雷雨交给 Renderer 的 LUT + postFX）
 const key = w.type + ':' +
                                                Math.round(w.intensity * 100) + ':' + Math.round(w.lightning * 100); if (key
                                                    !== this._weatherAppliedKey) {
                                                        this._weatherAppliedKey = key; const
                                                            cssOn = w.intensity > 0.06 && (w.type === 'rain' || w.type === 'snow');

                                                if (document && document.body) {
                                                    document.body.classList.toggle('weather-on', cssOn);
                                                    document.body.classList.toggle('weather-rain', cssOn && w.type === 'rain');
                                                    document.body.classList.toggle('weather-snow', cssOn && w.type === 'snow');

                                                    // 新增类型：用于 DOM 粒子/状态展示（不驱动 CSS filter）
                                                    document.body.classList.toggle('weather-thunder', w.type === 'thunder' &&
                                                        w.intensity > 0.06);
                                                    document.body.classList.toggle('weather-bloodmoon', w.type === 'bloodmoon'
                                                        && w.intensity > 0.06);
                                                }

                                                if (document && document.documentElement && document.documentElement.style) {
                                                    const st = document.documentElement.style;

                                                    if (!cssOn) {
                                                        st.setProperty('--weather-hue', '0deg');
                                                        st.setProperty('--weather-sat', '1');
                                                        st.setProperty('--weather-bright', '1');
                                                        st.setProperty('--weather-contrast', '1');
                                                    } else if (w.type === 'rain') {
                                                        st.setProperty('--weather-hue', (-6 * w.intensity).toFixed(1) + 'deg');
                                                        st.setProperty('--weather-sat', (1 - 0.10 * w.intensity).toFixed(3));
                                                        st.setProperty('--weather-bright', (1 - 0.10 * w.intensity).toFixed(3));
                                                        st.setProperty('--weather-contrast', (1 + 0.10 * w.intensity).toFixed(3));
                                                    } else if (w.type === 'snow') {
                                                        st.setProperty('--weather-hue', (4 * w.intensity).toFixed(1) + 'deg');
                                                        st.setProperty('--weather-sat', (1 - 0.06 * w.intensity).toFixed(3));
                                                        st.setProperty('--weather-bright', (1 + 0.08 * w.intensity).toFixed(3));
                                                        st.setProperty('--weather-contrast', (1 + 0.06 * w.intensity).toFixed(3));
                                                    }
                                                }
                                            }

                                            // ───────────────────────── Renderer 联动参数：BLOCK_LIGHT_LUT + postProcess
                                            // 色偏（供渲染阶段读取）
                                            const fx = window.TU_WEATHER_FX || (window.TU_WEATHER_FX = {});
                                            fx.type = w.type;
                                            fx.intensity = w.intensity;
                                            fx.lightning = w.lightning;

                                            // gloom：驱动光照 LUT（越大越压抑）
                                            let gloom = 0;
                                            if (w.type === 'thunder') {
                                                gloom = 0.18 + w.intensity * 0.45;
                                            } else if (w.type === 'bloodmoon') {
                                                gloom = w.intensity * (0.25 + 0.38 * night);
                                            }
                                            // clamp 0..0.75
                                            if (gloom < 0) gloom = 0; if (gloom > 0.75) gloom = 0.75;
                                            fx.gloom = gloom;

                                            // 阴影底色（暗角遮罩用）
                                            fx.shadowColor = (w.type === 'bloodmoon') ? 'rgb(30,0,6)'
                                                : (w.type === 'thunder') ? 'rgb(6,10,22)'
                                                    : 'rgb(10,5,20)';

                                            // postFX 色偏参数（在 applyPostFX 末尾叠加）
                                            if (w.type === 'thunder') {
                                                fx.postMode = 'multiply';
                                                fx.postR = 70; fx.postG = 90; fx.postB = 125;
                                                fx.postA = Math.min(0.26, 0.08 + 0.16 * w.intensity);
                                            } else if (w.type === 'bloodmoon') {
                                                fx.postMode = 'source-over';
                                                fx.postR = 160; fx.postG = 24; fx.postB = 34;
                                                fx.postA = Math.min(0.30, 0.06 + 0.22 * w.intensity);
                                            } else {
                                                fx.postMode = 'source-over';
                                                fx.postR = 0; fx.postG = 0; fx.postB = 0; fx.postA = 0;
                                            }

                                            // 音频：合成雨声（与 rain/thunder 粒子强度同步）
                                            if (this.audio && typeof this.audio.updateWeatherAmbience ===
                                                'function') {
                                                this.audio.updateWeatherAmbience(dt, w);
                                            }
                                        };
                                    }

                                    // ───────────────────────── Inventory: PointerEvents drag & drop swap
                                    (mobile - friendly)
                                    const InventoryUI = TU.InventoryUI || window.InventoryUI;
                                    if (InventoryUI && InventoryUI.prototype &&
                                        !InventoryUI.prototype.__dragDropPatched) {
                                        const proto = InventoryUI.prototype;
                                        proto.__dragDropPatched = true;

                                        proto._slotIndexFromPoint = function (clientX, clientY) {
                                            const el = document.elementFromPoint(clientX, clientY);
                                            if (!el) return -1;
                                            const slot = el.closest ? el.closest('.inv-slot') : null;
                                            if (!slot) return -1;
                                            const idx = parseInt(slot.dataset.idx, 10);
                                            return Number.isFinite(idx) ? idx : -1;
                                        };

                                        proto._dragSetSource = function (idx) {
                                            if (this._dragSourceIdx === idx) return;
                                            if (Number.isFinite(this._dragSourceIdx) && this._slotEls &&
                                                this._slotEls[this._dragSourceIdx]) {
                                                this._slotEls[this._dragSourceIdx].classList.remove('drag-source');
                                            }
                                            this._dragSourceIdx = idx;
                                            if (Number.isFinite(idx) && this._slotEls && this._slotEls[idx]) {
                                                this._slotEls[idx].classList.add('drag-source');
                                            }
                                        };

                                        proto._dragSetTarget = function (idx) {
                                            if (this._dragTargetIdx === idx) return;
                                            if (Number.isFinite(this._dragTargetIdx) && this._slotEls &&
                                                this._slotEls[this._dragTargetIdx]) {
                                                this._slotEls[this._dragTargetIdx].classList.remove('drag-target');
                                            }
                                            this._dragTargetIdx = idx;
                                            if (Number.isFinite(idx) && idx >= 0 && this._slotEls &&
                                                this._slotEls[idx]) {
                                                this._slotEls[idx].classList.add('drag-target');
                                            }
                                        };

                                        proto._dragClear = function () {
                                            this._dragPointerId = null;
                                            this._dragMoved = false;
                                            this._dragStartX = 0;
                                            this._dragStartY = 0;
                                            this._dragStartIdx = -1;

                                            this._dragSetTarget(-1);
                                            this._dragSetSource(-1);
                                        };

                                        // Close 时清理状态
                                        if (typeof proto.close === 'function') {
                                            const _oldClose = proto.close;
                                            proto.close = function () {
                                                this._dragClear && this._dragClear();
                                                return _oldClose.call(this);
                                            };
                                        }

                                        // 绑定额外的 pointermove/up 来完成拖拽交换
                                        if (typeof proto._bind === 'function') {
                                            const _oldBind = proto._bind;
                                            proto._bind = function () {
                                                _oldBind.call(this);
                                                if (this.__dragListenersAdded) return;
                                                this.__dragListenersAdded = true;

                                                const onMove = (e) => {
                                                    if (this._dragPointerId !== e.pointerId) return;
                                                    const dx = e.clientX - this._dragStartX;
                                                    const dy = e.clientY - this._dragStartY;
                                                    if (!this._dragMoved && (dx * dx + dy * dy) > 64) this._dragMoved =
                                                        true;

                                                    const idx = this._slotIndexFromPoint(e.clientX, e.clientY);
                                                    this._dragSetTarget(idx);

                                                    if (this._dragMoved) e.preventDefault();
                                                };

                                                const onUp = (e) => {
                                                    if (this._dragPointerId !== e.pointerId) return;

                                                    const moved = !!this._dragMoved;
                                                    const targetIdx = Number.isFinite(this._dragTargetIdx) ?
                                                        this._dragTargetIdx : -1;
                                                    const startIdx = Number.isFinite(this._dragStartIdx) ?
                                                        this._dragStartIdx : -1;

                                                    this._dragClear();

                                                    // 只有“真正拖动”才触发自动落下；点击不动则沿用原逻辑（继续拿在手上）
                                                    if (moved && this._cursorItem && targetIdx >= 0 && targetIdx !==
                                                        startIdx) {
                                                        this._leftClick(targetIdx);
                                                        this._changed();
                                                    }
                                                };

                                                // 这些监听不会替换原逻辑，只补全拖拽体验
                                                this.overlay.addEventListener('pointermove', onMove, {
                                                    passive: false
                                                });
                                                this.overlay.addEventListener('pointerup', onUp, { passive: true });
                                                this.overlay.addEventListener('pointercancel', onUp, { passive: true });

                                                // 兜底：防止 pointerup 在极端情况下丢失
                                                window.addEventListener('pointerup', onUp, { passive: true });
                                                window.addEventListener('pointercancel', onUp, { passive: true });
                                            };
                                        }

                                        // Slot pointerdown：开始拖拽状态
                                        if (typeof proto._onSlotPointerDown === 'function') {
                                            const _oldDown = proto._onSlotPointerDown;
                                            proto._onSlotPointerDown = function (e) {
                                                const idx = parseInt(e.currentTarget.dataset.idx, 10);
                                                const isLeft = (e.button === 0);

                                                _oldDown.call(this, e);

                                                if (!isLeft) return;
                                                if (!this._cursorItem) return;

                                                this._dragPointerId = e.pointerId;
                                                this._dragStartX = e.clientX;
                                                this._dragStartY = e.clientY;
                                                this._dragStartIdx = idx;
                                                this._dragMoved = false;

                                                this._dragSetSource(idx);
                                                this._dragSetTarget(idx);

                                                // 尝试捕获 pointer，确保移动/抬起事件稳定
                                                try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) { /*
                                                silently ignore */ }
                                            };
                                        }
                                    }
                                }
)();

// ════════════════ Next Script Block ════════════════

                                (() => {
                                    const TU = window.TU || {};
                                    (function () {
                                        const __p = ({
                                            id: 'batching_idb_pickup_safe_v2',
                                            order: 40,
                                            description: "拾取/存档批处理与安全优化（v2）",
                                            apply: () => {
                                                (function () {
                                                    'use strict';

                                                    var TU = window.TU || {};
                                                    var Renderer = TU.Renderer;
                                                    var SaveSystem = TU.SaveSystem;
                                                    var DroppedItem = TU.DroppedItem;
                                                    var DroppedItemManager = TU.DroppedItemManager;

                                                    var CONFIG = TU.CONFIG || window.CONFIG;
                                                    var Utils = TU.Utils || window.Utils;
                                                    var BLOCK = TU.BLOCK || window.BLOCK;

                                                    // 兼容：BLOCK_LIGHT / BLOCK_COLOR 多为 script 顶层 const（不挂在 window），用 typeof 取更稳
                                                    var BL = null;
                                                    try { BL = (typeof BLOCK_LIGHT !== 'undefined') ? BLOCK_LIGHT : (window.BLOCK_LIGHT || TU.BLOCK_LIGHT); } catch (e) { BL = window.BLOCK_LIGHT || TU.BLOCK_LIGHT; }
                                                    var BC = null;
                                                    try { BC = (typeof BLOCK_COLOR !== 'undefined') ? BLOCK_COLOR : (window.BLOCK_COLOR || TU.BLOCK_COLOR); } catch (e2) { BC = window.BLOCK_COLOR || TU.BLOCK_COLOR; }

                                                    // Toast 兼容（同样可能是顶层 const）
                                                    var ToastRef = null;
                                                    try { ToastRef = (typeof Toast !== 'undefined') ? Toast : (TU.Toast || window.Toast); } catch (e3) { ToastRef = TU.Toast || window.Toast; }

                                                    // ───────────────────────── Patch Flags ─────────────────────────
                                                    var FLAGS = window.__TU_PATCH_FLAGS__ = window.__TU_PATCH_FLAGS__ || {};
                                                    try {
                                                        if (FLAGS.disableChunkBatching == null) FLAGS.disableChunkBatching = (localStorage.getItem('TU_DISABLE_CHUNK_BATCHING') === '1');
                                                        if (FLAGS.disableIDBSave == null) FLAGS.disableIDBSave = (localStorage.getItem('TU_DISABLE_IDB_SAVE') === '1');
                                                        if (FLAGS.disablePickupAnim == null) FLAGS.disablePickupAnim = (localStorage.getItem('TU_DISABLE_PICKUP_ANIM') === '1');
                                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                    // ───────────────────────── IndexedDB Save (robust, async, fallback) ─────────────────────────
                                                    var idb = (function () {
                                                        var DB_NAME = 'tu_terraria_ultra_save_db_v1';
                                                        var STORE = 'kv';
                                                        var dbPromise = null;

                                                        function open() {
                                                            if (FLAGS.disableIDBSave) return Promise.resolve(null);
                                                            if (!('indexedDB' in window)) return Promise.resolve(null);
                                                            if (dbPromise) return dbPromise;

                                                            dbPromise = new Promise(function (resolve) {
                                                                try {
                                                                    var req = indexedDB.open(DB_NAME, 1);
                                                                    req.onupgradeneeded = function () {
                                                                        try {
                                                                            var db = req.result;
                                                                            if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
                                                                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                                    };
                                                                    req.onsuccess = function () { resolve(req.result); };
                                                                    req.onerror = function () { resolve(null); };
                                                                } catch (e) {
                                                                    resolve(null);
                                                                }
                                                            });

                                                            return dbPromise;
                                                        }

                                                        function _tx(db, mode) {
                                                            try { return db.transaction(STORE, mode).objectStore(STORE); } catch (_) { return null; }
                                                        }

                                                        function get(key) {
                                                            return open().then(function (db) {
                                                                if (!db) return null;
                                                                return new Promise(function (resolve) {
                                                                    try {
                                                                        var store = _tx(db, 'readonly');
                                                                        if (!store) return resolve(null);
                                                                        var req = store.get(key);
                                                                        req.onsuccess = function () { resolve(req.result || null); };
                                                                        req.onerror = function () { resolve(null); };
                                                                    } catch (e) {
                                                                        resolve(null);
                                                                    }
                                                                });
                                                            });
                                                        }

                                                        function set(key, value) {
                                                            return open().then(function (db) {
                                                                if (!db) return false;
                                                                return new Promise(function (resolve) {
                                                                    try {
                                                                        var store = _tx(db, 'readwrite');
                                                                        if (!store) return resolve(false);
                                                                        var req = store.put(value, key);
                                                                        req.onsuccess = function () { resolve(true); };
                                                                        req.onerror = function () { resolve(false); };
                                                                    } catch (e) {
                                                                        resolve(false);
                                                                    }
                                                                });
                                                            });
                                                        }

                                                        function del(key) {
                                                            return open().then(function (db) {
                                                                if (!db) return false;
                                                                return new Promise(function (resolve) {
                                                                    try {
                                                                        var store = _tx(db, 'readwrite');
                                                                        if (!store) return resolve(false);
                                                                        var req = store.delete(key);
                                                                        req.onsuccess = function () { resolve(true); };
                                                                        req.onerror = function () { resolve(false); };
                                                                    } catch (e) {
                                                                        resolve(false);
                                                                    }
                                                                });
                                                            });
                                                        }

                                                        return { open: open, get: get, set: set, del: del };
                                                    })();

                                                    function decodeSaveDataLikeLocalStorage(data) {
                                                        try {
                                                            if (!data) return null;
                                                            var obj = data;
                                                            if (typeof obj === 'string') {
                                                                obj = JSON.parse(obj);
                                                            }
                                                            if (!obj || obj.v !== 1) return null;

                                                            // 解码 diffs（支持旧版数组 & 新版 RLE）
                                                            var diff = new Map();
                                                            var diffs = obj.diffs;

                                                            // 旧版：["x_y_id", ...]
                                                            if (Array.isArray(diffs)) {
                                                                for (var i = 0; i < diffs.length; i++) {
                                                                    var s = diffs[i];
                                                                    if (typeof s !== 'string') continue;
                                                                    var parts = s.split('_');
                                                                    if (parts.length !== 3) continue;
                                                                    var x = parseInt(parts[0], 36);
                                                                    var y = parseInt(parts[1], 36);
                                                                    var id = parseInt(parts[2], 36);
                                                                    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(id)) continue;
                                                                    diff.set(x + ',' + y, id);
                                                                }
                                                            }
                                                            // 新版：{ fmt:'rle1', w, data:[ 'r<start>_<len>_<id>', ... ] }
                                                            else if (diffs && typeof diffs === 'object' && diffs.fmt === 'rle1' && Array.isArray(diffs.data)) {
                                                                var w = Number.isFinite(diffs.w) ? (diffs.w | 0) : (Number.isFinite(obj.w) ? (obj.w | 0) : (CONFIG && CONFIG.WORLD_WIDTH ? CONFIG.WORLD_WIDTH : 2400));
                                                                for (var j = 0; j < diffs.data.length; j++) {
                                                                    var token = diffs.data[j];
                                                                    if (typeof token !== 'string') continue;
                                                                    var t = token.charAt(0) === 'r' ? token.slice(1) : token;
                                                                    var ps = t.split('_');
                                                                    if (ps.length !== 3) continue;
                                                                    var start = parseInt(ps[0], 36);
                                                                    var len = parseInt(ps[1], 36);
                                                                    var bid = parseInt(ps[2], 36);
                                                                    if (!Number.isFinite(start) || !Number.isFinite(len) || !Number.isFinite(bid)) continue;
                                                                    if (len <= 0) continue;

                                                                    var maxLen = len;
                                                                    // 粗略防护：避免极端 token 导致卡死
                                                                    if (maxLen > 500000) maxLen = 500000;

                                                                    for (var k = 0; k < maxLen; k++) {
                                                                        var idx = start + k;
                                                                        var xx = idx % w;
                                                                        var yy = (idx / w) | 0;
                                                                        diff.set(xx + ',' + yy, bid);
                                                                    }
                                                                }
                                                            }

                                                            obj._diffMap = diff;
                                                            return obj;
                                                        } catch (e) {
                                                            return null;
                                                        }
                                                    }

                                                    if (SaveSystem && !SaveSystem.__idbPatchV2Installed) {
                                                        SaveSystem.__idbPatchV2Installed = true;

                                                        // 1) clear：同时清理 localStorage + IndexedDB
                                                        var _oldClear = SaveSystem.clear;
                                                        SaveSystem.clear = function () {
                                                            try { _oldClear && _oldClear.call(SaveSystem); } catch (_) {
                                                                try { localStorage.removeItem(SaveSystem.KEY); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            }
                                                            try { idb.del(SaveSystem.KEY); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        };

                                                        // 2) promptStartIfNeeded：如果 localStorage 没有但 IDB 有，也能提示继续
                                                        var _oldPrompt = SaveSystem.promptStartIfNeeded;
                                                        SaveSystem.promptStartIfNeeded = async function () {
                                                            try {
                                                                var hasLS = false;
                                                                try { hasLS = !!localStorage.getItem(SaveSystem.KEY); } catch (_) { hasLS = false; }

                                                                var hasIDB = false;
                                                                if (!hasLS && !FLAGS.disableIDBSave) {
                                                                    try { hasIDB = !!(await idb.get(SaveSystem.KEY)); } catch (_) { hasIDB = false; }
                                                                }

                                                                if (!hasLS && !hasIDB) return { mode: 'new', save: null };

                                                                var overlay = document.getElementById('save-prompt-overlay');
                                                                var btnC = document.getElementById('save-prompt-continue');
                                                                var btnN = document.getElementById('save-prompt-new');
                                                                var btnX = document.getElementById('save-prompt-close');

                                                                if (!overlay || !btnC || !btnN) return { mode: 'new', save: null };

                                                                return await new Promise(function (resolve) {
                                                                    var resolved = false;

                                                                    var cleanup = function () {
                                                                        overlay.classList.remove('show');
                                                                        overlay.setAttribute('aria-hidden', 'true');
                                                                        btnC.removeEventListener('click', onC);
                                                                        btnN.removeEventListener('click', onN);
                                                                        if (btnX) btnX.removeEventListener('click', onX);
                                                                    };

                                                                    var done = function (mode) {
                                                                        if (resolved) return;
                                                                        resolved = true;
                                                                        cleanup();

                                                                        if (mode !== 'continue') {
                                                                            resolve({ mode: mode, save: null });
                                                                            return;
                                                                        }

                                                                        // 继续：优先 localStorage，失败再读 IDB
                                                                        (async function () {
                                                                            var save = null;
                                                                            try { save = SaveSystem.load ? SaveSystem.load() : null; } catch (_) { save = null; }
                                                                            if (!save && !FLAGS.disableIDBSave) {
                                                                                try {
                                                                                    var raw = await idb.get(SaveSystem.KEY);
                                                                                    save = decodeSaveDataLikeLocalStorage(raw);
                                                                                } catch (_) { save = null; }
                                                                            }
                                                                            resolve({ mode: 'continue', save: save });
                                                                        })();
                                                                    };

                                                                    var onC = function () { done('continue'); };
                                                                    var onN = function () { done('new'); };
                                                                    var onX = function () { done('new'); };

                                                                    overlay.classList.add('show');
                                                                    overlay.setAttribute('aria-hidden', 'false');
                                                                    btnC.addEventListener('click', onC);
                                                                    btnN.addEventListener('click', onN);
                                                                    if (btnX) btnX.addEventListener('click', onX);
                                                                });
                                                            } catch (e) {
                                                                // 兜底：回退到旧实现
                                                                try {
                                                                    return _oldPrompt ? await _oldPrompt.call(SaveSystem) : { mode: 'new', save: null };
                                                                } catch (_) {
                                                                    return { mode: 'new', save: null };
                                                                }
                                                            }
                                                        };

                                                        // 3) save：localStorage 写入 + IDB 备份；localStorage 爆 quota 时自动切到 IDB 不影响继续玩
                                                        if (SaveSystem.prototype && typeof SaveSystem.prototype.save === 'function') {
                                                            var _oldSave = SaveSystem.prototype.save;

                                                            SaveSystem.prototype.save = function (reason) {
                                                                // 尽量复用原逻辑；但为了拿到 payload，这里做一次“轻度复制”以保证 IDB 一定能写到
                                                                if (reason === undefined) reason = 'manual';
                                                                if (this._disabled) return;

                                                                var g = this.game;
                                                                if (!g || !g.world || !g.player) return;

                                                                // diff 太大时：停用自动保存，但允许手动保存（尤其是 IDB）
                                                                if (this.diff && this.diff.size > 50000) {
                                                                    if (reason === 'autosave') {
                                                                        if (!this._autosaveDisabled) {
                                                                            this._autosaveDisabled = true;
                                                                            if (ToastRef && ToastRef.show) ToastRef.show('⚠️ 改动过多：自动保存已停用（可手动保存/清理存档）', 2800);
                                                                        }
                                                                        return;
                                                                    }
                                                                }

                                                                var payload = {
                                                                    v: 1,
                                                                    ts: Date.now(),
                                                                    seed: g.seed || this.seed || Date.now(),
                                                                    timeOfDay: g.timeOfDay || 0.35,
                                                                    player: {
                                                                        x: g.player.x, y: g.player.y,
                                                                        health: g.player.health, mana: g.player.mana,
                                                                        inventory: g.player.inventory,
                                                                        selectedSlot: g.player.selectedSlot
                                                                    },
                                                                    w: g.world.w, h: g.world.h,
                                                                    diffs: SaveSystem._encodeDiff ? SaveSystem._encodeDiff(this.diff, g.world.w) : { fmt: 'rle1', w: g.world.w, data: [] }
                                                                };

                                                                var lsOk = false;
                                                                // localStorage 写入（如果此前已确认 quota 不够，可跳过避免每次 throw）
                                                                if (!this._lsFailed) {
                                                                    try {
                                                                        localStorage.setItem(SaveSystem.KEY, JSON.stringify(payload));
                                                                        lsOk = true;
                                                                    } catch (e) {
                                                                        this._lsFailed = true;
                                                                        lsOk = false;
                                                                    }
                                                                }

                                                                // IDB 备份（异步，不阻塞帧）
                                                                if (!FLAGS.disableIDBSave) {
                                                                    try {
                                                                        idb.set(SaveSystem.KEY, payload).then(function (ok) {
                                                                            if (!ok) return;
                                                                            // 若 localStorage 失败，则提示“已保存(IDB)”，避免用户以为没存上
                                                                            if (!lsOk && ToastRef && ToastRef.show) {
                                                                                if (reason === 'manual') ToastRef.show('💾 已保存（IndexedDB）');
                                                                                if (reason === 'autosave') ToastRef.show('✅ 自动保存（IndexedDB）', 1100);
                                                                            }
                                                                        }).catch(_ => { /* silently ignore */ });
                                                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                                }

                                                                // Toast：保持原体验（localStorage 成功时才显示，避免重复）
                                                                if (lsOk) {
                                                                    try {
                                                                        if (ToastRef && ToastRef.show) {
                                                                            if (reason === 'manual') ToastRef.show('💾 已保存');
                                                                            if (reason === 'autosave') ToastRef.show('✅ 自动保存', 1100);
                                                                        }
                                                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                                } else {
                                                                    // 两种存储都不可用时，才彻底禁用
                                                                    if (FLAGS.disableIDBSave) {
                                                                        this._disabled = true;
                                                                        if (ToastRef && ToastRef.show) ToastRef.show('⚠️ 存档失败：空间不足，已停用自动保存', 2600);
                                                                    }
                                                                }
                                                            };

                                                            // tickAutosave：尊重 _autosaveDisabled
                                                            if (typeof SaveSystem.prototype.tickAutosave === 'function') {
                                                                var _oldTick = SaveSystem.prototype.tickAutosave;
                                                                SaveSystem.prototype.tickAutosave = function (dt) {
                                                                    if (this._autosaveDisabled) return;
                                                                    return _oldTick.call(this, dt);
                                                                };
                                                            }
                                                        }
                                                    }

                                                    // ───────────────────────── Chunk Batching (safe v2) ─────────────────────────
                                                    if (Renderer && CONFIG && Utils && BLOCK && BL && !Renderer.prototype.__chunkBatchSafeV2Installed) {
                                                        Renderer.prototype.__chunkBatchSafeV2Installed = true;
                                                        // 配置
                                                        Renderer.prototype.__cb2_cfg = Renderer.prototype.__cb2_cfg || { tiles: 16, maxHigh: 180, maxLow: 90 };

                                                        function _cb2_key(cx, cy) { return cx + ',' + cy; }

                                                        function _cb2_buildDarkLUT(levels, nightBonus) {
                                                            var lut = new Float32Array(256);
                                                            for (var i = 0; i < 256; i++) {
                                                                var darkness = 1 - (i / levels);
                                                                var totalDark = darkness * 0.6 + nightBonus;
                                                                if (totalDark > 0.88) totalDark = 0.88;
                                                                lut[i] = (totalDark > 0.05) ? totalDark : 0;
                                                            }
                                                            return lut;
                                                        }

                                                        Renderer.prototype.__cb2_ensureCache = function (world) {
                                                            if (!this.__cb2_chunkMap || this.__cb2_chunkWorld !== world) {
                                                                this.__cb2_chunkWorld = world;
                                                                this.__cb2_chunkMap = new Map();
                                                                this.__cb2_chunkFrame = 0;
                                                            }
                                                            if (!this.__cb2_chunkFrame) this.__cb2_chunkFrame = 0;
                                                        };

                                                        Renderer.prototype.invalidateAllChunks = function () {
                                                            if (!this.__cb2_chunkMap) return;
                                                            this.__cb2_chunkMap.forEach(function (e) { e.dirty = true; });
                                                        };

                                                        Renderer.prototype.invalidateTile = function (tx, ty) {
                                                            if (!this.__cb2_chunkMap) return;
                                                            var cfg = this.__cb2_cfg || { tiles: 16 };
                                                            var cts = (cfg.tiles | 0) || 16;
                                                            var cx = (tx / cts) | 0;
                                                            var cy = (ty / cts) | 0;
                                                            var key = _cb2_key(cx, cy);
                                                            var e = this.__cb2_chunkMap.get(key);
                                                            if (e) e.dirty = true;
                                                        };

                                                        Renderer.prototype.__cb2_evictIfNeeded = function () {
                                                            var map = this.__cb2_chunkMap;
                                                            if (!map) return;

                                                            var cfg = this.__cb2_cfg || {};
                                                            var max = (this.lowPower ? (cfg.maxLow || 90) : (cfg.maxHigh || 180)) | 0;
                                                            if (map.size <= max) return;

                                                            // 简单 LRU：移除 lastUsed 最小的若干个
                                                            var arr = Array.from(map.values());
                                                            arr.sort(function (a, b) { return (a.lastUsed || 0) - (b.lastUsed || 0); });
                                                            var removeN = Math.min(arr.length, map.size - max);
                                                            for (var i = 0; i < removeN; i++) {
                                                                map.delete(arr[i].key);
                                                            }
                                                        };

                                                        Renderer.prototype.__cb2_rebuildChunk = function (entry, world) {
                                                            var cfg = this.__cb2_cfg || {};
                                                            var cts = (cfg.tiles | 0) || 16;
                                                            var ts = CONFIG.TILE_SIZE;

                                                            var startX = entry.cx * cts;
                                                            var startY = entry.cy * cts;
                                                            var endX = Math.min(world.w, startX + cts);
                                                            var endY = Math.min(world.h, startY + cts);

                                                            var ctx = entry.ctx;
                                                            ctx.clearRect(0, 0, entry.canvas.width, entry.canvas.height);
                                                            ctx.imageSmoothingEnabled = false;

                                                            var tiles = world.tiles;
                                                            var texGen = this.textures;

                                                            for (var x = startX; x < endX; x++) {
                                                                var colTiles = tiles[x];
                                                                var dx = (x - startX) * ts;
                                                                for (var y = startY; y < endY; y++) {
                                                                    var id = colTiles[y];
                                                                    if (id === BLOCK.AIR) continue;

                                                                    // 为了保证“发光方块”外观 100% 与原实现一致：glow 块不烘焙进 chunk，交给后续逐 tile 绘制
                                                                    if (BL && BL[id] > 5) continue;

                                                                    var tex = texGen.get(id);
                                                                    if (tex) ctx.drawImage(tex, dx, (y - startY) * ts);
                                                                }
                                                            }

                                                            entry.dirty = false;
                                                        };

                                                        Renderer.prototype.__cb2_getEntry = function (world, cx, cy) {
                                                            this.__cb2_ensureCache(world);

                                                            var cfg = this.__cb2_cfg || {};
                                                            var cts = (cfg.tiles | 0) || 16;

                                                            // 世界边界外不建条目
                                                            if (cx < 0 || cy < 0) return null;
                                                            if (cx * cts >= world.w || cy * cts >= world.h) return null;

                                                            var map = this.__cb2_chunkMap;
                                                            var key = _cb2_key(cx, cy);
                                                            var entry = map.get(key);
                                                            if (!entry) {
                                                                var size = cts * CONFIG.TILE_SIZE;

                                                                var canvas = document.createElement('canvas');
                                                                canvas.width = size;
                                                                canvas.height = size;

                                                                var cctx = canvas.getContext('2d', { alpha: true });
                                                                if (!cctx) return null;

                                                                cctx.imageSmoothingEnabled = false;

                                                                entry = {
                                                                    key: key,
                                                                    cx: cx,
                                                                    cy: cy,
                                                                    canvas: canvas,
                                                                    ctx: cctx,
                                                                    dirty: true,
                                                                    lastUsed: 0
                                                                };
                                                                map.set(key, entry);

                                                                this.__cb2_evictIfNeeded();
                                                            }

                                                            this.__cb2_chunkFrame = (this.__cb2_chunkFrame + 1) | 0;
                                                            entry.lastUsed = this.__cb2_chunkFrame;

                                                            if (entry.dirty) this.__cb2_rebuildChunk(entry, world);
                                                            return entry;
                                                        };

                                                        // 用 chunk batching 包装 renderWorld：保持原视觉（暗角/发光/遮罩）完全一致
                                                        Renderer.prototype.renderWorld = function (world, cam, time) {
                                                            // Chunk batching only: no legacy fallback path.
                                                            if (!world || !world.tiles || !world.light || !this.textures || !BL || !Utils || !CONFIG) return;

                                                            try {
                                                                var ctx = this.ctx;
                                                                var ts = CONFIG.TILE_SIZE;

                                                                var startX = Math.floor(cam.x / ts) - 1;
                                                                var startY = Math.floor(cam.y / ts) - 1;
                                                                var endX = startX + Math.ceil(this.w / ts) + 2;
                                                                var endY = startY + Math.ceil(this.h / ts) + 2;

                                                                if (startX < 0) startX = 0;
                                                                if (startY < 0) startY = 0;
                                                                if (endX >= world.w) endX = world.w - 1;
                                                                if (endY >= world.h) endY = world.h - 1;

                                                                var tiles = world.tiles;
                                                                var light = world.light;

                                                                var camCeilX = Math.ceil(cam.x);
                                                                var camCeilY = Math.ceil(cam.y);

                                                                // 复用/重建 LUT（与原 renderWorld 公式一致） + 天气联动（BLOCK_LIGHT_LUT）
                                                                var night = Utils.nightFactor(time);
                                                                var qNight = Math.round(night * 100) / 100;
                                                                var levels = CONFIG.LIGHT_LEVELS;

                                                                // 天气联动参数（由 Game._updateWeather 写入）
                                                                var wf = window.TU_WEATHER_FX || null;
                                                                var wType = (wf && wf.type) ? wf.type : 'clear';
                                                                var wGloom = (wf && typeof wf.gloom === 'number') ? wf.gloom : 0;
                                                                var wFlash = (wf && typeof wf.lightning === 'number') ? wf.lightning : 0;
                                                                if (wGloom < 0) wGloom = 0;
                                                                if (wGloom > 1) wGloom = 1;
                                                                if (wFlash < 0) wFlash = 0;
                                                                if (wFlash > 1) wFlash = 1;
                                                                var wKey = wType + ':' + ((wGloom * 100) | 0) + ':' + ((wFlash * 100) | 0) + ':' + qNight + ':' + levels;

                                                                if (!this._darkAlphaLUTDay || this._darkAlphaLUTLevels !== levels) {
                                                                    this._darkAlphaLUTLevels = levels;
                                                                    this._darkAlphaLUTDay = _cb2_buildDarkLUT(levels, 0);
                                                                    this._darkAlphaLUTNight = _cb2_buildDarkLUT(levels, 0.2);
                                                                }
                                                                var lut = this._darkAlphaLUTBlend;
                                                                if (!lut || this._darkAlphaLUTBlendWeatherKey !== wKey || this._darkAlphaLUTBlendNight !== qNight || this._darkAlphaLUTBlendLevels !== levels) {
                                                                    lut = this._darkAlphaLUTBlend || (this._darkAlphaLUTBlend = new Float32Array(256));
                                                                    var dayL = this._darkAlphaLUTDay;
                                                                    var nightL = this._darkAlphaLUTNight;
                                                                    var lv = levels || 1;
                                                                    var gloom = wGloom;
                                                                    var flash = wFlash;
                                                                    var th = 0.05 - gloom * 0.02;
                                                                    if (th < 0.02) th = 0.02;

                                                                    for (var i = 0; i < 256; i++) {
                                                                        var v = dayL[i] + (nightL[i] - dayL[i]) * qNight;

                                                                        // gloom：让暗部更“压抑”，并在强天气下略微压亮部
                                                                        if (gloom > 0.001) {
                                                                            var light01 = i / lv;
                                                                            if (light01 < 0) light01 = 0;
                                                                            if (light01 > 1) light01 = 1;
                                                                            var sh = 1 - light01;
                                                                            v += gloom * (0.08 + 0.22 * sh);
                                                                            v *= (1 + gloom * 0.18);
                                                                        }

                                                                        // lightning flash：短促减弱暗角（模拟闪电照亮）
                                                                        if (flash > 0.001) {
                                                                            v *= (1 - flash * 0.75);
                                                                            v -= flash * 0.08;
                                                                        }

                                                                        if (v > 0.92) v = 0.92;
                                                                        if (v < th) v = 0;
                                                                        lut[i] = v;
                                                                    }
                                                                    this._darkAlphaLUTBlendNight = qNight;
                                                                    this._darkAlphaLUTBlendLevels = levels;
                                                                    this._darkAlphaLUTBlendWeatherKey = wKey;
                                                                }

                                                                // 暴露到全局：便于在 Renderer 之外做联动/调试
                                                                window.BLOCK_LIGHT_LUT = lut;

                                                                // 重置关键状态（避免其它渲染残留影响 chunk draw）
                                                                ctx.globalCompositeOperation = 'source-over';
                                                                ctx.globalAlpha = 1;
                                                                ctx.shadowBlur = 0;

                                                                // 1) 画 chunk（非发光方块）
                                                                var cfg = this.__cb2_cfg || { tiles: 16 };
                                                                var cts = (cfg.tiles | 0) || 16;

                                                                var cStartX = (startX / cts) | 0;
                                                                var cStartY = (startY / cts) | 0;
                                                                var cEndX = (endX / cts) | 0;
                                                                var cEndY = (endY / cts) | 0;

                                                                for (var cy = cStartY; cy <= cEndY; cy++) {
                                                                    for (var cx = cStartX; cx <= cEndX; cx++) {
                                                                        var e = this.__cb2_getEntry(world, cx, cy);
                                                                        if (!e) continue;
                                                                        ctx.drawImage(e.canvas, cx * cts * ts - camCeilX, cy * cts * ts - camCeilY);
                                                                    }
                                                                }

                                                                // 2) 逐 tile：只补画“发光方块” + 画暗角遮罩（保持和原 renderWorld 一样）
                                                                ctx.globalAlpha = 1;
                                                                ctx.fillStyle = (wf && wf.shadowColor) ? wf.shadowColor : 'rgb(10,5,20)';

                                                                for (var x = startX; x <= endX; x++) {
                                                                    var colTiles = tiles[x];
                                                                    var colLight = light[x];
                                                                    for (var y = startY; y <= endY; y++) {
                                                                        var block = colTiles[y];
                                                                        if (block === BLOCK.AIR) continue;

                                                                        var px = x * ts - camCeilX;
                                                                        var py = y * ts - camCeilY;

                                                                        // 发光方块：按原逻辑绘制（shadowBlur）
                                                                        var bl = BL[block] | 0;
                                                                        if (bl > 5) {
                                                                            var tex = this.textures.get(block);
                                                                            if (this.enableGlow && tex) {
                                                                                ctx.save();
                                                                                ctx.shadowColor = (BC && BC[block]) ? BC[block] : '#fff';
                                                                                ctx.shadowBlur = bl * 2;
                                                                                ctx.drawImage(tex, px, py);
                                                                                ctx.restore();
                                                                            } else if (tex) {
                                                                                ctx.drawImage(tex, px, py);
                                                                            }
                                                                        }

                                                                        var a = lut[colLight[y]];
                                                                        if (a) {
                                                                            ctx.globalAlpha = a;
                                                                            ctx.fillRect(px, py, ts, ts);
                                                                            ctx.globalAlpha = 1;
                                                                        }
                                                                    }
                                                                }

                                                                ctx.globalAlpha = 1;
                                                            } catch (e) {
                                                                // 一旦异常：永久降级回原 renderWorld，避免“渲染出问题但还能玩”的体验
                                                                this.__disableChunkBatching = true;
                                                                try { console.warn('[chunkBatchSafeV2] disabled:', e); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                                return orig && orig.call(this, world, cam, time);
                                                            }
                                                        };

                                                        // 与 tile 改动联动：markTile 时让 chunk 失效（更稳）
                                                        if (SaveSystem && SaveSystem.prototype && typeof SaveSystem.prototype.markTile === 'function') {
                                                            if (!SaveSystem.prototype.__cb2_markTileWrapped) {
                                                                SaveSystem.prototype.__cb2_markTileWrapped = true;
                                                                var _oldMarkTile = SaveSystem.prototype.markTile;
                                                                SaveSystem.prototype.markTile = function (x, y, newId) {
                                                                    _oldMarkTile.call(this, x, y, newId);
                                                                    try {
                                                                        var r = this.game && this.game.renderer;
                                                                        if (r && typeof r.invalidateTile === 'function') r.invalidateTile(x, y);
                                                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                                };
                                                            }
                                                        }

                                                        // 读档后：整体失效一次（避免 chunk 里残留旧世界）
                                                        if (SaveSystem && SaveSystem.prototype && typeof SaveSystem.prototype.importLoaded === 'function') {
                                                            if (!SaveSystem.prototype.__cb2_importWrapped) {
                                                                SaveSystem.prototype.__cb2_importWrapped = true;
                                                                var _oldImportLoaded = SaveSystem.prototype.importLoaded;
                                                                SaveSystem.prototype.importLoaded = function (save) {
                                                                    _oldImportLoaded.call(this, save);
                                                                    try {
                                                                        var r = this.game && this.game.renderer;
                                                                        if (r && typeof r.invalidateAllChunks === 'function') r.invalidateAllChunks();
                                                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                                };
                                                            }
                                                        }
                                                    }

                                                    // ───────────────────────── Pickup Animation (safe v2) ─────────────────────────
                                                    if (!FLAGS.disablePickupAnim && DroppedItem && DroppedItem.prototype && DroppedItemManager && DroppedItemManager.prototype) {
                                                        if (!DroppedItem.prototype.__pickupAnimSafeV2Installed) {
                                                            DroppedItem.prototype.__pickupAnimSafeV2Installed = true;

                                                            // 开始拾取动画
                                                            DroppedItem.prototype.startPickup = function (player) {
                                                                if (this._pickup) return;
                                                                this._pickup = {
                                                                    t: 0,
                                                                    dur: 240, // ms
                                                                    sx: this.x,
                                                                    sy: this.y,
                                                                    phase: Math.random() * Math.PI * 2
                                                                };
                                                                // 动画期间不受物理/磁吸干扰
                                                                this.vx = 0;
                                                                this.vy = 0;
                                                                this.rotation = 0;
                                                                this.grounded = false;
                                                            };

                                                            // 拾取动画期间不再重复触发拾取
                                                            if (typeof DroppedItem.prototype.canPickup === 'function') {
                                                                var _oldCanPickup = DroppedItem.prototype.canPickup;
                                                                DroppedItem.prototype.canPickup = function (player) {
                                                                    if (this._pickup) return false;
                                                                    return _oldCanPickup.call(this, player);
                                                                };
                                                            }

                                                            // easeOutBack
                                                            function easeOutBack(x) {
                                                                var c1 = 1.70158;
                                                                var c3 = c1 + 1;
                                                                return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
                                                            }

                                                            // update：优先处理 pickup 动画
                                                            if (typeof DroppedItem.prototype.update === 'function') {
                                                                var _oldUpdate = DroppedItem.prototype.update;
                                                                DroppedItem.prototype.update = function (world, player, dt) {
                                                                    if (this._pickup && player) {
                                                                        var p = this._pickup;
                                                                        p.t += dt;

                                                                        var tt = p.t / p.dur;
                                                                        if (tt < 0) tt = 0;
                                                                        if (tt > 1) tt = 1;

                                                                        var e = easeOutBack(tt);

                                                                        var tx = (typeof player.cx === 'function') ? (player.cx() - this.w / 2) : (player.x - this.w / 2);
                                                                        var ty = (typeof player.cy === 'function') ? (player.cy() - this.h / 2) : (player.y - this.h / 2);

                                                                        var r = (1 - tt) * 18;
                                                                        var ang = p.phase + tt * Math.PI * 2.4;
                                                                        var ox = Math.cos(ang) * r;
                                                                        var oy = Math.sin(ang) * r * 0.6;

                                                                        this.x = p.sx + (tx - p.sx) * e + ox;
                                                                        this.y = p.sy + (ty - p.sy) * e + oy;

                                                                        this.rotation = tt * 0.6;

                                                                        this._pickupAlpha = 1 - tt;
                                                                        this._pickupScale = 1 - tt * 0.55;

                                                                        if (tt >= 1) return false;
                                                                        return true;
                                                                    }

                                                                    return _oldUpdate.call(this, world, player, dt);
                                                                };
                                                            }
                                                        }

                                                        if (!DroppedItemManager.prototype.__pickupAnimSafeV2MgrInstalled) {
                                                            DroppedItemManager.prototype.__pickupAnimSafeV2MgrInstalled = true;

                                                            // update：拾取时先触发 callback，再播放动画，动画结束后自然回收
                                                            if (typeof DroppedItemManager.prototype.update === 'function') {
                                                                var _oldMgrUpdate = DroppedItemManager.prototype.update;
                                                                DroppedItemManager.prototype.update = function (world, player, dt, addToInventoryCallback) {
                                                                    // 反向遍历，删除只做“置空”，保持原来的 _start/_holes 压缩策略
                                                                    for (var i = this.items.length - 1; i >= this._start; i--) {
                                                                        var item = this.items[i];
                                                                        if (!item) continue;

                                                                        var alive = item.update(world, player, dt);
                                                                        if (!alive) {
                                                                            this._release(item);
                                                                            this.items[i] = null;
                                                                            this._holes++;
                                                                            continue;
                                                                        }

                                                                        // 检测拾取（动画期间 canPickup 会返回 false）
                                                                        if (item.canPickup && item.canPickup(player)) {
                                                                            var picked = true;
                                                                            try { picked = addToInventoryCallback ? addToInventoryCallback(item.blockId, item.count) : true; } catch (_) { picked = true; }
                                                                            if (picked) {
                                                                                if (typeof item.startPickup === 'function') {
                                                                                    item.startPickup(player);
                                                                                } else {
                                                                                    // 兜底：没有动画函数就直接移除
                                                                                    this._release(item);
                                                                                    this.items[i] = null;
                                                                                    this._holes++;
                                                                                }
                                                                            }
                                                                        }
                                                                    }

                                                                    // 推进头指针（跳过前面的空洞）
                                                                    while (this._start < this.items.length && !this.items[this._start]) {
                                                                        this._start++;
                                                                        this._holes = Math.max(0, this._holes - 1);
                                                                    }

                                                                    // 需要时压缩，避免空洞过多导致遍历成本上升
                                                                    this._maybeCompact(false);
                                                                };
                                                            }

                                                            // render：拾取动画期间应用缩放/透明度，同时保留原“快消失闪烁 + 数量显示 + 发光”
                                                            if (typeof DroppedItemManager.prototype.render === 'function') {
                                                                var _oldMgrRender = DroppedItemManager.prototype.render;
                                                                DroppedItemManager.prototype.render = function (ctx, cam, textures, timeOfDay) {
                                                                    // 复制原渲染主干，增加 _pickupAlpha/_pickupScale
                                                                    var ts = CONFIG.TILE_SIZE;
                                                                    var now = (performance && performance.now) ? performance.now() : Date.now();
                                                                    var blinkPhase = Math.floor(now / 200) % 2;

                                                                    for (var i = this._start; i < this.items.length; i++) {
                                                                        var item = this.items[i];
                                                                        if (!item) continue;

                                                                        var sx = item.x - cam.x;
                                                                        var sy = item.y - cam.y;

                                                                        // 浮动效果（拾取动画中关闭 bob）
                                                                        var bob = item._pickup ? 0 : (Math.sin(now * 0.005 + item.bobOffset) * 3);

                                                                        // 闪烁效果（快消失时）
                                                                        if (!item._pickup && item.age > item.maxAge - 5000 && blinkPhase === 0) {
                                                                            continue;
                                                                        }

                                                                        var alpha = (typeof item._pickupAlpha === 'number') ? item._pickupAlpha : 1;
                                                                        var scale = (typeof item._pickupScale === 'number') ? item._pickupScale : 1;

                                                                        ctx.save();
                                                                        ctx.globalAlpha *= alpha;
                                                                        ctx.translate(sx + item.w / 2, sy + item.h / 2 + bob);
                                                                        ctx.rotate(item.rotation || 0);
                                                                        ctx.scale(scale, scale);

                                                                        // 发光效果（用查表避免每帧对象查找）
                                                                        var lightLv = BL ? (BL[item.blockId] | 0) : 0;
                                                                        if (lightLv > 0) {
                                                                            ctx.shadowColor = (BC && BC[item.blockId]) ? BC[item.blockId] : '#fff';
                                                                            ctx.shadowBlur = 15;
                                                                        } else {
                                                                            ctx.shadowColor = '#ffeaa7';
                                                                            ctx.shadowBlur = 8;
                                                                        }

                                                                        // 绘制物品
                                                                        var tex = textures && textures.get ? textures.get(item.blockId) : null;
                                                                        if (tex) {
                                                                            ctx.drawImage(tex, -item.w / 2, -item.h / 2, item.w, item.h);
                                                                        } else {
                                                                            // 后备渲染
                                                                            ctx.fillStyle = (BC && BC[item.blockId]) ? BC[item.blockId] : '#fff';
                                                                            ctx.fillRect(-item.w / 2, -item.h / 2, item.w, item.h);
                                                                        }

                                                                        ctx.shadowBlur = 0;

                                                                        // 显示数量（如果大于1）
                                                                        if (item.count > 1) {
                                                                            ctx.fillStyle = '#ffeaa7';
                                                                            ctx.font = 'bold 8px Arial';
                                                                            ctx.textAlign = 'right';
                                                                            ctx.fillText(String(item.count), item.w / 2, item.h / 2);
                                                                        }

                                                                        ctx.restore();
                                                                    }
                                                                };
                                                            }
                                                        }
                                                    }
                                                })();
                                            }
                                        }); try { __p && __p.apply && __p.apply(); } catch (e) { console.warn('[TU merge] patch apply failed', __p && __p.id, e); }
                                    })();
                                })();

// ════════════════ Next Script Block ════════════════

                                (() => {
                                    const TU = window.TU || {};
                                    (function () {
                                        const __p = ({
                                            id: 'weather_lighting_audio_sync_v1',
                                            order: 50,
                                            description: "天气-光照-音频同步修复（v1）",
                                            apply: () => {
                                                const TU = window.TU || {};
                                                const AudioManager = TU.AudioManager;
                                                const Renderer = TU.Renderer;

                                                // ───────────────────────── WebAudio: real-time rain synth (sync with weather particles)
                                                if (AudioManager && AudioManager.prototype && !AudioManager.prototype.__rainSynthInstalled) {
                                                    AudioManager.prototype.__rainSynthInstalled = true;

                                                    AudioManager.prototype._makeLoopNoiseBuffer = function (seconds) {
                                                        try {
                                                            if (!this.ctx) return null;
                                                            const ctx = this.ctx;
                                                            const sr = ctx.sampleRate || 44100;
                                                            const len = Math.max(1, (sr * (seconds || 2)) | 0);
                                                            const buf = ctx.createBuffer(1, len, sr);
                                                            const d = buf.getChannelData(0);

                                                            // white noise
                                                            for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1);

                                                            // fade-in/out to avoid loop clicks
                                                            const fade = Math.min((sr * 0.02) | 0, (len / 2) | 0);
                                                            for (let i = 0; i < fade; i++) {
                                                                const t = i / fade;
                                                                d[i] *= t;
                                                                d[len - 1 - i] *= t;
                                                            }
                                                            return buf;
                                                        } catch (_) {
                                                            return null;
                                                        }
                                                    };

                                                    AudioManager.prototype._startRainSynth = function () {
                                                        if (!this.ctx) return false;
                                                        const ctx = this.ctx;
                                                        if (ctx.state === 'suspended') return false;

                                                        const st = this._rainSynth || (this._rainSynth = { active: false, dropAcc: 0 });
                                                        if (st.active) return true;

                                                        if (!st.buf) st.buf = this._makeLoopNoiseBuffer(2.0);
                                                        if (!st.buf) return false;

                                                        const src = ctx.createBufferSource();
                                                        src.buffer = st.buf;
                                                        src.loop = true;

                                                        const hp = ctx.createBiquadFilter();
                                                        hp.type = 'highpass';
                                                        hp.frequency.value = 140;

                                                        const lp = ctx.createBiquadFilter();
                                                        lp.type = 'lowpass';
                                                        lp.frequency.value = 4200;

                                                        const gain = ctx.createGain();
                                                        gain.gain.value = 0;

                                                        src.connect(hp);
                                                        hp.connect(lp);
                                                        lp.connect(gain);
                                                        gain.connect(ctx.destination);

                                                        try { src.start(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                        st.src = src;
                                                        st.hp = hp;
                                                        st.lp = lp;
                                                        st.gain = gain;
                                                        st.active = true;
                                                        st.dropAcc = 0;

                                                        return true;
                                                    };

                                                    AudioManager.prototype._stopRainSynth = function () {
                                                        const st = this._rainSynth;
                                                        if (!st || !st.active) return;

                                                        st.active = false;

                                                        try {
                                                            const ctx = this.ctx;
                                                            if (ctx && st.gain && st.gain.gain) {
                                                                const now = ctx.currentTime;
                                                                try { st.gain.gain.setTargetAtTime(0, now, 0.08); } catch (_) { st.gain.gain.value = 0; }
                                                            }
                                                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                        const src = st.src;
                                                        const hp = st.hp, lp = st.lp, gain = st.gain;

                                                        st.src = null;
                                                        st.hp = null;
                                                        st.lp = null;
                                                        st.gain = null;

                                                        // 延迟 stop，给淡出留时间
                                                        setTimeout(() => {
                                                            try { if (src) src.stop(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            try { if (src) src.disconnect(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            try { if (hp) hp.disconnect(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            try { if (lp) lp.disconnect(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            try { if (gain) gain.disconnect(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        }, 520);
                                                    };

                                                    // 主入口：每帧调用（由 Game._updateWeather 驱动）
                                                    AudioManager.prototype.updateWeatherAmbience = function (dtMs, weather) {
                                                        const wType = (weather && weather.type) ? weather.type : 'clear';
                                                        const wInt = (weather && Number.isFinite(weather.intensity)) ? weather.intensity : 0;

                                                        const wantRain = (wInt > 0.06) && (wType === 'rain' || wType === 'thunder');
                                                        const thunder = (wType === 'thunder');

                                                        // 没有交互解锁音频时，ctx 可能不存在；这里不强行创建，等 arm() 的手势触发
                                                        if (!this.ctx || !this.enabled) {
                                                            if (!wantRain) return;
                                                            return;
                                                        }

                                                        const sv = (this.settings && Number.isFinite(this.settings.sfxVolume)) ? this.settings.sfxVolume : 0;
                                                        if (sv <= 0.001) {
                                                            // 音量为 0：确保停掉
                                                            if (this._rainSynth && this._rainSynth.active) this._stopRainSynth();
                                                            return;
                                                        }

                                                        if (!wantRain) {
                                                            if (this._rainSynth && this._rainSynth.active) this._stopRainSynth();
                                                            return;
                                                        }

                                                        if (!this._startRainSynth()) return;

                                                        const st = this._rainSynth;
                                                        if (!st || !st.active || !this.ctx) return;

                                                        const ctx = this.ctx;
                                                        const now = ctx.currentTime;

                                                        // 目标音量：与粒子强度同步（雷雨略更重一些）
                                                        const base = sv * (thunder ? 0.22 : 0.16);
                                                        const targetVol = base * Math.min(1, Math.max(0, wInt));

                                                        try { st.gain.gain.setTargetAtTime(targetVol, now, 0.08); } catch (_) { st.gain.gain.value = targetVol; }

                                                        // 过滤器：雨越大，高频越多；雷雨略加强低频/压抑感
                                                        const hpHz = 110 + wInt * (thunder ? 260 : 200);
                                                        const lpHz = 2600 + wInt * (thunder ? 5200 : 4200);

                                                        try { st.hp.frequency.setTargetAtTime(hpHz, now, 0.08); } catch (_) { st.hp.frequency.value = hpHz; }
                                                        try { st.lp.frequency.setTargetAtTime(lpHz, now, 0.08); } catch (_) { st.lp.frequency.value = lpHz; }

                                                        // 雨点：用短噪声 burst 模拟“打在叶子/地面”的颗粒感（频率与强度同步）
                                                        st.dropAcc = (st.dropAcc || 0) + (dtMs || 0);

                                                        const rate = (thunder ? 3.2 : 2.2) + wInt * (thunder ? 7.0 : 5.0); // 次/秒
                                                        const interval = 1000 / Math.max(0.8, rate);

                                                        let fired = 0;
                                                        while (st.dropAcc >= interval && fired < 4) {
                                                            st.dropAcc -= interval;
                                                            fired++;

                                                            // 避免过“嘈杂”：一定概率跳过
                                                            if (Math.random() < 0.35) continue;

                                                            const dVol = (thunder ? 0.055 : 0.045) + wInt * 0.065;
                                                            const dur = 0.018 + Math.random() * 0.03;
                                                            try { this.noise(dur, dVol); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        }
                                                    };
                                                }

                                                // ───────────────────────── Renderer: postProcess 色偏叠加（血月/雷雨）
                                                if (Renderer && Renderer.prototype && !Renderer.prototype.__weatherPostTintInstalled) {
                                                    Renderer.prototype.__weatherPostTintInstalled = true;

                                                    const _orig = Renderer.prototype.applyPostFX;

                                                    Renderer.prototype.applyPostFX = function (time, depth01, reducedMotion) {
                                                        const gs = (window.GAME_SETTINGS || {});
                                                        let mode = (typeof gs.__postFxModeEffective === 'number') ? gs.__postFxModeEffective : Number(gs.postFxMode);
                                                        if (!Number.isFinite(mode)) mode = 2;
                                                        if (mode <= 0) return;

                                                        // 先跑原有后期（Bloom/雾化/暗角/颗粒等）
                                                        if (_orig) _orig.call(this, time, depth01, reducedMotion);

                                                        const fx = window.TU_WEATHER_FX;
                                                        if (!fx) return;

                                                        const a = Number(fx.postA) || 0;
                                                        const lightning = Number(fx.lightning) || 0;

                                                        if (a <= 0.001 && lightning <= 0.001) return;

                                                        const ctx = this.ctx;
                                                        const canvas = this.canvas;
                                                        if (!ctx || !canvas) return;

                                                        const wPx = canvas.width | 0;
                                                        const hPx = canvas.height | 0;

                                                        ctx.save();
                                                        ctx.setTransform(1, 0, 0, 1, 0, 0);
                                                        ctx.globalAlpha = 1;

                                                        // 1) 色偏（压抑氛围）
                                                        if (a > 0.001) {
                                                            const r = (fx.postR | 0) & 255;
                                                            const g = (fx.postG | 0) & 255;
                                                            const b = (fx.postB | 0) & 255;
                                                            const mode2 = fx.postMode || 'source-over';

                                                            ctx.globalCompositeOperation = mode2;
                                                            ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
                                                            ctx.fillRect(0, 0, wPx, hPx);
                                                        }

                                                        // 2) 雷雨闪电：短促 screen 叠加 + 轻微径向高光
                                                        if (lightning > 0.001) {
                                                            const f = Math.min(1, Math.max(0, lightning));

                                                            ctx.globalCompositeOperation = 'screen';
                                                            ctx.fillStyle = `rgba(210,230,255,${(0.10 + 0.34 * f).toFixed(3)})`;
                                                            ctx.fillRect(0, 0, wPx, hPx);

                                                            const cx = wPx * 0.5;
                                                            const cy = hPx * 0.45;
                                                            const r0 = Math.min(wPx, hPx) * 0.06;
                                                            const r1 = Math.max(wPx, hPx) * 0.95;

                                                            const g = ctx.createRadialGradient(cx, cy, r0, cx, cy, r1);
                                                            g.addColorStop(0, `rgba(255,255,255,${(0.18 * f).toFixed(3)})`);
                                                            g.addColorStop(1, 'rgba(255,255,255,0)');

                                                            ctx.fillStyle = g;
                                                            ctx.fillRect(0, 0, wPx, hPx);
                                                        }

                                                        // 恢复
                                                        ctx.globalCompositeOperation = 'source-over';
                                                        try { ctx.imageSmoothingEnabled = false; } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        ctx.restore();
                                                    };
                                                }

                                                // ───────────────────────── Debug helper (Console)
                                                // 用法示例：
                                                //   TU.forceWeather('thunder', 1, 30000)   // 30 秒雷雨
                                                //   TU.forceWeather('bloodmoon', 1, 30000) // 30 秒血月（夜晚效果更明显）
                                                //   TU.forceWeather('clear', 0, 1)        // 清空天气
                                                if (TU && !TU.forceWeather) {
                                                    TU.forceWeather = function (type, intensity, durationMs) {
                                                        try {
                                                            const g = window.__GAME_INSTANCE__;
                                                            if (!g) return;

                                                            const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
                                                            const dur = Math.max(1, Number(durationMs) || 30000);

                                                            if (!g.weather) {
                                                                g.weather = { type: 'clear', intensity: 0, targetIntensity: 0, nextType: 'clear', nextIntensity: 0, lightning: 0 };
                                                            }

                                                            const w = g.weather;
                                                            const tt = (type || 'clear').toString();
                                                            const ii = (tt === 'clear') ? 0 : Math.min(1, Math.max(0, Number(intensity)));
                                                            w.nextType = tt;
                                                            w.nextIntensity = ii;

                                                            // 若需要换类型：先淡出
                                                            if (w.type !== tt) w.targetIntensity = 0;
                                                            else w.targetIntensity = ii;

                                                            // 延后系统随机决策
                                                            g._weatherNextAt = now + dur;

                                                            // 若强制 clear：直接清空 lightning
                                                            if (tt === 'clear') {
                                                                w.lightning = 0;
                                                                w._lightningNextAt = 0;
                                                            }
                                                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    };
                                                }
                                            }
                                        }); try { __p && __p.apply && __p.apply(); } catch (e) { console.warn('[TU merge] patch apply failed', __p && __p.id, e); }
                                    })();
                                })();

// ════════════════ Next Script Block ════════════════

                                (() => {
                                    const TU = window.TU || {};
                                    (function () {
                                        const __p = ({
                                            id: 'weather_canvas_fx_perf_v1',
                                            order: 60,
                                            description: "天气 Canvas 特效与性能优化（v1）",
                                            apply: () => {
                                                'use strict';
                                                const TU = window.TU || (window.TU = {});
                                                const Game = TU.Game;
                                                const Renderer = TU.Renderer;

                                                // ───────────────────────── CSS: add weather overlay canvas + disable expensive CSS filter on #game
                                                try {
                                                    const style = document.createElement('style');
                                                    style.setAttribute('data-tu-patch', 'weather_canvas_fx_perf_v1');
                                                    style.textContent = `
            #weatherfx{
              position: fixed;
              top: 0; left: 0;
              width: 100%; height: 100%;
              pointer-events: none;
              z-index: 55; /* above ambient particles (50), below UI (100) */
            }
            .reduced-motion #weatherfx{ display:none !important; }
            body.weather-on #game{ filter:none !important; }
          `;
                                                    document.head && document.head.appendChild(style);
                                                } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                // ───────────────────────── Ensure overlay canvas exists
                                                function ensureWeatherCanvas() {
                                                    // DOM-less offscreen canvas: avoid extra overlay layer & DOM reflow
                                                    let c = (window.TU && TU.__weatherfxCanvas) || null;
                                                    if (c) return c;
                                                    c = document.createElement('canvas'); // offscreen (NOT appended)
                                                    c.width = 1; c.height = 1;
                                                    if (window.TU) TU.__weatherfxCanvas = c;
                                                    return c;
                                                }

                                                // ───────────────────────── WeatherCanvasFX: fast rain/snow + lightning on a single canvas
                                                class WeatherCanvasFX {
                                                    constructor(canvas) {
                                                        this.canvas = canvas;
                                                        this.ctx = canvas ? canvas.getContext('2d', { alpha: true }) : null;

                                                        this._wPx = 0;
                                                        this._hPx = 0;
                                                        this._wCss = 0;
                                                        this._hCss = 0;
                                                        this._dpr = 1;

                                                        this._lastNow = 0;
                                                        this._hadFx = false;

                                                        // deterministic-ish RNG (xorshift32) to reduce Math.random usage during generation
                                                        this._seed = 0x12345678;

                                                        // Rain / snow pattern buffers (offscreen)
                                                        this._rain = { tile: null, ctx: null, pattern: null, size: 0, ox: 0, oy: 0 };
                                                        this._snow = { tile: null, ctx: null, pattern: null, size: 0, ox: 0, oy: 0 };

                                                        // Lightning flash gradient cache (depends on resolution only)
                                                        this._flash = { w: 0, h: 0, grad: null };

                                                        // Lightning bolt (reused object + typed array)
                                                        this._bolt = { pts: null, n: 0, life: 0, maxLife: 0 };
                                                        this._prevLightning = 0;
                                                    }

                                                    _rand01() {
                                                        // xorshift32
                                                        let x = this._seed | 0;
                                                        x ^= (x << 13);
                                                        x ^= (x >>> 17);
                                                        x ^= (x << 5);
                                                        this._seed = x | 0;
                                                        return ((x >>> 0) / 4294967296);
                                                    }

                                                    _makeOffscreenCanvas(w, h) {
                                                        try {
                                                            if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h);
                                                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        const c = document.createElement('canvas');
                                                        c.width = w; c.height = h;
                                                        return c;
                                                    }

                                                    resizeLike(renderer) {
                                                        if (!renderer || !renderer.canvas || !this.canvas || !this.ctx) return;
                                                        const wPx = renderer.canvas.width | 0;
                                                        const hPx = renderer.canvas.height | 0;

                                                        // renderer.w/h are CSS px viewport units used by the game
                                                        const wCss = (renderer.w | 0) || Math.round(window.innerWidth || 0);
                                                        const hCss = (renderer.h | 0) || Math.round(window.innerHeight || 0);

                                                        const dpr = Number(renderer.dpr) || (window.devicePixelRatio || 1);

                                                        const sizeChanged = (this.canvas.width !== wPx) || (this.canvas.height !== hPx);

                                                        if (sizeChanged) {
                                                            this.canvas.width = wPx;
                                                            this.canvas.height = hPx;
                                                            this.canvas.style.width = wCss + 'px';
                                                            this.canvas.style.height = hCss + 'px';

                                                            this._wPx = wPx; this._hPx = hPx;
                                                            this._wCss = wCss; this._hCss = hCss;
                                                            this._dpr = dpr;

                                                            // invalidate caches on resize
                                                            this._rain.pattern = null;
                                                            this._rain.tile = null;
                                                            this._snow.pattern = null;
                                                            this._snow.tile = null;
                                                            this._flash.grad = null;
                                                            this._flash.w = 0; this._flash.h = 0;
                                                        } else {
                                                            this._wPx = wPx; this._hPx = hPx;
                                                            this._wCss = wCss; this._hCss = hCss;
                                                            this._dpr = dpr;
                                                        }

                                                        // Always render in pixel space (identity transform) for predictable pattern scrolling
                                                        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
                                                        // Keep smoothing on for nicer rain streaks; it mainly affects drawImage scaling.
                                                        try { this.ctx.imageSmoothingEnabled = true; } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    }

                                                    _ensureRainPattern() {
                                                        const ctxOut = this.ctx;
                                                        if (!ctxOut) return;

                                                        // Choose tile size by DPR for fewer repeats
                                                        const tile = (this._dpr > 1.25) ? 512 : 256;
                                                        if (this._rain.pattern && this._rain.size === tile) return;

                                                        const c = this._makeOffscreenCanvas(tile, tile);
                                                        const g = c.getContext('2d', { alpha: true });
                                                        if (!g) return;

                                                        // draw rain streaks onto tile (one-time cost)
                                                        g.setTransform(1, 0, 0, 1, 0, 0);
                                                        g.clearRect(0, 0, tile, tile);

                                                        g.lineCap = 'round';
                                                        g.lineJoin = 'round';

                                                        const drops = Math.round((tile * tile) / 2600); // density knob (higher = denser)
                                                        const angle = 12 * Math.PI / 180;
                                                        const sx = Math.sin(angle);
                                                        const cy = Math.cos(angle);

                                                        // two passes: thin + thick for variation
                                                        for (let pass = 0; pass < 2; pass++) {
                                                            g.lineWidth = pass === 0 ? 1 : 2;
                                                            g.strokeStyle = pass === 0 ? 'rgba(180,220,255,0.55)' : 'rgba(180,220,255,0.35)';

                                                            const n = pass === 0 ? drops : Math.round(drops * 0.35);
                                                            for (let i = 0; i < n; i++) {
                                                                const x = this._rand01() * tile;
                                                                const y = this._rand01() * tile;

                                                                const len = (8 + this._rand01() * 22) * (pass === 0 ? 1 : 1.2);
                                                                const dx = sx * len;
                                                                const dy = cy * len;

                                                                const a = pass === 0
                                                                    ? (0.10 + this._rand01() * 0.22)
                                                                    : (0.06 + this._rand01() * 0.16);

                                                                g.globalAlpha = a;
                                                                g.beginPath();
                                                                g.moveTo(x, y);
                                                                g.lineTo(x + dx, y + dy);
                                                                g.stroke();
                                                            }
                                                        }

                                                        g.globalAlpha = 1;

                                                        // pattern is tied to output ctx
                                                        const p = ctxOut.createPattern(c, 'repeat');
                                                        if (!p) return;

                                                        this._rain.tile = c;
                                                        this._rain.ctx = g;
                                                        this._rain.pattern = p;
                                                        this._rain.size = tile;
                                                        this._rain.ox = 0;
                                                        this._rain.oy = 0;
                                                    }

                                                    _ensureSnowPattern() {
                                                        const ctxOut = this.ctx;
                                                        if (!ctxOut) return;

                                                        const tile = (this._dpr > 1.25) ? 384 : 256;
                                                        if (this._snow.pattern && this._snow.size === tile) return;

                                                        const c = this._makeOffscreenCanvas(tile, tile);
                                                        const g = c.getContext('2d', { alpha: true });
                                                        if (!g) return;

                                                        g.setTransform(1, 0, 0, 1, 0, 0);
                                                        g.clearRect(0, 0, tile, tile);

                                                        const flakes = Math.round((tile * tile) / 5200);
                                                        g.fillStyle = 'rgba(255,255,255,0.9)';
                                                        for (let i = 0; i < flakes; i++) {
                                                            const x = this._rand01() * tile;
                                                            const y = this._rand01() * tile;
                                                            const r = 0.8 + this._rand01() * 1.8;
                                                            const a = 0.10 + this._rand01() * 0.35;

                                                            g.globalAlpha = a;
                                                            g.beginPath();
                                                            g.arc(x, y, r, 0, Math.PI * 2);
                                                            g.fill();
                                                        }
                                                        g.globalAlpha = 1;

                                                        const p = ctxOut.createPattern(c, 'repeat');
                                                        if (!p) return;

                                                        this._snow.tile = c;
                                                        this._snow.ctx = g;
                                                        this._snow.pattern = p;
                                                        this._snow.size = tile;
                                                        this._snow.ox = 0;
                                                        this._snow.oy = 0;
                                                    }

                                                    drawRain(intensity, dtMs, isThunder) {
                                                        if (!this.ctx) return;
                                                        this._ensureRainPattern();
                                                        if (!this._rain.pattern) return;

                                                        const ctx = this.ctx;
                                                        const w = this._wPx, h = this._hPx;
                                                        const tile = this._rain.size | 0;

                                                        // Speed in px/s, scaled by DPR for consistent look
                                                        const base = (isThunder ? 1400 : 1100) * this._dpr;
                                                        const speed = base * (0.55 + 0.85 * Math.min(1, Math.max(0, intensity)));

                                                        const dt = (dtMs || 0) / 1000;
                                                        // scroll diagonally to match streak angle
                                                        this._rain.oy = (this._rain.oy + speed * dt) % tile;
                                                        this._rain.ox = (this._rain.ox + speed * 0.18 * dt) % tile;

                                                        const ox = this._rain.ox;
                                                        const oy = this._rain.oy;

                                                        // Density & alpha: draw one or two layers (still just 1–2 fillRect calls)
                                                        const aBase = (0.10 + 0.28 * intensity) * (isThunder ? 1.10 : 1.0);

                                                        ctx.globalCompositeOperation = 'source-over';
                                                        ctx.fillStyle = this._rain.pattern;

                                                        // Far layer (subtle)
                                                        ctx.globalAlpha = aBase * 0.55;
                                                        ctx.setTransform(1, 0, 0, 1, -ox * 0.65, -oy * 0.65);
                                                        ctx.fillRect(0, 0, w + tile, h + tile);

                                                        // Near layer
                                                        ctx.globalAlpha = aBase;
                                                        ctx.setTransform(1, 0, 0, 1, -ox, -oy);
                                                        ctx.fillRect(0, 0, w + tile, h + tile);

                                                        // Reset
                                                        ctx.setTransform(1, 0, 0, 1, 0, 0);
                                                        ctx.globalAlpha = 1;
                                                    }

                                                    drawSnow(intensity, dtMs) {
                                                        if (!this.ctx) return;
                                                        this._ensureSnowPattern();
                                                        if (!this._snow.pattern) return;

                                                        const ctx = this.ctx;
                                                        const w = this._wPx, h = this._hPx;
                                                        const tile = this._snow.size | 0;

                                                        const dt = (dtMs || 0) / 1000;

                                                        // Slow fall + gentle drift
                                                        const fall = (180 + 240 * intensity) * this._dpr;
                                                        const drift = (40 + 80 * intensity) * this._dpr;

                                                        this._snow.oy = (this._snow.oy + fall * dt) % tile;
                                                        this._snow.ox = (this._snow.ox + drift * dt) % tile;

                                                        const ox = this._snow.ox;
                                                        const oy = this._snow.oy;

                                                        const aBase = 0.08 + 0.22 * intensity;

                                                        ctx.globalCompositeOperation = 'source-over';
                                                        ctx.fillStyle = this._snow.pattern;

                                                        // Far layer (less alpha, slower)
                                                        ctx.globalAlpha = aBase * 0.50;
                                                        ctx.setTransform(1, 0, 0, 1, -ox * 0.55, -oy * 0.55);
                                                        ctx.fillRect(0, 0, w + tile, h + tile);

                                                        // Near layer
                                                        ctx.globalAlpha = aBase;
                                                        ctx.setTransform(1, 0, 0, 1, -ox, -oy);
                                                        ctx.fillRect(0, 0, w + tile, h + tile);

                                                        ctx.setTransform(1, 0, 0, 1, 0, 0);
                                                        ctx.globalAlpha = 1;
                                                    }

                                                    _ensureFlashGradient() {
                                                        const ctx = this.ctx;
                                                        if (!ctx) return;

                                                        const w = this._wPx | 0;
                                                        const h = this._hPx | 0;

                                                        if (this._flash.grad && this._flash.w === w && this._flash.h === h) return;

                                                        const cx = w * 0.5;
                                                        const cy = h * 0.45;
                                                        const r0 = Math.min(w, h) * 0.06;
                                                        const r1 = Math.max(w, h) * 0.95;

                                                        const g = ctx.createRadialGradient(cx, cy, r0, cx, cy, r1);
                                                        g.addColorStop(0, 'rgba(255,255,255,1)');
                                                        g.addColorStop(1, 'rgba(255,255,255,0)');

                                                        this._flash.grad = g;
                                                        this._flash.w = w;
                                                        this._flash.h = h;
                                                    }

                                                    _spawnBolt() {
                                                        const w = this._wPx | 0;
                                                        const h = this._hPx | 0;
                                                        if (w <= 0 || h <= 0) return;

                                                        const segs = 18;
                                                        if (!this._bolt.pts || this._bolt.pts.length !== segs * 2) {
                                                            this._bolt.pts = new Float32Array(segs * 2);
                                                        }

                                                        let x = w * (0.22 + this._rand01() * 0.56);
                                                        let y = -h * 0.05;
                                                        const stepY = (h * 1.08) / (segs - 1);
                                                        let amp = w * 0.10;

                                                        const pts = this._bolt.pts;
                                                        for (let i = 0; i < segs; i++) {
                                                            pts[i * 2] = x;
                                                            pts[i * 2 + 1] = y;

                                                            y += stepY;
                                                            x += (this._rand01() - 0.5) * amp;
                                                            amp *= 0.82;
                                                        }

                                                        this._bolt.n = segs;
                                                        this._bolt.maxLife = 120 + (this._rand01() * 80); // ms
                                                        this._bolt.life = this._bolt.maxLife;
                                                    }

                                                    drawLightning(lightning, dtMs) {
                                                        if (!this.ctx) return;
                                                        const ctx = this.ctx;
                                                        const w = this._wPx, h = this._hPx;

                                                        const f = Math.min(1, Math.max(0, Number(lightning) || 0));
                                                        if (f <= 0.001) return;

                                                        // Rising edge: spawn a visible bolt sometimes
                                                        if (f > 0.75 && this._prevLightning <= 0.12) {
                                                            this._spawnBolt();
                                                        }

                                                        // 1) Flash overlay (cheap): 2 fillRect, cached gradient, no string allocations per frame
                                                        this._ensureFlashGradient();

                                                        ctx.globalCompositeOperation = 'screen';

                                                        // Full-screen cool flash
                                                        ctx.globalAlpha = 0.10 + 0.34 * f;
                                                        ctx.fillStyle = 'rgb(210,230,255)';
                                                        ctx.fillRect(0, 0, w, h);

                                                        // Radial highlight
                                                        if (this._flash.grad) {
                                                            ctx.globalAlpha = 0.18 * f;
                                                            ctx.fillStyle = this._flash.grad;
                                                            ctx.fillRect(0, 0, w, h);
                                                        }

                                                        // 2) Bolt (optional, short-lived)
                                                        if (this._bolt && this._bolt.life > 0 && this._bolt.pts && this._bolt.n >= 2) {
                                                            const dt = Math.max(0, Number(dtMs) || 0);
                                                            this._bolt.life = Math.max(0, this._bolt.life - dt);

                                                            const life01 = this._bolt.maxLife > 0 ? (this._bolt.life / this._bolt.maxLife) : 0;
                                                            if (life01 > 0.001) {
                                                                const pts = this._bolt.pts;
                                                                const n = this._bolt.n;

                                                                ctx.lineCap = 'round';
                                                                ctx.lineJoin = 'round';

                                                                ctx.beginPath();
                                                                ctx.moveTo(pts[0], pts[1]);
                                                                for (let i = 1; i < n; i++) {
                                                                    const j = i * 2;
                                                                    ctx.lineTo(pts[j], pts[j + 1]);
                                                                }

                                                                const s = (this._dpr || 1);

                                                                // Outer glow-ish stroke (no shadowBlur to keep it cheap)
                                                                ctx.globalAlpha = 0.10 * f * life01;
                                                                ctx.strokeStyle = 'rgb(140,190,255)';
                                                                ctx.lineWidth = 5.5 * s;
                                                                ctx.stroke();

                                                                // Core stroke
                                                                ctx.globalAlpha = 0.70 * f * life01;
                                                                ctx.strokeStyle = 'rgb(255,255,255)';
                                                                ctx.lineWidth = 1.8 * s;
                                                                ctx.stroke();
                                                            }
                                                        }

                                                        // reset minimal states
                                                        ctx.globalAlpha = 1;
                                                        ctx.globalCompositeOperation = 'source-over';
                                                    }

                                                    render(weather, renderer) {
                                                        if (!this.ctx || !this.canvas) return;

                                                        // Respect reduced-motion: hide & clear once
                                                        const reduced = !!(document.documentElement && document.documentElement.classList.contains('reduced-motion'));
                                                        if (reduced) {
                                                            if (this._hadFx) {
                                                                this.ctx.setTransform(1, 0, 0, 1, 0, 0);
                                                                this.ctx.clearRect(0, 0, this._wPx || this.canvas.width, this._hPx || this.canvas.height);
                                                                this._hadFx = false;
                                                            }
                                                            return;
                                                        }

                                                        this.resizeLike(renderer);

                                                        const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
                                                        let dtMs = now - (this._lastNow || now);
                                                        if (!Number.isFinite(dtMs)) dtMs = 0;
                                                        if (dtMs < 0) dtMs = 0;
                                                        if (dtMs > 200) dtMs = 200;
                                                        this._lastNow = now;

                                                        const w = weather || {};
                                                        const type = (w.type || 'clear').toString();
                                                        const intensity = Number(w.intensity) || 0;
                                                        const lightning = Number(w.lightning) || 0;

                                                        // If nothing to draw, clear once then stop touching the canvas (saves fill-rate)
                                                        if (intensity <= 0.001 && lightning <= 0.001) {
                                                            if (this._hadFx) {
                                                                this.ctx.setTransform(1, 0, 0, 1, 0, 0);
                                                                this.ctx.clearRect(0, 0, this._wPx, this._hPx);
                                                                this._hadFx = false;
                                                            }
                                                            this._prevLightning = lightning;
                                                            return;
                                                        }

                                                        this._hadFx = true;

                                                        // Clear overlay each frame when active (transparent canvas)
                                                        const ctx = this.ctx;
                                                        ctx.setTransform(1, 0, 0, 1, 0, 0);
                                                        ctx.clearRect(0, 0, this._wPx, this._hPx);

                                                        if ((type === 'rain' || type === 'thunder') && intensity > 0.01) {
                                                            this.drawRain(intensity, dtMs, type === 'thunder');
                                                        } else if (type === 'snow' && intensity > 0.01) {
                                                            this.drawSnow(intensity, dtMs);
                                                        }

                                                        if (lightning > 0.001) {
                                                            this.drawLightning(lightning, dtMs);
                                                        } else if (this._bolt && this._bolt.life > 0) {
                                                            // Let bolt fade out naturally even if lightning param drops fast
                                                            this.drawLightning(Math.max(0, this._prevLightning * 0.8), dtMs);
                                                        }

                                                        this._prevLightning = lightning;
                                                    }
                                                }

                                                TU.WeatherCanvasFX = WeatherCanvasFX;

                                                // ───────────────────────── AmbientParticles: fix missing container + skip rain/snow DOM particles (we draw on canvas)
                                                const AP = TU.AmbientParticles;
                                                if (AP && AP.prototype && !AP.prototype.__weatherCanvasFxInstalled) {
                                                    AP.prototype.__weatherCanvasFxInstalled = true;
                                                    const _oldUpdate = AP.prototype.update;

                                                    AP.prototype.update = function (timeOfDay, weather) {
                                                        // Hotfix: Game 构造时没传 containerId，导致 container 为 null
                                                        if (!this.container) this.container = document.getElementById('ambient-particles');
                                                        if (!this.container) return;

                                                        const w = weather || {};
                                                        const t = w.type;
                                                        const it = Number(w.intensity) || 0;

                                                        // rain/snow/thunder：改为 canvas 绘制，DOM 粒子直接关闭，避免大量节点/动画导致卡顿 + GC
                                                        if ((t === 'rain' || t === 'snow' || t === 'thunder') && it > 0.05) {
                                                            if (this.mode !== 'none' || (this.particles && this.particles.length)) {
                                                                try { this._clearAll(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            }
                                                            this.mode = 'none';
                                                            return;
                                                        }

                                                        return _oldUpdate.call(this, timeOfDay, weather);
                                                    };
                                                }

                                                // ───────────────────────── Weather color grading: move rain/snow tone into Canvas PostFX tint (offscreen pipeline)
                                                // We keep the original weather system, but override the post tint params after its update.
                                                if (Game && Game.prototype && !Game.prototype.__weatherCanvasFxPostTint) {
                                                    Game.prototype.__weatherCanvasFxPostTint = true;
                                                    const _oldWeather = Game.prototype._updateWeather;

                                                    if (typeof _oldWeather === 'function') {
                                                        Game.prototype._updateWeather = function (dtMs) {
                                                            _oldWeather.call(this, dtMs);

                                                            const w = this.weather || {};
                                                            const fx = window.TU_WEATHER_FX || (window.TU_WEATHER_FX = {});

                                                            // Only override for rain/snow (thunder/bloodmoon already managed by the original patch)
                                                            if (w && w.intensity > 0.06) {
                                                                if (w.type === 'rain') {
                                                                    // Slight cool/dim, like wet weather; multiply darkens and shifts
                                                                    fx.postMode = 'multiply';
                                                                    fx.postR = 110;
                                                                    fx.postG = 125;
                                                                    fx.postB = 155;
                                                                    fx.postA = Math.min(0.22, 0.05 + 0.14 * w.intensity);
                                                                } else if (w.type === 'snow') {
                                                                    // Slight cool brightening; screen lightens gently
                                                                    fx.postMode = 'screen';
                                                                    fx.postR = 210;
                                                                    fx.postG = 228;
                                                                    fx.postB = 255;
                                                                    fx.postA = Math.min(0.20, 0.04 + 0.12 * w.intensity);
                                                                }
                                                            }
                                                        };
                                                    }
                                                }

                                                // ───────────────────────── Renderer: optimize weather tint + lightning flash overlay to reduce allocations & state churn
                                                if (Renderer && Renderer.prototype && !Renderer.prototype.__weatherPostTintOptimizedV2) {
                                                    Renderer.prototype.__weatherPostTintOptimizedV2 = true;

                                                    const prev = Renderer.prototype.applyPostFX;

                                                    Renderer.prototype.applyPostFX = function (time, depth01, reducedMotion) {
                                                        // Respect postFxMode like original wrapper
                                                        const gs = (window.GAME_SETTINGS || {});
                                                        let mode = (typeof gs.__postFxModeEffective === 'number') ? gs.__postFxModeEffective : Number(gs.postFxMode);
                                                        if (!Number.isFinite(mode)) mode = 2;

                                                        const fx = window.TU_WEATHER_FX;
                                                        let a = 0, lightning = 0, r = 0, g = 0, b = 0, comp = 'source-over';

                                                        if (fx) {
                                                            a = Number(fx.postA) || 0;
                                                            lightning = Number(fx.lightning) || 0;
                                                            r = (fx.postR | 0) & 255;
                                                            g = (fx.postG | 0) & 255;
                                                            b = (fx.postB | 0) & 255;
                                                            comp = fx.postMode || 'source-over';
                                                        }

                                                        // Temporarily disable the older weather wrapper (so we don't double-apply)
                                                        let restoreA = null, restoreL = null;
                                                        if (fx && (a > 0.001 || lightning > 0.001)) {
                                                            restoreA = fx.postA;
                                                            restoreL = fx.lightning;
                                                            fx.postA = 0;
                                                            fx.lightning = 0;
                                                        }

                                                        // Run original postFX pipeline
                                                        if (prev) prev.call(this, time, depth01, reducedMotion);

                                                        // Restore fx params for the rest of the game
                                                        if (fx && restoreA !== null) {
                                                            fx.postA = restoreA;
                                                            fx.lightning = restoreL;
                                                        }

                                                        // If postFx is off, keep behavior consistent (no extra tint)
                                                        if (mode <= 0) return;

                                                        if (a <= 0.001 && lightning <= 0.001) return;

                                                        const ctx = this.ctx;
                                                        const canvas = this.canvas;
                                                        if (!ctx || !canvas) return;

                                                        const wPx = canvas.width | 0;
                                                        const hPx = canvas.height | 0;

                                                        // Cache to avoid per-frame string/gradient allocations
                                                        const cache = this._weatherPostCache || (this._weatherPostCache = {});
                                                        if (cache.w !== wPx || cache.h !== hPx) {
                                                            cache.w = wPx; cache.h = hPx;

                                                            // lightning radial gradient (alpha handled via globalAlpha)
                                                            const cx = wPx * 0.5;
                                                            const cy = hPx * 0.45;
                                                            const r0 = Math.min(wPx, hPx) * 0.06;
                                                            const r1 = Math.max(wPx, hPx) * 0.95;
                                                            const lg = ctx.createRadialGradient(cx, cy, r0, cx, cy, r1);
                                                            lg.addColorStop(0, 'rgba(255,255,255,1)');
                                                            lg.addColorStop(1, 'rgba(255,255,255,0)');
                                                            cache.lg = lg;
                                                        }

                                                        // tint color string cache
                                                        if (cache.r !== r || cache.g !== g || cache.b !== b) {
                                                            cache.r = r; cache.g = g; cache.b = b;
                                                            cache.tintRGB = `rgb(${r},${g},${b})`;
                                                        }

                                                        ctx.save();
                                                        ctx.setTransform(1, 0, 0, 1, 0, 0);

                                                        // 1) Color tint overlay (use globalAlpha + rgb() to avoid rgba() string churn)
                                                        if (a > 0.001) {
                                                            ctx.globalCompositeOperation = comp;
                                                            ctx.globalAlpha = a;
                                                            ctx.fillStyle = cache.tintRGB || 'rgb(0,0,0)';
                                                            ctx.fillRect(0, 0, wPx, hPx);
                                                        }

                                                        // 2) Lightning flash (screen + cached gradient)
                                                        if (lightning > 0.001) {
                                                            const f = Math.min(1, Math.max(0, lightning));

                                                            ctx.globalCompositeOperation = 'screen';

                                                            // Fullscreen flash
                                                            ctx.globalAlpha = 0.10 + 0.34 * f;
                                                            ctx.fillStyle = 'rgb(210,230,255)';
                                                            ctx.fillRect(0, 0, wPx, hPx);

                                                            // Radial highlight
                                                            if (cache.lg) {
                                                                ctx.globalAlpha = 0.18 * f;
                                                                ctx.fillStyle = cache.lg;
                                                                ctx.fillRect(0, 0, wPx, hPx);
                                                            }
                                                        }

                                                        // Reset
                                                        ctx.globalAlpha = 1;
                                                        ctx.globalCompositeOperation = 'source-over';
                                                        try { ctx.imageSmoothingEnabled = false; } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        ctx.restore();
                                                    };
                                                }

                                                // ───────────────────────── Game.render: draw weather overlay after main render/postFX (keeps rain cheap, avoids DOM particles)
                                                if (Game && Game.prototype && !Game.prototype.__weatherCanvasFxRenderInstalled) {
                                                    Game.prototype.__weatherCanvasFxRenderInstalled = true;

                                                    const _oldRender = Game.prototype.render;

                                                    Game.prototype.render = function () {
                                                        _oldRender.call(this);

                                                        // Lazy init overlay
                                                        if (!this._weatherCanvasFx) {
                                                            try {
                                                                const c = ensureWeatherCanvas();
                                                                this._weatherCanvasFx = new TU.WeatherCanvasFX(c);
                                                            } catch (_) {
                                                                this._weatherCanvasFx = null;
                                                            }
                                                        }

                                                        if (!this._weatherCanvasFx) return;

                                                        // Render overlay
                                                        try {
                                                            this._weatherCanvasFx.render(this.weather, this.renderer);

                                                            try {
                                                                const __c = this._weatherCanvasFx && this._weatherCanvasFx.canvas;
                                                                const __r = this.renderer;
                                                                if (__c && __r && __r.ctx) __r.ctx.drawImage(__c, 0, 0, __r.w, __r.h);
                                                            } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    };
                                                }
                                            }
                                        }); try { __p && __p.apply && __p.apply(); } catch (e) { console.warn('[TU merge] patch apply failed', __p && __p.id, e); }
                                    })();
                                })();

// ════════════════ Next Script Block ════════════════

                                (() => {
                                    const TU = window.TU || {};
                                    (function () {
                                        const __p = ({
                                            id: 'tu_experience_optimizations_v3',
                                            order: 70,
                                            description: "体验优化（v3）",
                                            apply: () => {
                                                const TU = window.TU || {};
                                                const Game = TU.Game;
                                                const InputManager = TU.InputManager;
                                                const AudioManager = TU.AudioManager;

                                                // ───────────────────────── 1) Dispatch tu:gameReady after init completes ─────────────────────────
                                                if (Game && Game.prototype && !Game.prototype.__tuGameReadyEvent) {
                                                    Game.prototype.__tuGameReadyEvent = true;
                                                    const _init = Game.prototype.init;
                                                    if (typeof _init === 'function') {
                                                        Game.prototype.init = async function (...args) {
                                                            const r = await _init.apply(this, args);
                                                            try {
                                                                document.dispatchEvent(new CustomEvent('tu:gameReady', { detail: { game: this } }));
                                                            } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            return r;
                                                        };
                                                    }
                                                }

                                                // ───────────────────────── 2) Input safety + mouse wheel hotbar (desktop QoL) ─────────────────────────
                                                if (InputManager && InputManager.prototype && !InputManager.prototype.__tuInputSafety) {
                                                    InputManager.prototype.__tuInputSafety = true;
                                                    const _bind = InputManager.prototype.bind;

                                                    InputManager.prototype.bind = function (...args) {
                                                        if (typeof _bind === 'function') _bind.apply(this, args);

                                                        if (this.__tuExtraBound) return;
                                                        this.__tuExtraBound = true;

                                                        const game = this.game;

                                                        const resetKeys = () => {
                                                            if (!game || !game.input) return;
                                                            game.input.left = false;
                                                            game.input.right = false;
                                                            game.input.jump = false;
                                                            game.input.sprint = false;
                                                        };
                                                        const resetMouseButtons = () => {
                                                            if (!game || !game.input) return;
                                                            game.input.mouseLeft = false;
                                                            game.input.mouseRight = false;
                                                        };
                                                        const resetAll = () => { resetKeys(); resetMouseButtons(); };

                                                        // Window blur/tab switch: avoid “stuck key/button”
                                                        window.addEventListener('blur', resetAll, { passive: true });
                                                        document.addEventListener('visibilitychange', () => { if (document.hidden) resetAll(); }, { passive: true });

                                                        // Mouse leaves canvas: clear mouse buttons to avoid “stuck mining/placing”
                                                        if (game && game.canvas) {
                                                            game.canvas.addEventListener('mouseleave', resetMouseButtons, { passive: true });
                                                        }
                                                        // Mouse up anywhere: clear buttons even if released outside canvas
                                                        window.addEventListener('mouseup', resetMouseButtons, { passive: true });

                                                        // Mouse wheel: switch hotbar slot (1..9)
                                                        const onWheel = (e) => {
                                                            if (e.ctrlKey) return; // allow browser zoom / trackpad pinch
                                                            const g = game || window.__GAME_INSTANCE__;
                                                            if (!g || !g.ui || !g.player) return;

                                                            // If UI modal open, do nothing
                                                            const modal = (g.inventoryUI && g.inventoryUI.isOpen) ||
                                                                (g.crafting && g.crafting.isOpen) ||
                                                                g.paused || g._inputBlocked;
                                                            if (modal) return;

                                                            const dx = Number(e.deltaX) || 0;
                                                            const dy = Number(e.deltaY) || 0;
                                                            const delta = (Math.abs(dy) >= Math.abs(dx)) ? dy : dx;

                                                            // Ignore tiny noise
                                                            if (!delta || Math.abs(delta) < 1) return;

                                                            e.preventDefault();

                                                            const dir = delta > 0 ? 1 : -1;
                                                            const size = 9;

                                                            const cur = (Number.isFinite(g.player.selectedSlot) ? g.player.selectedSlot : 0) | 0;
                                                            const next = (cur + dir + size) % size;
                                                            try { g.ui.selectSlot(next); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        };

                                                        if (game && game.canvas && !game.canvas.__tuWheelBound) {
                                                            game.canvas.__tuWheelBound = true;
                                                            game.canvas.addEventListener('wheel', onWheel, { passive: false });
                                                        }
                                                    };
                                                }

                                                // ───────────────────────── 3) Low-power CSS: reduce expensive UI effects ─────────────────────────
                                                const ensureLowPowerCSS = () => {
                                                    if (document.getElementById('tu-low-power-css')) return;
                                                    const style = document.createElement('style');
                                                    style.id = 'tu-low-power-css';
                                                    style.textContent = `
            /* Low power mode: reduce expensive backdrop-filter / shadows / animations */
            html.low-power *, html.low-power *::before, html.low-power *::after {
              backdrop-filter: none !important;
              -webkit-backdrop-filter: none !important;
              box-shadow: none !important;
              text-shadow: none !important;
            }
            html.low-power .shimmer,
            html.low-power .pulse,
            html.low-power .sparkle,
            html.low-power .floating,
            html.low-power .glow {
              animation: none !important;
            }
            html.low-power #ambient-particles {
              opacity: 0.5 !important;
              filter: none !important;
            }
          `;
                                                    document.head.appendChild(style);
                                                };

                                                if (Game && Game.prototype && !Game.prototype.__tuLowPowerCssHook) {
                                                    Game.prototype.__tuLowPowerCssHook = true;
                                                    ensureLowPowerCSS();

                                                    const _setQuality = Game.prototype._setQuality;
                                                    if (typeof _setQuality === 'function') {
                                                        Game.prototype._setQuality = function (level) {
                                                            const r = _setQuality.call(this, level);
                                                            try {
                                                                document.documentElement.classList.toggle('low-power', level === 'low');
                                                            } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            return r;
                                                        };
                                                    }
                                                }

                                                // ───────────────────────── 4) Weather ambience audio: enable flag fix + suspend on hidden ─────────────────────────
                                                if (AudioManager && AudioManager.prototype && !AudioManager.prototype.__tuAudioVisPatch) {
                                                    AudioManager.prototype.__tuAudioVisPatch = true;

                                                    // Fix: updateWeatherAmbience uses this.enabled, but base AudioManager doesn't define it
                                                    if (typeof AudioManager.prototype.updateWeatherAmbience === 'function') {
                                                        const _ua = AudioManager.prototype.updateWeatherAmbience;
                                                        AudioManager.prototype.updateWeatherAmbience = function (dtMs, weather) {
                                                            if (typeof this.enabled === 'undefined') this.enabled = true;
                                                            return _ua.call(this, dtMs, weather);
                                                        };
                                                    }

                                                    // Battery saver: suspend audio context when hidden
                                                    const suspendAudio = () => {
                                                        const g = window.__GAME_INSTANCE__;
                                                        const audio = g && g.audio;
                                                        const ctx = audio && audio.ctx;
                                                        if (!ctx) return;
                                                        try { if (ctx.state === 'running') ctx.suspend().catch(() => { }); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    };
                                                    const resumeAudio = () => {
                                                        const g = window.__GAME_INSTANCE__;
                                                        const audio = g && g.audio;
                                                        const ctx = audio && audio.ctx;
                                                        if (!ctx) return;
                                                        try { if (ctx.state === 'suspended') ctx.resume().catch(() => { }); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    };

                                                    document.addEventListener('visibilitychange', () => {
                                                        if (document.hidden) suspendAudio();
                                                        else resumeAudio();
                                                    }, { passive: true });

                                                    // pagehide: always suspend (best-effort)
                                                    window.addEventListener('pagehide', suspendAudio, { passive: true });
                                                }
                                            }
                                        }); try { __p && __p.apply && __p.apply(); } catch (e) { console.warn('[TU merge] patch apply failed', __p && __p.id, e); }
                                    })();
                                })();

// ════════════════ Next Script Block ════════════════

                                (() => {
                                    const TU = window.TU || {};
                                    const IDS = TU.LOGIC_BLOCKS || {};
                                    const Dim = window.DroppedItemManager || TU.DroppedItemManager;
                                    if (!Dim || !Dim.prototype || Dim.prototype.__logicDropNormalizeV9) return;
                                    Dim.prototype.__logicDropNormalizeV9 = true;

                                    const prev = Dim.prototype.spawn;
                                    if (typeof prev !== 'function') return;
                                    Dim.prototype.spawn = function (x, y, blockId, count) {
                                        try {
                                            if (blockId === IDS.WIRE_ON) blockId = IDS.WIRE_OFF;
                                            if (blockId === IDS.SWITCH_ON) blockId = IDS.SWITCH_OFF;
                                            if (blockId === IDS.LAMP_ON) blockId = IDS.LAMP_OFF;
                                            if (blockId === IDS.PLATE_ON) blockId = IDS.PLATE_OFF;
                                        } catch { }
                                        return prev.call(this, x, y, blockId, count);
                                    };
                                })();

// ════════════════ Next Script Block ════════════════

                                (() => {
                                    const TU = window.TU || {};
                                    (function () {
                                        const __p = ({
                                            id: 'tu_weather_rain_visible_fix_v1',
                                            order: 90,
                                            description: "雨滴可见性修复（v1）",
                                            apply: () => {
                                                'use strict';
                                                const TU = window.TU || {};
                                                const W = TU.WeatherCanvasFX;
                                                if (!W || !W.prototype) return;
                                                if ((window.TU && window.TU.PatchManager) ? !window.TU.PatchManager.once('tu_weather_rain_visible_fix_v1', null) : W.prototype.__tu_weather_rain_visible_fix_v1) return;

                                                // 1) Ensure the weather overlay canvas is NOT hidden (some builds hid it under reduced-motion)
                                                try {
                                                    const st = document.createElement('style');
                                                    st.setAttribute('data-tu-patch', 'tu_weather_rain_visible_fix_v1');
                                                    st.textContent = `
            #weatherfx{ display:block !important; opacity:1 !important; }
            .reduced-motion #weatherfx{ display:block !important; opacity:1 !important; }
          `;
                                                    document.head && document.head.appendChild(st);
                                                } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                // Helper: get 2D ctx with maximum compatibility (some browsers return null when passing options)
                                                function get2dCtx(canvas) {
                                                    if (!canvas || !canvas.getContext) return null;
                                                    try {
                                                        return canvas.getContext('2d', { alpha: true }) || canvas.getContext('2d', { willReadFrequently: true });
                                                    } catch (e) {
                                                        try { return canvas.getContext('2d', { willReadFrequently: true }); } catch (_) { return null; }
                                                    }
                                                }

                                                // 2) Ensure WeatherCanvasFX always has a valid ctx (fallback to getContext('2d', { willReadFrequently: true }) without options)
                                                if (!W.prototype._ensure2d) {
                                                    W.prototype._ensure2d = function () {
                                                        if (this.ctx) return true;
                                                        this.ctx = get2dCtx(this.canvas);
                                                        if (this.ctx) {
                                                            try { this.ctx.imageSmoothingEnabled = false; } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        }
                                                        return !!this.ctx;
                                                    };
                                                }

                                                // 3) More robust pattern builders (use ctx fallback on OffscreenCanvas / old WebViews)
                                                const _mk = (typeof W.prototype._makeOffscreenCanvas === 'function')
                                                    ? W.prototype._makeOffscreenCanvas
                                                    : function (w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

                                                W.prototype._ensureRainPattern = function () {
                                                    if (!this._ensure2d || !this._ensure2d()) return;
                                                    const ctxOut = this.ctx;
                                                    if (!ctxOut) return;

                                                    const tile = (this._dpr > 1.25) ? 512 : 256;
                                                    if (this._rain && this._rain.pattern && this._rain.size === tile) return;

                                                    const c = _mk.call(this, tile, tile);
                                                    const g = get2dCtx(c);
                                                    if (!g) return;

                                                    g.setTransform(1, 0, 0, 1, 0, 0);
                                                    g.clearRect(0, 0, tile, tile);

                                                    // Draw diagonal rain streaks (one-time cost)
                                                    const rand = (typeof this._rand01 === 'function') ? () => this._rand01() : () => Math.random();
                                                    const count = Math.max(220, (tile === 512 ? 420 : 260));
                                                    g.lineCap = 'round';

                                                    for (let i = 0; i < count; i++) {
                                                        const x = rand() * tile;
                                                        const y = rand() * tile;
                                                        const len = 18 + rand() * 46;
                                                        const lw = 0.55 + rand() * 0.95;

                                                        // Around 78deg (down-right)
                                                        const ang = (Math.PI / 180) * (74 + rand() * 10);
                                                        const dx = Math.cos(ang) * len;
                                                        const dy = Math.sin(ang) * len;

                                                        const grad = g.createLinearGradient(x, y, x + dx, y + dy);
                                                        grad.addColorStop(0.00, 'rgba(180,220,255,0.00)');
                                                        grad.addColorStop(0.55, 'rgba(180,220,255,0.20)');
                                                        grad.addColorStop(1.00, 'rgba(180,220,255,0.85)');

                                                        g.strokeStyle = grad;
                                                        g.lineWidth = lw;
                                                        g.beginPath();
                                                        g.moveTo(x, y);
                                                        g.lineTo(x + dx, y + dy);
                                                        g.stroke();
                                                    }

                                                    let p = null;
                                                    try { p = ctxOut.createPattern(c, 'repeat'); } catch (_) { p = null; }
                                                    if (!p) return;

                                                    this._rain = this._rain || { tile: null, ctx: null, pattern: null, size: 0, ox: 0, oy: 0 };
                                                    this._rain.tile = c;
                                                    this._rain.ctx = g;
                                                    this._rain.pattern = p;
                                                    this._rain.size = tile;
                                                    this._rain.ox = 0;
                                                    this._rain.oy = 0;
                                                };

                                                W.prototype._ensureSnowPattern = function () {
                                                    if (!this._ensure2d || !this._ensure2d()) return;
                                                    const ctxOut = this.ctx;
                                                    if (!ctxOut) return;

                                                    const tile = (this._dpr > 1.25) ? 512 : 256;
                                                    if (this._snow && this._snow.pattern && this._snow.size === tile) return;

                                                    const c = _mk.call(this, tile, tile);
                                                    const g = get2dCtx(c);
                                                    if (!g) return;

                                                    g.setTransform(1, 0, 0, 1, 0, 0);
                                                    g.clearRect(0, 0, tile, tile);

                                                    const rand = (typeof this._rand01 === 'function') ? () => this._rand01() : () => Math.random();
                                                    const count = Math.max(160, (tile === 512 ? 320 : 220));

                                                    for (let i = 0; i < count; i++) {
                                                        const x = rand() * tile;
                                                        const y = rand() * tile;
                                                        const r = 0.6 + rand() * 1.8;

                                                        // soft snow dot
                                                        const grad = g.createRadialGradient(x, y, 0, x, y, r);
                                                        grad.addColorStop(0.00, 'rgba(255,255,255,0.85)');
                                                        grad.addColorStop(1.00, 'rgba(255,255,255,0.00)');

                                                        g.fillStyle = grad;
                                                        g.beginPath();
                                                        g.arc(x, y, r, 0, Math.PI * 2);
                                                        g.fill();
                                                    }

                                                    let p = null;
                                                    try { p = ctxOut.createPattern(c, 'repeat'); } catch (_) { p = null; }
                                                    if (!p) return;

                                                    this._snow = this._snow || { tile: null, ctx: null, pattern: null, size: 0, ox: 0, oy: 0 };
                                                    this._snow.tile = c;
                                                    this._snow.ctx = g;
                                                    this._snow.pattern = p;
                                                    this._snow.size = tile;
                                                    this._snow.ox = 0;
                                                    this._snow.oy = 0;
                                                };

                                                // 4) Fallback draw (if pattern creation fails on some devices)
                                                W.prototype._drawRainFallback = function (intensity, dtMs, isThunder) {
                                                    if (!this._ensure2d || !this._ensure2d()) return;
                                                    const ctx = this.ctx;
                                                    if (!ctx) return;

                                                    const w = this._wPx || (this.canvas ? this.canvas.width : 0);
                                                    const h = this._hPx || (this.canvas ? this.canvas.height : 0);
                                                    if (!w || !h) return;

                                                    const rand = (typeof this._rand01 === 'function') ? () => this._rand01() : () => Math.random();
                                                    const dt = (dtMs || 0) / 1000;
                                                    const speed = (isThunder ? 1600 : 1250) * (0.55 + 0.85 * Math.min(1, Math.max(0, intensity))) * (this._dpr || 1);

                                                    // Advance a rolling offset so rain "moves"
                                                    this._rain = this._rain || { ox: 0, oy: 0 };
                                                    this._rain.oy = (this._rain.oy + speed * dt) % (h + 1);
                                                    this._rain.ox = (this._rain.ox + speed * 0.18 * dt) % (w + 1);

                                                    const n = Math.max(60, Math.min(240, (80 + intensity * 220) | 0));
                                                    const alpha = (0.08 + 0.22 * intensity) * (isThunder ? 1.10 : 1.0);

                                                    ctx.save();
                                                    ctx.globalCompositeOperation = 'source-over';
                                                    ctx.globalAlpha = alpha;
                                                    ctx.strokeStyle = 'rgba(190,225,255,0.9)';
                                                    ctx.lineCap = 'round';

                                                    for (let i = 0; i < n; i++) {
                                                        const x = ((rand() * (w + 200)) - 100 + (this._rain.ox || 0)) % (w + 200) - 100;
                                                        const y = ((rand() * (h + 200)) - 100 + (this._rain.oy || 0)) % (h + 200) - 100;

                                                        const len = 10 + rand() * 22;
                                                        const lw = 0.7 + rand() * 1.1;
                                                        const dx = len * 0.30;
                                                        const dy = len * 1.00;

                                                        ctx.lineWidth = lw;
                                                        ctx.beginPath();
                                                        ctx.moveTo(x, y);
                                                        ctx.lineTo(x + dx, y + dy);
                                                        ctx.stroke();
                                                    }
                                                    ctx.restore();
                                                };

                                                W.prototype._drawSnowFallback = function (intensity, dtMs) {
                                                    if (!this._ensure2d || !this._ensure2d()) return;
                                                    const ctx = this.ctx;
                                                    if (!ctx) return;

                                                    const w = this._wPx || (this.canvas ? this.canvas.width : 0);
                                                    const h = this._hPx || (this.canvas ? this.canvas.height : 0);
                                                    if (!w || !h) return;

                                                    const rand = (typeof this._rand01 === 'function') ? () => this._rand01() : () => Math.random();
                                                    const dt = (dtMs || 0) / 1000;

                                                    this._snow = this._snow || { ox: 0, oy: 0 };
                                                    const speed = 280 * (0.35 + 0.8 * Math.min(1, Math.max(0, intensity))) * (this._dpr || 1);
                                                    this._snow.oy = (this._snow.oy + speed * dt) % (h + 1);
                                                    this._snow.ox = (this._snow.ox + speed * 0.12 * dt) % (w + 1);

                                                    const n = Math.max(40, Math.min(180, (60 + intensity * 180) | 0));
                                                    const alpha = 0.10 + 0.25 * intensity;

                                                    ctx.save();
                                                    ctx.globalCompositeOperation = 'source-over';
                                                    ctx.globalAlpha = alpha;
                                                    ctx.fillStyle = 'rgba(255,255,255,0.95)';

                                                    for (let i = 0; i < n; i++) {
                                                        const x = ((rand() * (w + 200)) - 100 + (this._snow.ox || 0)) % (w + 200) - 100;
                                                        const y = ((rand() * (h + 200)) - 100 + (this._snow.oy || 0)) % (h + 200) - 100;
                                                        const r = 0.7 + rand() * 1.9;
                                                        ctx.beginPath();
                                                        ctx.arc(x, y, r, 0, Math.PI * 2);
                                                        ctx.fill();
                                                    }
                                                    ctx.restore();
                                                };

                                                // 5) Wrap drawRain/drawSnow: if the pattern path fails, use fallback so "只有声音没画面" never happens
                                                const _origDrawRain = W.prototype.drawRain;
                                                W.prototype.drawRain = function (intensity, dtMs, isThunder) {
                                                    if (!this._ensure2d || !this._ensure2d()) return;
                                                    try { if (typeof _origDrawRain === 'function') _origDrawRain.call(this, intensity, dtMs, isThunder); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    if (!this._rain || !this._rain.pattern) {
                                                        try { this._drawRainFallback(intensity, dtMs, isThunder); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    }
                                                };

                                                const _origDrawSnow = W.prototype.drawSnow;
                                                W.prototype.drawSnow = function (intensity, dtMs) {
                                                    if (!this._ensure2d || !this._ensure2d()) return;
                                                    try { if (typeof _origDrawSnow === 'function') _origDrawSnow.call(this, intensity, dtMs); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    if (!this._snow || !this._snow.pattern) {
                                                        try { this._drawSnowFallback(intensity, dtMs); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    }
                                                };

                                                // 6) Override render: do NOT early-return just because of reduced-motion; instead render with slower motion.
                                                W.prototype.render = function (weather, renderer) {
                                                    if (!this.canvas) return;
                                                    if (!this._ensure2d || !this._ensure2d()) return;

                                                    const reduced = !!(document.documentElement && document.documentElement.classList.contains('reduced-motion'));
                                                    const motionScale = reduced ? 0.15 : 1.0;
                                                    const densityScale = reduced ? 0.75 : 1.0;

                                                    // Keep size synced to main renderer
                                                    try { this.resizeLike(renderer); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                    const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
                                                    let dtMs = now - (this._lastNow || now);
                                                    if (!Number.isFinite(dtMs)) dtMs = 0;
                                                    if (dtMs < 0) dtMs = 0;
                                                    if (dtMs > 200) dtMs = 200;
                                                    this._lastNow = now;
                                                    dtMs *= motionScale;

                                                    const w = weather || {};
                                                    const type = (w.type || 'clear').toString();
                                                    const intensity = (Number(w.intensity) || 0) * densityScale;
                                                    const lightning = Number(w.lightning) || 0;

                                                    // If nothing to draw, clear once then stop touching the canvas
                                                    if (intensity <= 0.001 && lightning <= 0.001) {
                                                        if (this._hadFx) {
                                                            const ctx = this.ctx;
                                                            ctx.setTransform(1, 0, 0, 1, 0, 0);
                                                            ctx.clearRect(0, 0, (this._wPx || this.canvas.width), (this._hPx || this.canvas.height));
                                                            this._hadFx = false;
                                                        }
                                                        this._prevLightning = lightning;
                                                        return;
                                                    }

                                                    this._hadFx = true;

                                                    const ctx = this.ctx;
                                                    const wPx = this._wPx || this.canvas.width;
                                                    const hPx = this._hPx || this.canvas.height;

                                                    // Clear overlay each frame when active (transparent canvas)
                                                    ctx.setTransform(1, 0, 0, 1, 0, 0);
                                                    ctx.clearRect(0, 0, wPx, hPx);

                                                    if ((type === 'rain' || type === 'thunder') && intensity > 0.01) {
                                                        this.drawRain(intensity, dtMs, type === 'thunder');
                                                    } else if (type === 'snow' && intensity > 0.01) {
                                                        this.drawSnow(intensity, dtMs);
                                                    }

                                                    if (lightning > 0.001) {
                                                        this.drawLightning(lightning, dtMs);
                                                    } else if (this._bolt && this._bolt.life > 0) {
                                                        // Let bolt fade out naturally even if lightning param drops fast
                                                        this.drawLightning(Math.max(0, this._prevLightning * 0.8), dtMs);
                                                    }

                                                    this._prevLightning = lightning;
                                                };
                                            }
                                        }); try { __p && __p.apply && __p.apply(); } catch (e) { console.warn('[TU merge] patch apply failed', __p && __p.id, e); }
                                    })();
                                })();

// ════════════════ Next Script Block ════════════════

                                (() => {
                                    const TU = window.TU || {};
                                    (function () {
                                        const __p = ({
                                            id: 'tu_acid_rain_hazard_v1',
                                            order: 100,
                                            description: "酸雨危害机制（v1）",
                                            apply: () => {
                                                'use strict';
                                                if (window.__TU_ACID_RAIN_HAZARD_V1__) return;
                                                window.__TU_ACID_RAIN_HAZARD_V1__ = true;

                                                const TU = window.TU || {};
                                                const Game = TU.Game;
                                                const Player = TU.Player;
                                                const UIManager = TU.UIManager;
                                                const WeatherCanvasFX = TU.WeatherCanvasFX;

                                                if (!Game || !Game.prototype) return;

                                                const ACID_CHANCE = 0.30;          // 30% chance when rain starts
                                                const ACID_MIN_INTENSITY = 0.06;   // below this, no damage / no strong effects
                                                const SHELTER_CHECK_MS = 120;      // shelter raycast throttling
                                                const DMG_INTERVAL_MIN = 250;      // ms
                                                const DMG_INTERVAL_MAX = 1050;     // ms

                                                // ───────────────────────── CSS & overlay element ─────────────────────────
                                                function ensureStyle() {
                                                    try {
                                                        if (document.getElementById('tu-acid-rain-style')) return;
                                                        const st = document.createElement('style');
                                                        st.id = 'tu-acid-rain-style';
                                                        st.textContent = `
              /* Acid rain damage flash overlay */
              #damage-flash{
                position: fixed;
                inset: 0;
                pointer-events: none;
                z-index: 80; /* above weatherfx (55), below UI (100) */
                opacity: 0;
                background: radial-gradient(circle at 50% 45%,
                  rgba(255, 90, 90, 0.22),
                  rgba(0, 0, 0, 0)
                );
                mix-blend-mode: screen;
              }
              #damage-flash.acid{
                background: radial-gradient(circle at 50% 45%,
                  rgba(0, 255, 140, 0.20),
                  rgba(0, 0, 0, 0)
                );
              }
              #damage-flash.flash{
                animation: tuDamageFlash 0.28s ease-out 1;
              }
              @keyframes tuDamageFlash{
                0%{ opacity: 0; }
                28%{ opacity: 1; }
                100%{ opacity: 0; }
              }

              /* Health bar feedback when taking damage */
              .stat-bar.hurt-acid{
                animation: tuHurtShake 0.28s ease-out 1;
                border-color: rgba(0, 255, 140, 0.55) !important;
                box-shadow: 0 0 0 2px rgba(0, 255, 140, 0.25), var(--shadow);
              }
              .stat-bar.hurt-acid .fill{
                filter: brightness(1.25) saturate(1.35);
              }
              @keyframes tuHurtShake{
                0%{ transform: translateX(0) scale(1); }
                25%{ transform: translateX(-2px) scale(1.06); }
                55%{ transform: translateX(2px) scale(1.04); }
                100%{ transform: translateX(0) scale(1); }
              }
            `;
                                                        document.head && document.head.appendChild(st);
                                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                }

                                                function ensureDamageFlashEl() {
                                                    try {
                                                        let el = document.getElementById('damage-flash');
                                                        if (el) return el;
                                                        el = document.createElement('div');
                                                        el.id = 'damage-flash';
                                                        document.body && document.body.appendChild(el);
                                                        return el;
                                                    } catch (_) {
                                                        return null;
                                                    }
                                                }

                                                ensureStyle();
                                                const damageFlashEl = ensureDamageFlashEl();

                                                // ───────────────────────── UI: flash damage feedback ─────────────────────────
                                                if (UIManager && UIManager.prototype && !UIManager.prototype.flashDamage) {
                                                    UIManager.prototype.flashDamage = function (kind) {
                                                        try {
                                                            const isAcid = (kind === 'acid' || kind === 'acidRain');
                                                            const bar = this.healthFillEl && this.healthFillEl.closest ? this.healthFillEl.closest('.stat-bar') : null;
                                                            if (bar) {
                                                                // restart animation
                                                                bar.classList.remove('hurt-acid');
                                                                if (isAcid) {
                                                                    // force reflow once (only on damage, not per-frame)
                                                                    void bar.offsetWidth;
                                                                    bar.classList.add('hurt-acid');
                                                                }
                                                            }
                                                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    };
                                                }

                                                // ───────────────────────── Player: simple hurt flash (render overlay) ─────────────────────────
                                                if (Player && Player.prototype && !Player.prototype.__tuAcidRainHurtFlash) {
                                                    Player.prototype.__tuAcidRainHurtFlash = true;

                                                    const _update = Player.prototype.update;
                                                    if (typeof _update === 'function') {
                                                        Player.prototype.update = function (input, world, dt) {
                                                            // 防御性参数检查
                                                            if (!world) {
                                                                console.warn('[Player.update] World not provided');
                                                                return;
                                                            }
                                                            if (typeof dt !== 'number' || dt <= 0) {
                                                                console.warn(`[Player.update] Invalid dt: ${dt}`);
                                                                dt = 16.67;
                                                            }

                                                            _update.call(this, input, world, dt);
                                                            const d = Math.min(50, Math.max(0, Number(dt) || 0));
                                                            if (this._hurtFlashMs > 0) {
                                                                this._hurtFlashMs = Math.max(0, this._hurtFlashMs - d);
                                                            }
                                                        };
                                                    }

                                                    const _render = Player.prototype.render;
                                                    if (typeof _render === 'function') {
                                                        Player.prototype.render = function (ctx, cam) {
                                                            _render.call(this, ctx, cam);
                                                            const ms = Number(this._hurtFlashMs) || 0;
                                                            if (ms <= 0 || !ctx || !cam) return;

                                                            const t = Math.min(1, ms / 240);
                                                            const sx = Math.floor(this.x - cam.x);
                                                            const sy = Math.floor(this.y - cam.y);

                                                            ctx.save();
                                                            try { ctx.setTransform(1, 0, 0, 1, 0, 0); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            ctx.globalAlpha = 0.28 * t;
                                                            ctx.globalCompositeOperation = 'screen';
                                                            ctx.fillStyle = (this._hurtKind === 'acid') ? 'rgba(0,255,140,0.75)' : 'rgba(255,90,90,0.75)';
                                                            // slightly larger than hitbox for visibility
                                                            ctx.fillRect(sx - 2, sy - 2, (this.w | 0) + 4, (this.h | 0) + 4);
                                                            ctx.globalAlpha = 1;
                                                            ctx.globalCompositeOperation = 'source-over';
                                                            ctx.restore();
                                                        };
                                                    }
                                                }

                                                // ───────────────────────── WeatherCanvasFX: green rain variant when acid ─────────────────────────
                                                if (WeatherCanvasFX && WeatherCanvasFX.prototype && !WeatherCanvasFX.prototype.__tuAcidRainGreen) {
                                                    WeatherCanvasFX.prototype.__tuAcidRainGreen = true;

                                                    // Helper: robust ctx getter (some browsers dislike passing options)
                                                    function get2dCtx(canvas) {
                                                        if (!canvas || !canvas.getContext) return null;
                                                        try { return canvas.getContext('2d', { alpha: true }) || canvas.getContext('2d', { willReadFrequently: true }); } catch (e) {
                                                            try { return canvas.getContext('2d', { willReadFrequently: true }); } catch (_) { return null; }
                                                        }
                                                    }

                                                    // Ensure acid rain pattern cache slot exists
                                                    function acidSlot(self) {
                                                        if (!self._rainAcid) self._rainAcid = { tile: null, ctx: null, pattern: null, size: 0, ox: 0, oy: 0 };
                                                        return self._rainAcid;
                                                    }

                                                    // Invalidate acid cache on resize (pattern is ctx-bound)
                                                    const _resizeLike = WeatherCanvasFX.prototype.resizeLike;
                                                    if (typeof _resizeLike === 'function') {
                                                        WeatherCanvasFX.prototype.resizeLike = function (renderer) {
                                                            const oldW = this.canvas ? this.canvas.width : 0;
                                                            const oldH = this.canvas ? this.canvas.height : 0;
                                                            _resizeLike.call(this, renderer);
                                                            const nw = this.canvas ? this.canvas.width : 0;
                                                            const nh = this.canvas ? this.canvas.height : 0;
                                                            if (nw !== oldW || nh !== oldH) {
                                                                const s = acidSlot(this);
                                                                s.pattern = null; s.tile = null; s.size = 0; s.ox = 0; s.oy = 0;
                                                            }
                                                        };
                                                    }

                                                    // Build a green rain pattern (same performance profile as normal rain)
                                                    WeatherCanvasFX.prototype._ensureAcidRainPattern = function () {
                                                        // If the fixed patch installed _ensure2d, use it (it also restores ctx on old browsers)
                                                        if (typeof this._ensure2d === 'function') {
                                                            if (!this._ensure2d()) return;
                                                        }
                                                        const ctxOut = this.ctx;
                                                        if (!ctxOut) return;

                                                        const tile = (this._dpr > 1.25) ? 512 : 256;
                                                        const slot = acidSlot(this);
                                                        if (slot.pattern && slot.size === tile) return;

                                                        const mk = (typeof this._makeOffscreenCanvas === 'function')
                                                            ? (w, h) => this._makeOffscreenCanvas(w, h)
                                                            : (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

                                                        const c = mk(tile, tile);
                                                        const g = get2dCtx(c);
                                                        if (!g) return;

                                                        g.setTransform(1, 0, 0, 1, 0, 0);
                                                        g.clearRect(0, 0, tile, tile);

                                                        // Use deterministic RNG if available
                                                        const rand = (typeof this._rand01 === 'function') ? () => this._rand01() : () => Math.random();
                                                        const count = Math.max(220, (tile === 512 ? 420 : 260));

                                                        g.lineCap = 'round';

                                                        // Draw diagonal streaks with green gradient (one-time cost)
                                                        for (let i = 0; i < count; i++) {
                                                            const x = rand() * tile;
                                                            const y = rand() * tile;
                                                            const len = 18 + rand() * 46;
                                                            const lw = 0.55 + rand() * 0.95;

                                                            const ang = (Math.PI / 180) * (74 + rand() * 10);
                                                            const dx = Math.cos(ang) * len;
                                                            const dy = Math.sin(ang) * len;

                                                            const grad = g.createLinearGradient(x, y, x + dx, y + dy);
                                                            grad.addColorStop(0.00, 'rgba(0,255,140,0.00)');
                                                            grad.addColorStop(0.55, 'rgba(0,255,140,0.22)');
                                                            grad.addColorStop(1.00, 'rgba(0,255,140,0.85)');

                                                            g.strokeStyle = grad;
                                                            g.lineWidth = lw;
                                                            g.beginPath();
                                                            g.moveTo(x, y);
                                                            g.lineTo(x + dx, y + dy);
                                                            g.stroke();
                                                        }

                                                        let p = null;
                                                        try { p = ctxOut.createPattern(c, 'repeat'); } catch (_) { p = null; }
                                                        if (!p) return;

                                                        slot.tile = c;
                                                        slot.ctx = g;
                                                        slot.pattern = p;
                                                        slot.size = tile;
                                                        slot.ox = 0;
                                                        slot.oy = 0;
                                                    };

                                                    // Use acid pattern when the render wrapper marked it as acid rain
                                                    const _render = WeatherCanvasFX.prototype.render;
                                                    if (typeof _render === 'function') {
                                                        WeatherCanvasFX.prototype.render = function (weather, renderer) {
                                                            this._tuIsAcidRain = !!(weather && weather.acid);
                                                            return _render.call(this, weather, renderer);
                                                        };
                                                    }

                                                    // Override drawRain to optionally use acid pattern (no extra draw calls)
                                                    const _drawRain = WeatherCanvasFX.prototype.drawRain;
                                                    WeatherCanvasFX.prototype.drawRain = function (intensity, dtMs, isThunder) {
                                                        const useAcid = !!this._tuIsAcidRain;
                                                        if (!this.ctx) return;

                                                        if (useAcid) this._ensureAcidRainPattern();
                                                        else if (typeof this._ensureRainPattern === 'function') this._ensureRainPattern();

                                                        const rain = useAcid ? acidSlot(this) : this._rain;
                                                        if (!rain || !rain.pattern) {
                                                            // fallback to original if something went wrong
                                                            if (!useAcid && typeof _drawRain === 'function') return _drawRain.call(this, intensity, dtMs, isThunder);
                                                            return;
                                                        }

                                                        const ctx = this.ctx;
                                                        const w = this._wPx, h = this._hPx;
                                                        const tile = rain.size | 0;
                                                        if (!tile) return;

                                                        const it = Math.min(1, Math.max(0, Number(intensity) || 0));
                                                        const base = ((isThunder ? 1400 : 1100) * (this._dpr || 1));
                                                        const speed = base * (0.55 + 0.85 * it);

                                                        const dt = (Number(dtMs) || 0) / 1000;
                                                        rain.oy = (rain.oy + speed * dt) % tile;
                                                        rain.ox = (rain.ox + speed * 0.18 * dt) % tile;

                                                        const ox = rain.ox;
                                                        const oy = rain.oy;

                                                        const aBase = (0.10 + 0.28 * it) * (isThunder ? 1.10 : 1.0);

                                                        ctx.globalCompositeOperation = 'source-over';
                                                        ctx.fillStyle = rain.pattern;

                                                        // Far layer
                                                        ctx.globalAlpha = aBase * 0.55;
                                                        ctx.setTransform(1, 0, 0, 1, -ox * 0.65, -oy * 0.65);
                                                        ctx.fillRect(0, 0, w + tile, h + tile);

                                                        // Near layer
                                                        ctx.globalAlpha = aBase;
                                                        ctx.setTransform(1, 0, 0, 1, -ox, -oy);
                                                        ctx.fillRect(0, 0, w + tile, h + tile);

                                                        ctx.setTransform(1, 0, 0, 1, 0, 0);
                                                        ctx.globalAlpha = 1;
                                                    };
                                                }

                                                // ───────────────────────── Weather logic: decide acid rain (30%) when rain starts ─────────────────────────
                                                if (!Game.prototype.__tuAcidRainWeatherLogic) {
                                                    Game.prototype.__tuAcidRainWeatherLogic = true;

                                                    const _updateWeather = Game.prototype._updateWeather;
                                                    if (typeof _updateWeather === 'function') {
                                                        Game.prototype._updateWeather = function (dtMs) {
                                                            _updateWeather.call(this, dtMs);

                                                            const w = this.weather;
                                                            if (!w) return;

                                                            const inRainDomain = (w.type === 'rain' || w.type === 'thunder');
                                                            const wasInRain = !!this._tuWasInRainDomain;

                                                            if (inRainDomain && !wasInRain) {
                                                                // New rain event => roll acid chance
                                                                let r = Math.random();
                                                                try {
                                                                    const rng = this._weatherRng;
                                                                    if (typeof rng === 'function') r = rng();
                                                                } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                                w.acid = (r < ACID_CHANCE);

                                                                if (w.acid) {
                                                                    try { if (typeof Toast !== 'undefined' && Toast && Toast.show) Toast.show('☣️ 酸雨降临！躲到遮挡物下避免伤害', 1800); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                                }
                                                            } else if (!inRainDomain) {
                                                                w.acid = false;
                                                            } else {
                                                                // staying in rain domain => keep previous
                                                                if (typeof w.acid !== 'boolean') w.acid = !!this._tuAcidWasOn;
                                                            }

                                                            this._tuWasInRainDomain = inRainDomain;
                                                            this._tuAcidWasOn = !!w.acid;

                                                            // Optional: let CSS react if you want (debug / future UI)
                                                            try { document.body && document.body.classList.toggle('weather-acid', inRainDomain && !!w.acid); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        };
                                                    }
                                                }

                                                // ───────────────────────── Acid rain damage (only if exposed to sky) ─────────────────────────
                                                function isSolid(blockId) {
                                                    try {
                                                        if (typeof BLOCK_SOLID !== 'undefined' && BLOCK_SOLID && BLOCK_SOLID[blockId]) return true;
                                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    try {
                                                        const bs = TU && TU.BLOCK_SOLID;
                                                        if (bs && bs[blockId]) return true;
                                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    return false;
                                                }

                                                // Blocks that count as "cover" even if not solid (platforms, leaves, etc.)
                                                const __TU_RAIN_COVER_IDS__ = (() => {
                                                    try {
                                                        if (typeof BLOCK !== 'undefined' && BLOCK) {
                                                            return new Set([
                                                                BLOCK.LEAVES, BLOCK.PALM_LEAVES, BLOCK.CHERRY_LEAVES, BLOCK.PINE_LEAVES,
                                                                BLOCK.LIVING_LEAF, BLOCK.MAHOGANY_LEAVES,
                                                                BLOCK.PLATFORMS_WOOD, BLOCK.PLATFORMS_STONE, BLOCK.PLATFORMS_METAL
                                                            ]);
                                                        }
                                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    return null;
                                                })();

                                                function blocksRain(id) {
                                                    if (isSolid(id)) return true;
                                                    const set = __TU_RAIN_COVER_IDS__;
                                                    if (set && set.has(id)) return true;

                                                    // Fallback: match by Chinese block name ("叶" / "平台")
                                                    try {
                                                        if (typeof BLOCK_META !== 'undefined' && BLOCK_META && BLOCK_META[id] && BLOCK_META[id].name) {
                                                            const n = BLOCK_META[id].name;
                                                            if (n.indexOf('叶') !== -1 || n.indexOf('平台') !== -1) return true;
                                                        }
                                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    return false;
                                                }

                                                function isShelteredFromRain(game) {
                                                    const world = game && game.world;
                                                    const p = game && game.player;
                                                    const ts = (typeof CONFIG !== 'undefined' && CONFIG && CONFIG.TILE_SIZE) ? CONFIG.TILE_SIZE : 16;
                                                    if (!world || !world.tiles || !p) return true;

                                                    const tiles = world.tiles;
                                                    const wW = world.w || tiles.length || 0;
                                                    if (wW <= 0) return true;

                                                    const AIR = (typeof BLOCK !== 'undefined' && BLOCK && typeof BLOCK.AIR !== 'undefined') ? BLOCK.AIR : 0;

                                                    const left = Math.floor(p.x / ts);
                                                    const right = Math.floor((p.x + p.w - 1) / ts);
                                                    const topY = Math.floor(p.y / ts) - 1;

                                                    if (topY <= 0) return false; // head is at/above top => exposed

                                                    // Rain can hit if ANY column above the player's width is open to sky
                                                    for (let tx = left; tx <= right; tx++) {
                                                        if (tx < 0 || tx >= wW) continue;
                                                        const col = tiles[tx];
                                                        if (!col) continue;

                                                        let blocked = false;
                                                        for (let ty = topY; ty >= 0; ty--) {
                                                            const id = col[ty];
                                                            if (id !== AIR && blocksRain(id)) { blocked = true; break; }
                                                        }
                                                        if (!blocked) return false;
                                                    }
                                                    return true;
                                                }

                                                function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

                                                function ensureFlash(game, kind) {
                                                    const el = (game && game._tuDamageFlashEl) || damageFlashEl || document.getElementById('damage-flash');
                                                    if (!el) return;
                                                    try {
                                                        if (game) game._tuDamageFlashEl = el;
                                                        el.classList.toggle('acid', kind === 'acid' || kind === 'acidRain');
                                                        el.classList.remove('flash');
                                                        void el.offsetWidth;
                                                        el.classList.add('flash');
                                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                }

                                                function applyDamage(game, amount, kind) {
                                                    const p = game && game.player;
                                                    if (!p) return;

                                                    const dmg = Math.max(0, amount | 0);
                                                    if (!dmg) return;

                                                    // Apply damage
                                                    p.health = Math.max(0, (p.health | 0) - dmg);

                                                    // Feedback (UI + flash + haptic)
                                                    p._hurtFlashMs = 240;
                                                    p._hurtKind = (kind === 'acidRain') ? 'acid' : (kind || 'acid');

                                                    try { if (game.ui && typeof game.ui.flashDamage === 'function') game.ui.flashDamage(p._hurtKind); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    ensureFlash(game, p._hurtKind);
                                                    try { if (typeof game._haptic === 'function') game._haptic(8); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                    // Death / respawn (simple)
                                                    if (p.health <= 0) {
                                                        try { if (typeof Toast !== 'undefined' && Toast && Toast.show) Toast.show('💀 你被酸雨腐蚀了…', 1500); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        p.health = p.maxHealth | 0;
                                                        if (game._tuSpawnPoint) {
                                                            p.x = game._tuSpawnPoint.x;
                                                            p.y = game._tuSpawnPoint.y;
                                                        }
                                                        p.vx = 0; p.vy = 0;
                                                    }
                                                }

                                                // Store spawn point after init
                                                if (!Game.prototype.__tuAcidRainSpawnPoint) {
                                                    Game.prototype.__tuAcidRainSpawnPoint = true;
                                                    const _init = Game.prototype.init;
                                                    if (typeof _init === 'function') {
                                                        Game.prototype.init = async function (...args) {
                                                            const r = await _init.apply(this, args);
                                                            try {
                                                                if (this.player && (this._tuSpawnPoint == null)) {
                                                                    this._tuSpawnPoint = { x: this.player.x, y: this.player.y };
                                                                }
                                                            } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            return r;
                                                        };
                                                    }
                                                }

                                                // Damage tick in update
                                                if (!Game.prototype.__tuAcidRainDamageTick) {
                                                    Game.prototype.__tuAcidRainDamageTick = true;

                                                    Game.prototype._tuUpdateAcidRainDamage = function (dtMs) {
                                                        const w = this.weather;
                                                        const p = this.player;
                                                        if (!w || !p) return false;

                                                        const inRainDomain = (w.type === 'rain' || w.type === 'thunder');
                                                        const acid = !!w.acid;
                                                        const it = clamp01(Number(w.intensity) || 0);

                                                        if (!inRainDomain || !acid || it < ACID_MIN_INTENSITY) {
                                                            this._tuAcidDmgAcc = 0;
                                                            this._tuShelterAcc = 0;
                                                            this._tuSheltered = true;
                                                            return false;
                                                        }

                                                        // Shelter check (throttled)
                                                        this._tuShelterAcc = (this._tuShelterAcc || 0) + (Number(dtMs) || 0);
                                                        if (this._tuShelterAcc >= SHELTER_CHECK_MS || this._tuSheltered === undefined) {
                                                            this._tuShelterAcc = 0;
                                                            this._tuSheltered = isShelteredFromRain(this);
                                                        }

                                                        if (this._tuSheltered) {
                                                            this._tuAcidDmgAcc = 0; // don't "bank" damage while protected
                                                            return false;
                                                        }

                                                        // Damage interval scales with intensity
                                                        const interval = Math.max(DMG_INTERVAL_MIN, Math.min(DMG_INTERVAL_MAX, DMG_INTERVAL_MAX - 650 * it));
                                                        this._tuAcidDmgAcc = (this._tuAcidDmgAcc || 0) + (Number(dtMs) || 0);

                                                        let didDamage = false;
                                                        while (this._tuAcidDmgAcc >= interval) {
                                                            this._tuAcidDmgAcc -= interval;
                                                            const dmg = 1 + (it > 0.82 ? 1 : 0);
                                                            applyDamage(this, dmg, 'acidRain');
                                                            didDamage = true;
                                                        }
                                                        return didDamage;
                                                    };

                                                    const _update = Game.prototype.update;
                                                    if (typeof _update === 'function') {
                                                        Game.prototype.update = function (dt) {
                                                            _update.call(this, dt);
                                                            try {
                                                                const d = Math.min(50, Math.max(0, Number(dt) || 0));
                                                                const did = this._tuUpdateAcidRainDamage(d);
                                                                // Ensure UI reflects health change immediately (only when damage happened)
                                                                if (did && this.ui && typeof this.ui.updateStats === 'function') this.ui.updateStats();
                                                            } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        };
                                                    }
                                                }
                                            }
                                        }); try { __p && __p.apply && __p.apply(); } catch (e) { console.warn('[TU merge] patch apply failed', __p && __p.id, e); }
                                    })();
                                })();

// ════════════════ Next Script Block ════════════════

                                (() => {
                                    const TU = window.TU || {};
                                    (function () {
                                        const __p = ({
                                            id: 'tu_world_worker_patch_v1',
                                            order: 110,
                                            description: "世界生成 Worker + 渲染解耦（v1）",
                                            apply: () => {
                                                'use strict';
                                                if (window.__TU_WORLD_WORKER_PATCHED__) return;
                                                window.__TU_WORLD_WORKER_PATCHED__ = true;

                                                const TU = (window.TU = window.TU || {});

                                                const SUPPORT_GEN_WORKER = (typeof Worker !== 'undefined') && (typeof Blob !== 'undefined') && (typeof URL !== 'undefined');
                                                const SUPPORT_RENDER_WORKER =
                                                    SUPPORT_GEN_WORKER &&
                                                    (typeof OffscreenCanvas !== 'undefined') &&
                                                    (typeof ImageBitmap !== 'undefined');

                                                function _safeNow() {
                                                    try { return performance.now(); } catch (_) { return Date.now(); }
                                                }

                                                function _fnToExpr(fn) {
                                                    const s = String(fn);
                                                    // For class methods, toString() returns "name(args){...}" which isn't a valid expression.
                                                    // Prefix with "function " to make it a valid function expression.
                                                    if (s.startsWith('function')) return s;
                                                    return 'function ' + s;
                                                }

                                                class WorldWorkerClient {
                                                    constructor() {
                                                        // 防御性初始化
                                                        this.worker = null;
                                                        this._initSent = false;
                                                        this._pendingGen = null;
                                                        this._reqId = 1;
                                                        this._state = 'idle';
                                                        this._stateLock = Promise.resolve();
                                                        this._seq = 0;
                                                        this._pending = new Map();
                                                        this._processedSeqs = new Set();

                                                        let __tuWwRender = true;
                                                        try { __tuWwRender = (typeof localStorage === 'undefined' || localStorage.getItem('tuWorkerRender') !== '0'); } catch (_) { __tuWwRender = true; }
                                                        this._renderEnabled = !!SUPPORT_RENDER_WORKER && __tuWwRender;
                                                        this._worldReady = false;

                                                        this._frameInFlight = false;
                                                        this._frameId = 1;
                                                        this._initializing = false;
                                                        this._lastBitmap = null;
                                                        this._lastFrameSentAt = 0;
                                                        this._frameTimeouts = 0;

                                                        this._lightSynced = false;

                                                        this.perf = {
                                                            genMs: null
                                                        };
                                                    }

                                                    get renderEnabled() { return this._renderEnabled; }
                                                    get worldReady() { return this._worldReady; }
                                                    get lightSynced() { return this._lightSynced; }

                                                    _ensureWorker() {
                                                        if (this.worker) return;

                                                        const parts = WorldWorkerClient._buildWorkerSourceParts();
                                                        const blob = new Blob(parts, { type: 'application/javascript' });
                                                        const url = URL.createObjectURL(blob);

                                                        try {
                                                            this.worker = new Worker(url);
                                                        } catch (e) {
                                                            console.error('[WorldWorkerClient] Failed to create worker:', e);
                                                            this._initializing = false;
                                                            throw e;
                                                        }
                                                        URL.revokeObjectURL(url);

                                                        this.worker.onmessage = (e) => this._onMessage(e.data);
                                                        this.worker.onerror = (e) => {
                                                            console.error('[WorldWorker] error event', e);
                                                            if (this._pendingGen) {
                                                                const rej = this._pendingGen.reject;
                                                                this._pendingGen = null;
                                                                try { rej(new Error((e && e.message) ? e.message : 'Worker error')); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            } try { this._frameInFlight = false; this._renderEnabled = false; this._worldReady = false; this._lightSynced = false; if (this._lastBitmap && this._lastBitmap.close) { try { this._lastBitmap.close(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); } } this._lastBitmap = null; const _w = this.worker; if (_w && _w.terminate) { try { _w.terminate(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); } } this.worker = null; this._initSent = false; } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        };
                                                    }

                                                    _sendInitOnce() {
                                                        if (this._initSent) return;
                                                        this._initSent = true;

                                                        const structuresEl = document.getElementById('tu-structures-json');
                                                        const structuresJSON = structuresEl ? structuresEl.textContent : '[]';

                                                        // Copy typed arrays so we can transfer their buffers without detaching originals.
                                                        let solidBuf = null;
                                                        let lightBuf = null;
                                                        let sunDecayBuf = null;

                                                        try {
                                                            if (typeof BLOCK_SOLID !== 'undefined' && BLOCK_SOLID) {
                                                                const c = new Uint8Array(BLOCK_SOLID);
                                                                solidBuf = c.buffer;
                                                            }
                                                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                        try {
                                                            if (typeof BLOCK_LIGHT !== 'undefined' && BLOCK_LIGHT) {
                                                                const c = new Uint8Array(BLOCK_LIGHT);
                                                                lightBuf = c.buffer;
                                                            }
                                                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                        try {
                                                            if (typeof SUN_DECAY !== 'undefined' && SUN_DECAY) {
                                                                const c = new Uint8Array(SUN_DECAY);
                                                                sunDecayBuf = c.buffer;
                                                            }
                                                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                        const transfer = [];
                                                        if (solidBuf) transfer.push(solidBuf);
                                                        if (lightBuf) transfer.push(lightBuf);
                                                        if (sunDecayBuf) transfer.push(sunDecayBuf);

                                                        this.worker.postMessage({
                                                            type: 'init',
                                                            CONFIG,
                                                            BLOCK,
                                                            BLOCK_DATA,
                                                            structuresJSON,
                                                            solid: solidBuf,
                                                            light: lightBuf,
                                                            sunDecay: sunDecayBuf,
                                                            renderEnabled: this._renderEnabled
                                                        }, transfer);
                                                    }

                                                    async generate(w, h, seed, progressCb) {
                                                        // 防御性参数验证
                                                        if (!SUPPORT_GEN_WORKER) {
                                                            throw new Error('Worker not supported');
                                                        }

                                                        // 验证世界尺寸
                                                        if (!Number.isInteger(w) || w <= 0 || w > 10000) {
                                                            throw new Error(`Invalid world width: ${w}`);
                                                        }
                                                        if (!Number.isInteger(h) || h <= 0 || h > 10000) {
                                                            throw new Error(`Invalid world height: ${h}`);
                                                        }

                                                        // 验证种子
                                                        if (seed === undefined || seed === null) {
                                                            seed = Date.now();
                                                        }

                                                        this._ensureWorker();
                                                        this._sendInitOnce();

                                                        this._worldReady = false;
                                                        this._lightSynced = false;

                                                        return await new Promise((resolve, reject) => {
                                                            const id = this._reqId++;
                                                            this._pendingGen = {
                                                                id,
                                                                resolve,
                                                                reject,
                                                                progressCb: (typeof progressCb === 'function') ? progressCb : null,
                                                                t0: _safeNow()
                                                            };
                                                            this.worker.postMessage({
                                                                type: 'generate',
                                                                id,
                                                                w: w | 0,
                                                                h: h | 0,
                                                                seed: seed,
                                                                keepCopy: !!this._renderEnabled
                                                            });
                                                        });
                                                    }

                                                    _onMessage(msg) {
                                                        // 防御性：验证消息格式
                                                        if (!msg || typeof msg !== 'object') {
                                                            console.warn('[WorldWorkerClient] Invalid message format');
                                                            return;
                                                        }
                                                        if (!msg.type) {
                                                            console.warn('[WorldWorkerClient] Message missing type');
                                                            return;
                                                        }

                                                        // 序列号验证（防重放）
                                                        if (msg._seq !== undefined) {
                                                            if (this._processedSeqs.has(msg._seq)) {
                                                                console.warn(`[WorldWorkerClient] Duplicate message seq: ${msg._seq}`);
                                                                return;
                                                            }
                                                            this._processedSeqs.add(msg._seq);
                                                            if (this._processedSeqs.size > 4096) {
                                                                this._processedSeqs.clear();
                                                                this._processedSeqs.add(msg._seq);
                                                            }
                                                        }

                                                        if (msg.type === 'progress') {
                                                            if (this._pendingGen && msg.id === this._pendingGen.id && this._pendingGen.progressCb) {
                                                                try { this._pendingGen.progressCb(msg.status, msg.percent); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            }
                                                            return;
                                                        }

                                                        if (msg.type === 'done') {
                                                            if (!this._pendingGen || msg.id !== this._pendingGen.id) return;

                                                            const { resolve, t0 } = this._pendingGen;
                                                            this._pendingGen = null;

                                                            const w = msg.w | 0;
                                                            const h = msg.h | 0;

                                                            const tilesBuf = msg.tiles;
                                                            const wallsBuf = msg.walls;
                                                            const lightBuf = msg.light;

                                                            const world = { w, h, tiles: new Array(w), walls: new Array(w), light: new Array(w) };
                                                            for (let x = 0; x < w; x++) {
                                                                world.tiles[x] = new Uint8Array(tilesBuf, x * h, h);
                                                                world.walls[x] = new Uint8Array(wallsBuf, x * h, h);
                                                                world.light[x] = new Uint8Array(lightBuf, x * h, h);
                                                            }

                                                            this._worldReady = true;

                                                            const genMs = (typeof msg.genMs === 'number') ? msg.genMs : (_safeNow() - t0);
                                                            this.perf.genMs = genMs;
                                                            try {
                                                                console.info(`[WorldWorker] generated ${w}x${h} in ${genMs.toFixed(1)}ms`);
                                                            } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                            // Expose perf for manual benchmarking in devtools.
                                                            window.__TU_PERF__ = window.__TU_PERF__ || {};
                                                            window.__TU_PERF__.worldGenMs = genMs;

                                                            resolve(world);
                                                            return;
                                                        }

                                                        if (msg.type === 'error') {
                                                            console.error('[WorldWorker] message error', msg);
                                                            if (this._pendingGen && msg.id === this._pendingGen.id) {
                                                                const rej = this._pendingGen.reject;
                                                                this._pendingGen = null;
                                                                try { rej(new Error(msg.message || 'Worker error')); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            }
                                                            try { this._frameInFlight = false; this._renderEnabled = false; this._worldReady = false; this._lightSynced = false; if (this._lastBitmap && this._lastBitmap.close) { try { this._lastBitmap.close(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); } } this._lastBitmap = null; const _w = this.worker; if (_w && _w.terminate) { try { _w.terminate(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); } } this.worker = null; this._initSent = false; } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); } return;
                                                        }

                                                        if (msg.type === 'frame') {
                                                            // Bitmap world layer for main thread to draw.
                                                            if (this._lastBitmap && this._lastBitmap.close) {
                                                                try { this._lastBitmap.close(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            }
                                                            this._lastBitmap = msg.bitmap || null;
                                                            this._frameInFlight = false;
                                                            this._lastFrameSentAt = 0;
                                                            this._frameTimeouts = 0;
                                                            return;
                                                        }
                                                    }

                                                    requestFrame(cam, time, renderer) {
                                                        // 防御性状态检查
                                                        if (!this._renderEnabled || !this._worldReady || !this.worker) return;

                                                        // 验证相机对象
                                                        if (!cam || typeof cam.x !== 'number' || typeof cam.y !== 'number') {
                                                            console.warn('[WorldWorkerClient] Invalid camera object');
                                                            return;
                                                        }

                                                        // 验证renderer
                                                        if (!renderer || typeof renderer.w !== 'number' || typeof renderer.h !== 'number') {
                                                            console.warn('[WorldWorkerClient] Invalid renderer object');
                                                            return;
                                                        }

                                                        const now = (performance && performance.now) ? performance.now() : Date.now();

                                                        // Watchdog: prevent permanent stall if worker never returns a frame.
                                                        if (this._frameInFlight) {
                                                            if (this._lastFrameSentAt && (now - this._lastFrameSentAt) > 1500) {
                                                                this._frameTimeouts = (this._frameTimeouts | 0) + 1;
                                                                console.warn('[WorldWorkerClient] Frame timeout, resetting inFlight (count=' + this._frameTimeouts + ')');

                                                                this._frameInFlight = false;

                                                                // Too many consecutive timeouts -> disable worker rendering to fall back.
                                                                if (this._frameTimeouts >= 3) {
                                                                    console.warn('[WorldWorkerClient] Too many frame timeouts, disabling worker rendering');
                                                                    this._renderEnabled = false;
                                                                    this._frameTimeouts = 0;
                                                                    return;
                                                                }
                                                            }
                                                            return;
                                                        }

                                                        this._frameInFlight = true;
                                                        this._lastFrameSentAt = now;
                                                        const id = this._frameId++;

                                                        // Use renderer's CSS units & DPR to match its coordinate system.
                                                        const wCss = renderer && renderer.w ? renderer.w : 0;
                                                        const hCss = renderer && renderer.h ? renderer.h : 0;
                                                        const dpr = renderer && renderer.dpr ? renderer.dpr : 1;

                                                        try {
                                                            this.worker.postMessage({
                                                                type: 'render',
                                                                id,
                                                                camX: cam.x,
                                                                camY: cam.y,
                                                                time: time,
                                                                wCss: wCss,
                                                                hCss: hCss,
                                                                dpr: dpr
                                                            });
                                                        } catch (e) {
                                                            // If postMessage fails (e.g., terminated worker), reset flags to avoid perma-stall
                                                            this._frameInFlight = false;
                                                            this._lastFrameSentAt = 0;
                                                            this._frameTimeouts = 0;
                                                            this._renderEnabled = false; // fall back to main-thread renderer
                                                            window.TU_Defensive && window.TU_Defensive.ErrorReporter && window.TU_Defensive.ErrorReporter.report(e, { source: 'WorldWorkerClient.postMessage' });
                                                        }
                                                    }

                                                    consumeBitmap() {
                                                        const bm = this._lastBitmap;
                                                        this._lastBitmap = null;
                                                        return bm;
                                                    }

                                                    notifyTile(x, y, id) {
                                                        if (!this._renderEnabled || !this.worker) return;
                                                        this.worker.postMessage({ type: 'tile', x: x | 0, y: y | 0, id: id | 0 });
                                                    }

                                                    applyDiffMap(diffMap) {
                                                        if (!this._renderEnabled || !this.worker || !diffMap || !diffMap.size) return;

                                                        const n = diffMap.size;
                                                        const triples = new Int32Array(n * 3);
                                                        let i = 0;

                                                        for (const [key, val] of diffMap.entries()) {
                                                            const comma = key.indexOf(',');
                                                            if (comma < 0) continue;
                                                            triples[i++] = (key.slice(0, comma) | 0);
                                                            triples[i++] = (key.slice(comma + 1) | 0);
                                                            triples[i++] = (val | 0);
                                                        }

                                                        // If some entries were skipped due to malformed keys, slice to real size.
                                                        const buf = (i === triples.length) ? triples.buffer : triples.slice(0, i).buffer;
                                                        this.worker.postMessage({ type: 'tileBatch', buf }, [buf]);
                                                    }

                                                    syncLightFull(world) {
                                                        if (!this._renderEnabled || !this.worker || !world || !world.light) return;

                                                        const w = world.w | 0;
                                                        const h = world.h | 0;

                                                        const flat = new Uint8Array(w * h);
                                                        for (let x = 0; x < w; x++) {
                                                            flat.set(world.light[x], x * h);
                                                        }

                                                        const buf = flat.buffer;
                                                        this.worker.postMessage({ type: 'lightFull', w, h, buf }, [buf]);
                                                        this._lightSynced = true;
                                                    }

                                                    syncLightRegion(world, cx, cy, r) {
                                                        if (!this._renderEnabled || !this.worker || !world || !world.light) return;
                                                        if (!this._lightSynced) return; // suppress spam during load; full sync happens after init

                                                        const w = world.w | 0;
                                                        const h = world.h | 0;
                                                        const rr = (r == null) ? 14 : (r | 0);

                                                        const x0 = Math.max(0, (cx | 0) - rr);
                                                        const x1 = Math.min(w - 1, (cx | 0) + rr);
                                                        const y0 = Math.max(0, (cy | 0) - rr);
                                                        const y1 = Math.min(h - 1, (cy | 0) + rr);

                                                        const rw = (x1 - x0 + 1) | 0;
                                                        const rh = (y1 - y0 + 1) | 0;
                                                        if (rw <= 0 || rh <= 0) return;

                                                        const flat = new Uint8Array(rw * rh);
                                                        for (let x = x0; x <= x1; x++) {
                                                            const col = world.light[x];
                                                            const off = (x - x0) * rh;
                                                            for (let y = y0; y <= y1; y++) {
                                                                flat[off + (y - y0)] = col[y] | 0;
                                                            }
                                                        }

                                                        const buf = flat.buffer;
                                                        this.worker.postMessage({ type: 'lightRegion', x0, y0, w: rw, h: rh, buf }, [buf]);
                                                    }

                                                    static _buildWorkerSourceParts() {
                                                        if (WorldWorkerClient.__cachedWorkerParts) return WorldWorkerClient.__cachedWorkerParts;

                                                        // Capture current (possibly patched) generator code.
                                                        const NG = (typeof NoiseGenerator !== 'undefined') ? NoiseGenerator : null;
                                                        const WG = (typeof WorldGenerator !== 'undefined') ? WorldGenerator : null;

                                                        const parts = [];
                                                        const PRE = `'use strict';\n` +
                                                            `const window = self;\n` +
                                                            `let CONFIG=null, BLOCK=null, BLOCK_DATA=null;\n` +
                                                            `let BLOCK_SOLID=null, BLOCK_LIGHT=null, SUN_DECAY=null;\n` +
                                                            `let __STRUCT_JSON='[]';\n` +
                                                            `let __AIR=0;\n` +
                                                            `const Utils = { clamp: (v,a,b) => Math.max(a, Math.min(b, v)) };\n`;
                                                        parts.push(PRE);

                                                        // Minimal TU.Structures for patched structure welding.
                                                        parts.push("self.TU = self.TU || {};\n");
                                                        parts.push("self.TU.Structures = (function(){\n");
                                                        parts.push("  let _loaded = false;\n");
                                                        parts.push("  let _list = [];\n");
                                                        parts.push("  function _normDepth(d){\n");
                                                        parts.push("    if (Array.isArray(d) && d.length>=2) return [+(d[0]||0), +(d[1]||1)];\n");
                                                        parts.push("    return [0,1];\n");
                                                        parts.push("  }\n");
                                                        parts.push("  function _toId(name){\n");
                                                        parts.push("    if (!name) return 0;\n");
                                                        parts.push("    const v = BLOCK && (BLOCK[name] != null) ? BLOCK[name] : 0;\n");
                                                        parts.push("    return v|0;\n");
                                                        parts.push("  }\n");
                                                        parts.push("  function _normalize(raw){\n");
                                                        parts.push("    if (!raw || !Array.isArray(raw.pattern)) return null;\n");
                                                        parts.push("    const grid = raw.pattern.slice();\n");
                                                        parts.push("    const h = grid.length|0;\n");
                                                        parts.push("    let w = 0;\n");
                                                        parts.push("    for (let i=0;i<grid.length;i++){ const row=grid[i]||''; if (row.length>w) w=row.length; }\n");
                                                        parts.push("    const legend = {};\n");
                                                        parts.push("    if (raw.legend){\n");
                                                        parts.push("      for (const ch in raw.legend){\n");
                                                        parts.push("        const r = raw.legend[ch] || {};\n");
                                                        parts.push("        legend[ch] = {\n");
                                                        parts.push("          tile: _toId(r.tile),\n");
                                                        parts.push("          wall: _toId(r.wall),\n");
                                                        parts.push("          replace: r.replace || 'any',\n");
                                                        parts.push("          chance: (r.chance==null?1:+r.chance)\n");
                                                        parts.push("        };\n");
                                                        parts.push("      }\n");
                                                        parts.push("    }\n");
                                                        parts.push("    return {\n");
                                                        parts.push("      id: raw.id || '',\n");
                                                        parts.push("      tags: Array.isArray(raw.tags) ? raw.tags.slice() : [],\n");
                                                        parts.push("      weight: +raw.weight || 1,\n");
                                                        parts.push("      depth: _normDepth(raw.depth),\n");
                                                        parts.push("      anchor: Array.isArray(raw.anchor) ? [raw.anchor[0]|0, raw.anchor[1]|0] : [0,0],\n");
                                                        parts.push("      placement: raw.placement || {},\n");
                                                        parts.push("      grid,\n");
                                                        parts.push("      w,\n");
                                                        parts.push("      h,\n");
                                                        parts.push("      legend,\n");
                                                        parts.push("      connectors: Array.isArray(raw.connectors) ? raw.connectors.map(c=>({x:c.x|0,y:c.y|0,dir:c.dir||'down'})) : []\n");
                                                        parts.push("    };\n");
                                                        parts.push("  }\n");
                                                        parts.push("  function ensureLoaded(){\n");
                                                        parts.push("    if (_loaded) return;\n");
                                                        parts.push("    _loaded = true;\n");
                                                        parts.push("    let raw = [];\n");
                                                        parts.push("    try { raw = JSON.parse(__STRUCT_JSON || '[]'); } catch (_) { raw = []; }\n");
                                                        parts.push("    _list = raw.map(_normalize).filter(Boolean);\n");
                                                        parts.push("  }\n");
                                                        parts.push("  function count(){ ensureLoaded(); return _list.length; }\n");
                                                        parts.push("  function pick(depthN, tags){\n");
                                                        parts.push("    ensureLoaded();\n");
                                                        parts.push("    const tagArr = Array.isArray(tags) ? tags : (tags ? [tags] : []);\n");
                                                        parts.push("    const candidates = [];\n");
                                                        parts.push("    for (let i=0;i<_list.length;i++){\n");
                                                        parts.push("      const d = _list[i];\n");
                                                        parts.push("      if (depthN < d.depth[0] || depthN > d.depth[1]) continue;\n");
                                                        parts.push("      if (tagArr.length){\n");
                                                        parts.push("        let ok=false;\n");
                                                        parts.push("        for (let k=0;k<tagArr.length;k++){ if (d.tags && d.tags.indexOf(tagArr[k])>=0){ ok=true; break; } }\n");
                                                        parts.push("        if (!ok) continue;\n");
                                                        parts.push("      }\n");
                                                        parts.push("      candidates.push(d);\n");
                                                        parts.push("    }\n");
                                                        parts.push("    const pool = candidates.length ? candidates : _list;\n");
                                                        parts.push("    if (!pool.length) return null;\n");
                                                        parts.push("    let sum = 0;\n");
                                                        parts.push("    for (let i=0;i<pool.length;i++) sum += pool[i].weight || 1;\n");
                                                        parts.push("    let r = Math.random() * sum;\n");
                                                        parts.push("    for (let i=0;i<pool.length;i++){ r -= pool[i].weight || 1; if (r<=0) return pool[i]; }\n");
                                                        parts.push("    return pool[pool.length-1];\n");
                                                        parts.push("  }\n");
                                                        parts.push("  return { ensureLoaded, count, pick };\n");
                                                        parts.push("})();\n");

                                                        // Include generator classes.
                                                        if (NG) parts.push(NG.toString(), "\n");
                                                        if (WG) parts.push(WG.toString(), "\n");

                                                        // Re-apply any prototype patches that were applied on the main thread (biomes/structures/etc).
                                                        const patchNames = [
                                                            '_weldStructuresFromLibrary',
                                                            '_carveConnectorTunnel',
                                                            '_biome',
                                                            '_getSurfaceBlock',
                                                            '_getSubSurfaceBlock',
                                                            '_getUndergroundBlock',
                                                            '_getUndergroundBlockLegacy',
                                                            '_placeTemple',
                                                            '_generateMultiLayerMines',
                                                            '_structures'
                                                        ];
                                                        if (WG && WG.prototype) {
                                                            for (let i = 0; i < patchNames.length; i++) {
                                                                const name = patchNames[i];
                                                                const fn = WG.prototype[name];
                                                                if (typeof fn === 'function') {
                                                                    const expr = _fnToExpr(fn.toString());
                                                                    parts.push("WorldGenerator.prototype.", name, " = ", expr, ";\n");
                                                                }
                                                            }
                                                        }

                                                        // Simple render (world layer only) to ImageBitmap using OffscreenCanvas.
                                                        parts.push("let __renderEnabled = false;\n");
                                                        parts.push("let __worldW=0, __worldH=0;\n");
                                                        parts.push("let __tiles=null, __walls=null, __light=null;\n");
                                                        parts.push("let __tileLUT=null, __wallLUT=null, __maxId=0;\n");
                                                        parts.push("function __nightFactor(time){\n");
                                                        parts.push("  // same shape as Utils.nightFactor (0 day -> 1 night)\n");
                                                        parts.push("  const t = time - Math.floor(time);\n");
                                                        parts.push("  const d = Math.min(Math.abs(t - 0.5) * 2, 1);\n");
                                                        parts.push("  return Math.min(1, Math.pow(d, 2));\n");
                                                        parts.push("}\n");
                                                        parts.push("function __parseHexColor(hex){\n");
                                                        parts.push("  if (!hex || typeof hex !== 'string') return [128,128,128];\n");
                                                        parts.push("  const s = hex.trim();\n");
                                                        parts.push("  if (s[0] !== '#') return [128,128,128];\n");
                                                        parts.push("  if (s.length === 4){\n");
                                                        parts.push("    const r = parseInt(s[1]+s[1],16), g=parseInt(s[2]+s[2],16), b=parseInt(s[3]+s[3],16);\n");
                                                        parts.push("    return [r|0,g|0,b|0];\n");
                                                        parts.push("  }\n");
                                                        parts.push("  if (s.length === 7){\n");
                                                        parts.push("    const r = parseInt(s.slice(1,3),16), g=parseInt(s.slice(3,5),16), b=parseInt(s.slice(5,7),16);\n");
                                                        parts.push("    return [r|0,g|0,b|0];\n");
                                                        parts.push("  }\n");
                                                        parts.push("  return [128,128,128];\n");
                                                        parts.push("}\n");
                                                        parts.push("function __buildColorLUT(){\n");
                                                        parts.push("  if (!BLOCK_DATA || !BLOCK) return;\n");
                                                        parts.push("  __maxId = 0;\n");
                                                        parts.push("  for (const k in BLOCK){ const v = BLOCK[k]|0; if (v>__maxId) __maxId=v; }\n");
                                                        parts.push("  const maxLight = 15;\n");
                                                        parts.push("  __tileLUT = new Array((__maxId+1)*16);\n");
                                                        parts.push("  __wallLUT = new Array((__maxId+1)*16);\n");
                                                        parts.push("  for (let id=0; id<=__maxId; id++){\n");
                                                        parts.push("    const data = BLOCK_DATA[id] || BLOCK_DATA[String(id)] || {};\n");
                                                        parts.push("    const rgb = __parseHexColor(data.color);\n");
                                                        parts.push("    for (let l=0; l<16; l++){\n");
                                                        parts.push("      const m = l / maxLight;\n");
                                                        parts.push("      const r = (rgb[0]*m)|0, g=(rgb[1]*m)|0, b=(rgb[2]*m)|0;\n");
                                                        parts.push("      __tileLUT[id*16+l] = 'rgb(' + r + ',' + g + ',' + b + ')';\n");
                                                        parts.push("      const wr=(rgb[0]*m*0.6)|0, wg=(rgb[1]*m*0.6)|0, wb=(rgb[2]*m*0.6)|0;\n");
                                                        parts.push("      __wallLUT[id*16+l] = 'rgb(' + wr + ',' + wg + ',' + wb + ')';\n");
                                                        parts.push("    }\n");
                                                        parts.push("  }\n");
                                                        parts.push("}\n");
                                                        parts.push("class __SimpleWorldRenderer {\n");
                                                        parts.push("  constructor(){\n");
                                                        parts.push("    this.canvas = new OffscreenCanvas(1,1);\n");
                                                        parts.push("    this.ctx = this.canvas.getContext('2d', { alpha: true, desynchronized: true });\n");
                                                        parts.push("    this.wCss = 1; this.hCss = 1; this.dpr = 1;\n");
                                                        parts.push("    this.ts = (CONFIG && CONFIG.TILE_SIZE) ? CONFIG.TILE_SIZE : 16;\n");
                                                        parts.push("  }\n");
                                                        parts.push("  resize(wCss,hCss,dpr){\n");
                                                        parts.push("    wCss = Math.max(1, wCss|0);\n");
                                                        parts.push("    hCss = Math.max(1, hCss|0);\n");
                                                        parts.push("    dpr = (dpr && dpr>0) ? dpr : 1;\n");
                                                        parts.push("    const wPx = Math.max(1, Math.floor(wCss * dpr));\n");
                                                        parts.push("    const hPx = Math.max(1, Math.floor(hCss * dpr));\n");
                                                        parts.push("    if (this.canvas.width !== wPx) this.canvas.width = wPx;\n");
                                                        parts.push("    if (this.canvas.height !== hPx) this.canvas.height = hPx;\n");
                                                        parts.push("    this.wCss = wCss; this.hCss = hCss; this.dpr = dpr;\n");
                                                        parts.push("    this.ctx.setTransform(dpr,0,0,dpr,0,0);\n");
                                                        parts.push("  }\n");
                                                        parts.push("  render(camX, camY, time){\n");
                                                        parts.push("    const ctx = this.ctx;\n");
                                                        parts.push("    const ts = this.ts;\n");
                                                        parts.push("    const wCss = this.wCss;\n");
                                                        parts.push("    const hCss = this.hCss;\n");
                                                        parts.push("    const halfW = wCss/2;\n");
                                                        parts.push("    const halfH = hCss/2;\n");
                                                        parts.push("    ctx.setTransform(this.dpr,0,0,this.dpr,0,0);\n");
                                                        parts.push("    ctx.clearRect(0,0,wCss,hCss);\n");
                                                        parts.push("    const margin = 2;\n");
                                                        parts.push("    const x0 = Math.max(0, Math.floor((camX - halfW)/ts) - margin);\n");
                                                        parts.push("    const x1 = Math.min(__worldW-1, Math.floor((camX + halfW)/ts) + margin);\n");
                                                        parts.push("    const y0 = Math.max(0, Math.floor((camY - halfH)/ts) - margin);\n");
                                                        parts.push("    const y1 = Math.min(__worldH-1, Math.floor((camY + halfH)/ts) + margin);\n");
                                                        parts.push("    // Walls behind air\n");
                                                        parts.push("    for (let y=y0; y<=y1; y++){\n");
                                                        parts.push("      const sy = y*ts - camY + halfH;\n");
                                                        parts.push("      let runStart = x0;\n");
                                                        parts.push("      let runStyle = null;\n");
                                                        parts.push("      for (let x=x0; x<=x1+1; x++){\n");
                                                        parts.push("        let style = null;\n");
                                                        parts.push("        if (x<=x1){\n");
                                                        parts.push("          const idx = x*__worldH + y;\n");
                                                        parts.push("          const tid = __tiles ? __tiles[idx] : 0;\n");
                                                        parts.push("          const wid = __walls ? __walls[idx] : 0;\n");
                                                        parts.push("          if (wid && tid===__AIR){\n");
                                                        parts.push("            const lv = __light ? (__light[idx]&15) : 15;\n");
                                                        parts.push("            style = __wallLUT ? __wallLUT[wid*16 + lv] : 'rgb(40,40,40)';\n");
                                                        parts.push("          }\n");
                                                        parts.push("        }\n");
                                                        parts.push("        if (style !== runStyle){\n");
                                                        parts.push("          if (runStyle){\n");
                                                        parts.push("            ctx.fillStyle = runStyle;\n");
                                                        parts.push("            const sx = runStart*ts - camX + halfW;\n");
                                                        parts.push("            ctx.fillRect(sx, sy, (x-runStart)*ts, ts);\n");
                                                        parts.push("          }\n");
                                                        parts.push("          runStyle = style;\n");
                                                        parts.push("          runStart = x;\n");
                                                        parts.push("        }\n");
                                                        parts.push("      }\n");
                                                        parts.push("    }\n");
                                                        parts.push("    // Foreground tiles\n");
                                                        parts.push("    for (let y=y0; y<=y1; y++){\n");
                                                        parts.push("      const sy = y*ts - camY + halfH;\n");
                                                        parts.push("      let runStart = x0;\n");
                                                        parts.push("      let runStyle = null;\n");
                                                        parts.push("      for (let x=x0; x<=x1+1; x++){\n");
                                                        parts.push("        let style = null;\n");
                                                        parts.push("        if (x<=x1){\n");
                                                        parts.push("          const idx = x*__worldH + y;\n");
                                                        parts.push("          const tid = __tiles ? __tiles[idx] : 0;\n");
                                                        parts.push("          if (tid && tid!==__AIR){\n");
                                                        parts.push("            const lv = __light ? (__light[idx]&15) : 15;\n");
                                                        parts.push("            style = __tileLUT ? __tileLUT[tid*16 + lv] : 'rgb(120,120,120)';\n");
                                                        parts.push("          }\n");
                                                        parts.push("        }\n");
                                                        parts.push("        if (style !== runStyle){\n");
                                                        parts.push("          if (runStyle){\n");
                                                        parts.push("            ctx.fillStyle = runStyle;\n");
                                                        parts.push("            const sx = runStart*ts - camX + halfW;\n");
                                                        parts.push("            ctx.fillRect(sx, sy, (x-runStart)*ts, ts);\n");
                                                        parts.push("          }\n");
                                                        parts.push("          runStyle = style;\n");
                                                        parts.push("          runStart = x;\n");
                                                        parts.push("        }\n");
                                                        parts.push("      }\n");
                                                        parts.push("    }\n");
                                                        parts.push("    // Global night tint (cheap)\n");
                                                        parts.push("    const nf = __nightFactor(time || 0);\n");
                                                        parts.push("    if (nf > 0.001){\n");
                                                        parts.push("      ctx.fillStyle = 'rgba(0,0,0,' + (nf*0.35) + ')';\n");
                                                        parts.push("      ctx.fillRect(0,0,wCss,hCss);\n");
                                                        parts.push("    }\n");
                                                        parts.push("    return this.canvas.transferToImageBitmap();\n");
                                                        parts.push("  }\n");
                                                        parts.push("}\n");

                                                        // Worker message handler.
                                                        parts.push("async function __doGenerate(id,w,h,seed,keepCopy){\n");
                                                        parts.push("  const t0 = (self.performance && performance.now) ? performance.now() : Date.now();\n");
                                                        parts.push("  const gen = new WorldGenerator(w,h,seed);\n");
                                                        parts.push("  const data = await gen.generate((status, percent)=>{\n");
                                                        parts.push("    self.postMessage({ type: 'progress', id, status, percent });\n");
                                                        parts.push("  });\n");
                                                        parts.push("  // Flatten column arrays into a single transferable buffer per layer.\n");
                                                        parts.push("  const tilesBuf = new ArrayBuffer(w*h);\n");
                                                        parts.push("  const wallsBuf = new ArrayBuffer(w*h);\n");
                                                        parts.push("  const lightBuf = new ArrayBuffer(w*h);\n");
                                                        parts.push("  const tilesFlat = new Uint8Array(tilesBuf);\n");
                                                        parts.push("  const wallsFlat = new Uint8Array(wallsBuf);\n");
                                                        parts.push("  const lightFlat = new Uint8Array(lightBuf);\n");
                                                        parts.push("  for (let x=0; x<w; x++){\n");
                                                        parts.push("    tilesFlat.set(data.tiles[x], x*h);\n");
                                                        parts.push("    wallsFlat.set(data.walls[x], x*h);\n");
                                                        parts.push("    lightFlat.set(data.light[x], x*h);\n");
                                                        parts.push("  }\n");
                                                        parts.push("  if (keepCopy && __renderEnabled){\n");
                                                        parts.push("    __worldW = w; __worldH = h;\n");
                                                        parts.push("    __tiles = new Uint8Array(tilesBuf.slice(0));\n");
                                                        parts.push("    __walls = new Uint8Array(wallsBuf.slice(0));\n");
                                                        parts.push("    __light = new Uint8Array(lightBuf.slice(0));\n");
                                                        parts.push("    if (!__tileLUT) __buildColorLUT();\n");
                                                        parts.push("  }\n");
                                                        parts.push("  const t1 = (self.performance && performance.now) ? performance.now() : Date.now();\n");
                                                        parts.push("  const genMs = t1 - t0;\n");
                                                        parts.push("  self.postMessage({ type: 'done', id, w, h, tiles: tilesBuf, walls: wallsBuf, light: lightBuf, genMs }, [tilesBuf, wallsBuf, lightBuf]);\n");
                                                        parts.push("}\n");

                                                        parts.push("self.onmessage = async (e) => {\n");
                                                        parts.push("  const msg = e.data || {};\n");
                                                        parts.push("  const type = msg.type;\n");
                                                        parts.push("  try {\n");
                                                        parts.push("    if (type === 'init'){\n");
                                                        parts.push("      CONFIG = msg.CONFIG || null;\n");
                                                        parts.push("      BLOCK = msg.BLOCK || null;\n");
                                                        parts.push("      BLOCK_DATA = msg.BLOCK_DATA || null;\n");
                                                        parts.push("      __STRUCT_JSON = msg.structuresJSON || '[]';\n");
                                                        parts.push("      BLOCK_SOLID = msg.solid ? new Uint8Array(msg.solid) : null;\n");
                                                        parts.push("      BLOCK_LIGHT = msg.light ? new Uint8Array(msg.light) : null;\n");
                                                        parts.push("      SUN_DECAY = msg.sunDecay ? new Uint8Array(msg.sunDecay) : null;\n");
                                                        parts.push("      __AIR = (BLOCK && (BLOCK.AIR != null)) ? (BLOCK.AIR|0) : 0;\n");
                                                        parts.push("      __renderEnabled = !!msg.renderEnabled && (typeof OffscreenCanvas !== 'undefined');\n");
                                                        parts.push("      __buildColorLUT();\n");
                                                        parts.push("      return;\n");
                                                        parts.push("    }\n");
                                                        parts.push("    if (type === 'generate'){\n");
                                                        parts.push("      const id = msg.id|0;\n");
                                                        parts.push("      const w = msg.w|0;\n");
                                                        parts.push("      const h = msg.h|0;\n");
                                                        parts.push("      const seed = msg.seed;\n");
                                                        parts.push("      const keepCopy = !!msg.keepCopy;\n");
                                                        parts.push("      await __doGenerate(id,w,h,seed,keepCopy);\n");
                                                        parts.push("      return;\n");
                                                        parts.push("    }\n");
                                                        parts.push("    if (type === 'tile'){\n");
                                                        parts.push("      if (!__tiles) return;\n");
                                                        parts.push("      const x = msg.x|0, y = msg.y|0, id = msg.id|0;\n");
                                                        parts.push("      if (x<0||y<0||x>=__worldW||y>=__worldH) return;\n");
                                                        parts.push("      __tiles[x*__worldH + y] = id;\n");
                                                        parts.push("      return;\n");
                                                        parts.push("    }\n");
                                                        parts.push("    if (type === 'tileBatch'){\n");
                                                        parts.push("      if (!__tiles || !msg.buf) return;\n");
                                                        parts.push("      const a = new Int32Array(msg.buf);\n");
                                                        parts.push("      for (let i=0; i<a.length; i+=3){\n");
                                                        parts.push("        const x=a[i]|0, y=a[i+1]|0, id=a[i+2]|0;\n");
                                                        parts.push("        if (x<0||y<0||x>=__worldW||y>=__worldH) continue;\n");
                                                        parts.push("        __tiles[x*__worldH + y] = id;\n");
                                                        parts.push("      }\n");
                                                        parts.push("      return;\n");
                                                        parts.push("    }\n");
                                                        parts.push("    if (type === 'lightFull'){\n");
                                                        parts.push("      if (!msg.buf) return;\n");
                                                        parts.push("      const w = msg.w|0, h = msg.h|0;\n");
                                                        parts.push("      __worldW = w; __worldH = h;\n");
                                                        parts.push("      __light = new Uint8Array(msg.buf);\n");
                                                        parts.push("      return;\n");
                                                        parts.push("    }\n");
                                                        parts.push("    if (type === 'lightRegion'){\n");
                                                        parts.push("      if (!__light || !msg.buf) return;\n");
                                                        parts.push("      const x0 = msg.x0|0, y0 = msg.y0|0;\n");
                                                        parts.push("      const w = msg.w|0, h = msg.h|0;\n");
                                                        parts.push("      const src = new Uint8Array(msg.buf);\n");
                                                        parts.push("      for (let dx=0; dx<w; dx++){\n");
                                                        parts.push("        const off = dx*h;\n");
                                                        parts.push("        const x = x0 + dx;\n");
                                                        parts.push("        if (x<0||x>=__worldW) continue;\n");
                                                        parts.push("        for (let dy=0; dy<h; dy++){\n");
                                                        parts.push("          const y = y0 + dy;\n");
                                                        parts.push("          if (y<0||y>=__worldH) continue;\n");
                                                        parts.push("          __light[x*__worldH + y] = src[off + dy] & 15;\n");
                                                        parts.push("        }\n");
                                                        parts.push("      }\n");
                                                        parts.push("      return;\n");
                                                        parts.push("    }\n");
                                                        parts.push("    if (type === 'render'){\n");
                                                        parts.push("      if (!__renderEnabled || !__tiles) return;\n");
                                                        parts.push("      if (!__tileLUT) __buildColorLUT();\n");
                                                        parts.push("      if (!self.__tuRenderer) self.__tuRenderer = new __SimpleWorldRenderer();\n");
                                                        parts.push("      const r = self.__tuRenderer;\n");
                                                        parts.push("      const wCss = msg.wCss|0;\n");
                                                        parts.push("      const hCss = msg.hCss|0;\n");
                                                        parts.push("      const dpr = msg.dpr || 1;\n");
                                                        parts.push("      r.resize(wCss,hCss,dpr);\n");
                                                        parts.push("      const bmp = r.render(+msg.camX||0, +msg.camY||0, +msg.time||0);\n");
                                                        parts.push("      self.postMessage({ type: 'frame', id: msg.id|0, bitmap: bmp }, [bmp]);\n");
                                                        parts.push("      return;\n");
                                                        parts.push("    }\n");
                                                        parts.push("  } catch (err) {\n");
                                                        parts.push("    self.postMessage({ type: 'error', id: msg.id|0, message: String(err && err.message ? err.message : err), stack: err && err.stack ? String(err.stack) : '' });\n");
                                                        parts.push("  }\n");
                                                        parts.push("};\n");

                                                        WorldWorkerClient.__cachedWorkerParts = parts;
                                                        return parts;
                                                    }
                                                }

                                                TU._worldWorkerClient = TU._worldWorkerClient || new WorldWorkerClient();

                                                // 1) Patch WorldGenerator.generate -> delegate to worker (fallback to main thread on any failure).
                                                if (typeof WorldGenerator !== 'undefined' && WorldGenerator.prototype && typeof WorldGenerator.prototype.generate === 'function') {
                                                    const _origGenerate = WorldGenerator.prototype.generate;
                                                    if ((window.TU && window.TU.PatchManager) ? window.TU.PatchManager.once('tu_workerGenerateWrapped', null) : !WorldGenerator.prototype.__tu_workerGenerateWrapped) {
                                                        // [refactor] Removed obsolete alias: WorldGenerator.prototype._generateMainThread (keep local _origGenerate only).
                                                        WorldGenerator.prototype.generate = async function (progressCb) {
                                                            const client = TU._worldWorkerClient;

                                                            // If workers aren't supported, keep original behavior.
                                                            if (!SUPPORT_GEN_WORKER) {
                                                                return _origGenerate.call(this, progressCb);
                                                            }

                                                            try {
                                                                const world = await client.generate(this.w, this.h, this.seed, progressCb);

                                                                // Attach bridge to current game instance (boot script sets window.__GAME_INSTANCE__).
                                                                const g = window.__GAME_INSTANCE__;
                                                                if (g) {
                                                                    g._worldWorkerClient = client;
                                                                    if (g.renderer) g.renderer.__ww = client;
                                                                }

                                                                return world;
                                                            } catch (err) {
                                                                console.warn('[WorldWorker] generation failed; falling back to main thread.', err);
                                                                return _origGenerate.call(this, progressCb);
                                                            }
                                                        };
                                                    }
                                                }

                                                // 2) Patch Renderer.renderWorld: if worker has a ready bitmap, draw it; otherwise fallback.
                                                if (typeof Renderer !== 'undefined' && Renderer.prototype && typeof Renderer.prototype.renderWorld === 'function') {
                                                    const _origRW = Renderer.prototype.renderWorld;
                                                    if ((window.TU && window.TU.PatchManager) ? window.TU.PatchManager.once('tu_workerRenderWorldWrapped', null) : !Renderer.prototype.__tu_workerRenderWorldWrapped) {
                                                        Renderer.prototype.renderWorld = function (world, cam, time) {
                                                            const ww = this.__ww;
                                                            if (ww && ww.renderEnabled && ww.worldReady) {
                                                                ww.requestFrame(cam, time, this);
                                                                const bm = ww.consumeBitmap();
                                                                if (bm) {
                                                                    try {
                                                                        // Canvas context is in CSS units (scaled by DPR). Draw bitmap scaled to CSS size.
                                                                        this.ctx.drawImage(bm, 0, 0, this.w, this.h);
                                                                        return;
                                                                    } finally {
                                                                        if (bm.close) {
                                                                            try { bm.close(); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                            return _origRW.call(this, world, cam, time);
                                                        };
                                                    }
                                                }

                                                // 3) Keep worker's world copy in sync with live gameplay edits (tiles).
                                                if (typeof Game !== 'undefined' && Game.prototype && typeof Game.prototype._writeTileFast === 'function') {
                                                    const _origWTF = Game.prototype._writeTileFast;
                                                    if ((window.TU && window.TU.PatchManager) ? window.TU.PatchManager.once('tu_workerWriteTileWrapped', null) : !Game.prototype.__tu_workerWriteTileWrapped) {
                                                        Game.prototype._writeTileFast = function (x, y, id, persist = true) {
                                                            const r = _origWTF.call(this, x, y, id, persist);
                                                            const ww = this._worldWorkerClient;
                                                            if (ww) ww.notifyTile(x, y, id);
                                                            return r;
                                                        };
                                                    }
                                                }

                                                // 4) Keep worker's world copy in sync with save diffs applied on load (batch).
                                                if (typeof SaveSystem !== 'undefined' && SaveSystem.prototype && typeof SaveSystem.prototype.applyToWorld === 'function') {
                                                    const _origApply = SaveSystem.prototype.applyToWorld;
                                                    if ((window.TU && window.TU.PatchManager) ? window.TU.PatchManager.once('tu_workerApplyToWorldWrapped', null) : !SaveSystem.prototype.__tu_workerApplyToWorldWrapped) {
                                                        SaveSystem.prototype.applyToWorld = function (world, save) {
                                                            const r = _origApply.call(this, world, save);
                                                            try {
                                                                const g = this.game;
                                                                const ww = g && g._worldWorkerClient;
                                                                if (ww && ww.renderEnabled && save && save._diffMap && save._diffMap.size) {
                                                                    ww.applyDiffMap(save._diffMap);
                                                                }
                                                            } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                            return r;
                                                        };
                                                    }
                                                }

                                                // 5) Sync light map (full once after init), and optionally region updates for dynamic changes.
                                                if (typeof Game !== 'undefined' && Game.prototype && typeof Game.prototype.init === 'function') {
                                                    const _origInit = Game.prototype.init;
                                                    if ((window.TU && window.TU.PatchManager) ? window.TU.PatchManager.once('tu_workerInitWrapped', null) : !Game.prototype.__tu_workerInitWrapped) {
                                                        Game.prototype.init = async function (...args) {
                                                            window.__TU_PERF__ = window.__TU_PERF__ || {};
                                                            if (!window.__TU_PERF__.initStart) window.__TU_PERF__.initStart = _safeNow();
                                                            const r = await _origInit.apply(this, args);
                                                            window.__TU_PERF__.initEnd = _safeNow();
                                                            window.__TU_PERF__.initMs = window.__TU_PERF__.initEnd - window.__TU_PERF__.initStart;

                                                            // After init completes, do a single full light sync so worker rendering matches loaded saves.
                                                            try {
                                                                const ww = this._worldWorkerClient;
                                                                if (ww && ww.renderEnabled && this.world) {
                                                                    ww.syncLightFull(this.world);
                                                                }
                                                            } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                            return r;
                                                        };
                                                    }
                                                }

                                                if (typeof Game !== 'undefined' && Game.prototype && typeof Game.prototype._updateLight === 'function') {
                                                    const _origUL = Game.prototype._updateLight;
                                                    if ((window.TU && window.TU.PatchManager) ? window.TU.PatchManager.once('tu_workerUpdateLightWrapped', null) : !Game.prototype.__tu_workerUpdateLightWrapped) {
                                                        Game.prototype._updateLight = function (x, y) {
                                                            _origUL.call(this, x, y);
                                                            try {
                                                                const ww = this._worldWorkerClient;
                                                                if (ww && ww.renderEnabled && this.world) {
                                                                    ww.syncLightRegion(this.world, x, y, 14);
                                                                }
                                                            } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                        };
                                                    }
                                                }

                                                // PERF: record first frame timing (init -> first RAF)
                                                if (typeof Game !== 'undefined' && Game.prototype && typeof Game.prototype._startRaf === 'function') {
                                                    const _origStartRaf = Game.prototype._startRaf;
                                                    if ((window.TU && window.TU.PatchManager) ? window.TU.PatchManager.once('tu_perfStartRafWrapped', null) : !Game.prototype.__tu_perfStartRafWrapped) {

                                                        Game.prototype._startRaf = function () {
                                                            try {
                                                                window.__TU_PERF__ = window.__TU_PERF__ || {};
                                                                if (!window.__TU_PERF__.rafStart) window.__TU_PERF__.rafStart = _safeNow();

                                                                if ((window.TU && window.TU.PatchManager) ? window.TU.PatchManager.once('tu_perfRafCbWrapped', null) : (!this.__tu_perfRafCbWrapped && this._rafCb)) {
                                                                    const _origCb = this._rafCb;

                                                                    this._rafCb = (t) => {
                                                                        const perf = (window.__TU_PERF__ = window.__TU_PERF__ || {});
                                                                        if (!perf.firstFrameAt) {
                                                                            perf.firstFrameAt = t;
                                                                            perf.firstFrameMs = _safeNow() - (perf.rafStart || _safeNow());
                                                                            if (perf.initStart) perf.firstFrameFromInitMs = _safeNow() - perf.initStart;
                                                                        }
                                                                        return _origCb(t);
                                                                    };
                                                                }
                                                            } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                            return _origStartRaf.call(this);
                                                        };
                                                    }
                                                }
                                            }
                                        }); try { __p && __p.apply && __p.apply(); } catch (e) { console.warn('[TU merge] patch apply failed', __p && __p.id, e); }
                                    })();
                                })();

// ════════════════ Next Script Block ════════════════

                                (() => {
                                    // 防止 toast 无限刷屏
                                    let lastAt = 0;
                                    let lastMsg = '';
                                    const safeToast = (msg) => {
                                        const now = Date.now();
                                        const m = String(msg || '未知错误');
                                        if (m === lastMsg && (now - lastAt) < 1500) return;
                                        lastAt = now;
                                        lastMsg = m;
                                        try { if (typeof Toast !== 'undefined' && Toast && Toast.show) Toast.show(m, 2600); }
                                        catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                    };

                                    window.addEventListener('error', (ev) => {
                                        try {
                                            const msg = ev && ev.message ? ev.message : '运行时错误';
                                            safeToast('⚠️ ' + msg);
                                            // 打印更完整的堆栈，方便排查
                                            if (ev && ev.error) console.error(ev.error);
                                            else console.error(ev);
                                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                    });

                                    window.addEventListener('unhandledrejection', (ev) => {
                                        try {
                                            const r = ev && ev.reason;
                                            const msg = (r && (r.message || r.toString())) || '未处理的异步错误';
                                            safeToast('⚠️ ' + msg);
                                            console.error(r || ev);
                                        } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                    });
                                })();

// ════════════════ Next Script Block ════════════════

                                (() => {
                                    'use strict';

                                    const TU = window.TU = window.TU || {};

                                    // ─────────────────────────────────────────────────────────────
                                    // 1) Toast：对象池 + 并发上限，降低 DOM churn（频繁提示时更稳）
                                    // ─────────────────────────────────────────────────────────────
                                    try {
                                        if (typeof Toast !== 'undefined' && Toast && !Toast.__tuPoolV1) {
                                            Toast.__tuPoolV1 = true;

                                            const _getHost = Toast.el ? Toast.el.bind(Toast) : (() => document.getElementById('toast-container'));

                                            const pool = [];
                                            const active = [];
                                            const MAX_ACTIVE = 4;

                                            const clearTimers = (t) => {
                                                try { if (t._hideTimer) { clearTimeout(t._hideTimer); t._hideTimer = 0; } } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                try { if (t._rmTimer) { clearTimeout(t._rmTimer); t._rmTimer = 0; } } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                            };

                                            const detach = (t) => {
                                                try {
                                                    const idx = active.indexOf(t);
                                                    if (idx >= 0) active.splice(idx, 1);
                                                } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                try { if (t && t.parentNode) t.parentNode.removeChild(t); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                            };

                                            const recycle = (t) => {
                                                if (!t) return;
                                                clearTimers(t);
                                                try { t.classList.remove('show'); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                detach(t);
                                                pool.push(t);
                                            };

                                            const make = () => {
                                                const t = document.createElement('div');
                                                t.className = 'toast';
                                                t._hideTimer = 0;
                                                t._rmTimer = 0;
                                                return t;
                                            };

                                            Toast.show = function (msg, ms = 1600) {
                                                const host = _getHost();
                                                if (!host) return;

                                                // 并发上限：超出则先回收最旧的 toast
                                                while (active.length >= MAX_ACTIVE) {
                                                    recycle(active[0]);
                                                }

                                                const t = pool.pop() || make();
                                                clearTimers(t);

                                                try { t.textContent = String(msg ?? ''); } catch (_) { t.textContent = '' + msg; }
                                                try { t.classList.remove('show'); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                host.appendChild(t);
                                                active.push(t);

                                                requestAnimationFrame(() => { try { t.classList.add('show'); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); } });

                                                t._hideTimer = setTimeout(() => {
                                                    try { t.classList.remove('show'); } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                                    t._rmTimer = setTimeout(() => recycle(t), 220);
                                                }, ms);
                                            };
                                        }
                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                    // ─────────────────────────────────────────────────────────────
                                    // 2) 机器逻辑：压力板 + 抽水泵（减少每帧/每 tick 的小对象分配）
                                    // ─────────────────────────────────────────────────────────────
                                    try {
                                        if (typeof Game !== 'undefined' && Game.prototype) {
                                            const GP = Game.prototype;

                                            // 2.1 压力板：用 int key 代替 "x,y" 字符串；复用 Set/Array
                                            if (typeof GP._updatePressurePlates === 'function' && !GP.__tuPlateGcOptV1) {
                                                GP.__tuPlateGcOptV1 = true;

                                                const _old = GP._updatePressurePlates;

                                                GP._updatePressurePlates = function () {
                                                    const world = this.world;
                                                    const m = this._machines;
                                                    if (!world || !m || !m.plates || !m.plates.length) return;

                                                    const IDS = (TU && TU.LOGIC_BLOCKS) ? TU.LOGIC_BLOCKS : {};
                                                    const PL_OFF = IDS.PLATE_OFF;
                                                    const PL_ON = IDS.PLATE_ON;

                                                    // 兜底：若缺少依赖，走旧实现
                                                    if (PL_OFF == null || PL_ON == null || typeof this._writeTileFast !== 'function') {
                                                        return _old.call(this);
                                                    }

                                                    const CFG = (typeof CONFIG !== 'undefined') ? CONFIG : (TU.CONFIG || { TILE_SIZE: 16 });
                                                    const ts = (CFG && CFG.TILE_SIZE) ? CFG.TILE_SIZE : 16;
                                                    const w = world.w | 0;
                                                    const h = world.h | 0;
                                                    const tiles = world.tiles;

                                                    const pressed = this._platePressed || (this._platePressed = new Set());
                                                    const next = this._plateNext || (this._plateNext = new Set());
                                                    next.clear();

                                                    const markPlateUnder = (ent) => {
                                                        if (!ent) return;
                                                        const cx = (ent.x + ent.w * 0.5);
                                                        const fy = (ent.y + ent.h + 1);
                                                        const tx = (cx / ts) | 0;
                                                        const ty = (fy / ts) | 0;
                                                        if (tx < 0 || ty < 0 || tx >= w || ty >= h) return;
                                                        const id = tiles[tx][ty];
                                                        if (id === PL_OFF || id === PL_ON) {
                                                            next.add(tx + ty * w);
                                                        }
                                                    };

                                                    // player
                                                    markPlateUnder(this.player);

                                                    // mobs/enemies if present
                                                    try {
                                                        const ents = this.entities || this.mobs || this.enemies;
                                                        if (Array.isArray(ents)) {
                                                            for (let i = 0; i < ents.length; i++) markPlateUnder(ents[i]);
                                                        }
                                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }

                                                    // Apply state changes (ON for pressed, OFF for released)
                                                    for (const k of next) {
                                                        if (pressed.has(k)) continue;
                                                        pressed.add(k);
                                                        const y = (k / w) | 0;
                                                        const x = (k - y * w) | 0;
                                                        this._writeTileFast(x, y, PL_ON, false);
                                                    }

                                                    if (pressed.size) {
                                                        // 收集释放列表：避免在迭代 Set 时 delete 的边缘行为
                                                        const toOff = this._plateToOff || (this._plateToOff = []);
                                                        toOff.length = 0;
                                                        for (const k of pressed) {
                                                            if (!next.has(k)) toOff.push(k);
                                                        }
                                                        for (let i = 0; i < toOff.length; i++) {
                                                            const k = toOff[i] | 0;
                                                            pressed.delete(k);
                                                            const y = (k / w) | 0;
                                                            const x = (k - y * w) | 0;
                                                            this._writeTileFast(x, y, PL_OFF, false);
                                                        }
                                                    }
                                                };
                                            }

                                            // 2.2 抽水泵：复用 BFS 数组；邻居选择不再分配小数组
                                            if (typeof GP._pumpSim === 'function' && !GP.__tuPumpGcOptV1) {
                                                GP.__tuPumpGcOptV1 = true;

                                                const _oldPump = GP._pumpSim;

                                                GP._pumpSim = function (dtMs) {
                                                    const world = this.world;
                                                    if (!world || !world.tiles) return;

                                                    const m = this._machines;
                                                    if (!m || !m.pumpsIn || !m.pumpsOut) return;
                                                    if (!m.pumpsIn.length || !m.pumpsOut.length) return;

                                                    this._pumpAcc = (this._pumpAcc || 0) + (dtMs || 0);
                                                    if (this._pumpAcc < 220) return;
                                                    this._pumpAcc = 0;

                                                    const IDS = (TU && TU.LOGIC_BLOCKS) ? TU.LOGIC_BLOCKS : {};
                                                    const B = (typeof BLOCK !== 'undefined') ? BLOCK : (TU.BLOCK || {});

                                                    // 兜底：关键 ID/常量不全则走旧实现
                                                    if (!IDS || IDS.PUMP_IN == null || IDS.PUMP_OUT == null || IDS.WIRE_OFF == null || IDS.WIRE_ON == null || B.AIR == null || B.WATER == null) {
                                                        return _oldPump.call(this, dtMs);
                                                    }

                                                    const w = world.w | 0, h = world.h | 0;
                                                    const tiles = world.tiles;

                                                    // Visited marks for BFS
                                                    if (!this._pumpVisited || this._pumpVisited.length !== w * h) {
                                                        this._pumpVisited = new Uint32Array(w * h);
                                                        this._pumpStamp = 1;
                                                    }
                                                    let stamp = (this._pumpStamp + 1) >>> 0;
                                                    if (stamp === 0) { this._pumpVisited.fill(0); stamp = 1; }
                                                    this._pumpStamp = stamp;
                                                    const vis = this._pumpVisited;

                                                    const isWire = (id) => (id === IDS.WIRE_OFF || id === IDS.WIRE_ON);
                                                    const isSwitch = (id) => (id === IDS.SWITCH_OFF || id === IDS.SWITCH_ON || id === IDS.PLATE_OFF || id === IDS.PLATE_ON);
                                                    const isPump = (id) => (id === IDS.PUMP_IN || id === IDS.PUMP_OUT);
                                                    const isConductor = (id) => isWire(id) || isSwitch(id) || isPump(id);
                                                    const isPoweredSource = (id) => (id === IDS.SWITCH_ON || id === IDS.PLATE_ON);

                                                    const tmpIn = this._pumpTmpIn || (this._pumpTmpIn = new Int32Array(2));
                                                    const tmpOut = this._pumpTmpOut || (this._pumpTmpOut = new Int32Array(2));

                                                    const pickNeighborWater = (x, y, outXY) => {
                                                        // prefer below
                                                        let nx = x, ny = y + 1;
                                                        if (ny >= 0 && ny < h && tiles[nx][ny] === B.WATER) { outXY[0] = nx; outXY[1] = ny; return true; }
                                                        nx = x - 1; ny = y;
                                                        if (nx >= 0 && nx < w && tiles[nx][ny] === B.WATER) { outXY[0] = nx; outXY[1] = ny; return true; }
                                                        nx = x + 1;
                                                        if (nx >= 0 && nx < w && tiles[nx][ny] === B.WATER) { outXY[0] = nx; outXY[1] = ny; return true; }
                                                        nx = x; ny = y - 1;
                                                        if (ny >= 0 && ny < h && tiles[nx][ny] === B.WATER) { outXY[0] = nx; outXY[1] = ny; return true; }
                                                        return false;
                                                    };

                                                    const pickNeighborOutput = (x, y, outXY) => {
                                                        let nx = x, ny = y - 1;
                                                        if (ny >= 0 && ny < h && tiles[nx][ny] === B.AIR) { outXY[0] = nx; outXY[1] = ny; return true; }
                                                        nx = x + 1; ny = y;
                                                        if (nx >= 0 && nx < w && tiles[nx][ny] === B.AIR) { outXY[0] = nx; outXY[1] = ny; return true; }
                                                        nx = x - 1;
                                                        if (nx >= 0 && nx < w && tiles[nx][ny] === B.AIR) { outXY[0] = nx; outXY[1] = ny; return true; }
                                                        nx = x; ny = y + 1;
                                                        if (ny >= 0 && ny < h && tiles[nx][ny] === B.AIR) { outXY[0] = nx; outXY[1] = ny; return true; }
                                                        return false;
                                                    };

                                                    // Process a small number of pumps per tick to keep fps stable
                                                    const budget = (this._perf && this._perf.level === 'low') ? 1 : 3;

                                                    const qx = this._pumpQX || (this._pumpQX = []);
                                                    const qy = this._pumpQY || (this._pumpQY = []);
                                                    const outList = this._pumpOutList || (this._pumpOutList = []);

                                                    let done = 0;

                                                    for (let pi = 0; pi < m.pumpsIn.length && done < budget; pi++) {
                                                        const pIn = m.pumpsIn[pi];
                                                        if (!pIn) continue;

                                                        const sx = pIn[0] | 0;
                                                        const sy = pIn[1] | 0;

                                                        if (sx < 0 || sy < 0 || sx >= w || sy >= h) continue;
                                                        if (tiles[sx][sy] !== IDS.PUMP_IN) continue;

                                                        // BFS wire network
                                                        qx.length = 0; qy.length = 0;
                                                        outList.length = 0;
                                                        qx.push(sx); qy.push(sy);

                                                        let powered = false;
                                                        let nodes = 0;

                                                        vis[sx + sy * w] = stamp;

                                                        while (qx.length && nodes < 24000) {
                                                            const x = qx.pop() | 0;
                                                            const y = qy.pop() | 0;
                                                            nodes++;

                                                            const id = tiles[x][y];
                                                            if (isPoweredSource(id)) powered = true;
                                                            if (id === IDS.PUMP_OUT) outList.push(x + y * w);

                                                            const push = (nx, ny) => {
                                                                if (nx < 0 || ny < 0 || nx >= w || ny >= h) return;
                                                                const k = nx + ny * w;
                                                                if (vis[k] === stamp) return;
                                                                const tid = tiles[nx][ny];
                                                                if (!isConductor(tid)) return;
                                                                vis[k] = stamp;
                                                                qx.push(nx); qy.push(ny);
                                                            };

                                                            push(x - 1, y);
                                                            push(x + 1, y);
                                                            push(x, y - 1);
                                                            push(x, y + 1);
                                                        }

                                                        if (!powered || !outList.length) continue;

                                                        // intake -> output water teleport
                                                        if (!pickNeighborWater(sx, sy, tmpIn)) continue;

                                                        // pick a deterministic output (round-robin)
                                                        const rr = (this._pumpRR || 0) % outList.length;
                                                        this._pumpRR = (rr + 1) | 0;
                                                        const outK = outList[rr] | 0;
                                                        const oy = (outK / w) | 0;
                                                        const ox = (outK - oy * w) | 0;

                                                        if (!pickNeighborOutput(ox, oy, tmpOut)) continue;

                                                        // move one tile of water (coarse, region independent)
                                                        this._writeTileFast(tmpIn[0], tmpIn[1], B.AIR, false);
                                                        this._writeTileFast(tmpOut[0], tmpOut[1], B.WATER, false);

                                                        done++;
                                                    }
                                                };
                                            }
                                        }
                                    } catch (e) { if (typeof console !== 'undefined' && console.debug) console.debug('[Debug] Silently caught:', e); }
                                })();
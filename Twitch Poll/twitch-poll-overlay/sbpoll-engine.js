/* ============================================================================
   Streamer.bot Poll Overlay  —  ENGINE
   Config, CSS generation, renderer, particles, Streamer.bot WebSocket client.
   Requires sbpoll-data.js to be loaded first.
   ========================================================================= */
(function (root) {
  'use strict';
  var D = root.SBPOLL_DATA;

  /* =======================================================================
     1. COLOR HELPERS
     ===================================================================== */
  function hex2rgb(h) {
    if (!h) return [0, 0, 0];
    h = String(h).trim();
    if (h.charAt(0) === '#') h = h.slice(1);
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    if (isNaN(n)) return [0, 0, 0];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgba(h, a) {
    var c = hex2rgb(h);
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
  }
  function mix(a, b, p) { // p = amount of a over b, 0..1
    var x = hex2rgb(a), y = hex2rgb(b), o = '#';
    for (var i = 0; i < 3; i++) {
      var v = Math.round(x[i] * p + y[i] * (1 - p));
      o += ('0' + v.toString(16)).slice(-2);
    }
    return o;
  }
  function luma(h) { var c = hex2rgb(h); return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255; }

  /* =======================================================================
     2. DEFAULT CONFIG
     ===================================================================== */
  var DEFAULTS = {
    v: 1,
    /* ---- look ---- */
    skin: 'glass', palette: 'pal0', colors: {}, font: 'Inter',
    fontUrlExtra: '', titleWeight: 800, optWeight: 600,
    /* ---- layout ---- */
    position: 'topright', offsetX: 32, offsetY: 32, width: 420, scale: 1,
    radius: 14, pad: 16, gap: 10, barHeight: 16,
    titleSize: 21, optSize: 15, letterSpacing: 0,
    uppercaseTitle: false, uppercaseOptions: false, textShadow: false, opacity: 1,
    /* ---- content ---- */
    titleMode: 'poll', customTitle: 'Poll', titlePrefix: '',
    showTimer: true, timerStyle: 'text',
    showPercent: true, showVotes: true, showTotal: true, showKeys: true,
    showChannelPoints: true, showStatusLine: true,
    sortBy: 'order', maxOptions: 5, decimals: 0,
    labelTotal: 'Total votes', labelEnded: 'Poll ended', labelWinner: 'Winner',
    labelCp: 'Channel Points voting on',
    /* ---- behaviour ---- */
    autoHide: true, hideDelay: 8, showWhileIdle: false,
    winnerReveal: true, winnerBurst: true, leaderHighlight: true,
    barDur: 700, barEase: 'cubic-bezier(.22,.8,.26,1)',
    /* ---- effects ---- */
    fxIn: 'slideUp', fxIdle: 'idleNone', fxBar: 'barGradient',
    fxLeader: 'leadBold', fxOut: 'outFade', fxParticle: 'pNone',
    inDur: 650, outDur: 520, stagger: 80, staggerOptions: true,
    particleDensity: 1, particleOpacity: 0.75,
    /* ---- Streamer.bot ---- */
    sbHost: '127.0.0.1', sbPort: 8080, sbEndpoint: '/', sbPassword: '',
    /* ---- chat announcement ---- */
    announce: true, announceEnd: true, announceMethod: 'action',
    announceAction: 'Poll Announce', announceActionId: '',
    announceArg: 'announceMessage',
    announcePlatform: 'twitch', announceAsBot: true,
    announceStartTpl: '\uD83D\uDCCA POLL STARTED: {title} \u2014 {optionsNumbered} \u2014 Vote in the poll at the top of the stream! \u23F1 {duration}s',
    announceEndTpl: '\uD83C\uDFC6 Poll finished! "{winner}" wins with {winnerVotes} votes ({winnerPct}) out of {total} total.',
    /* ---- misc ---- */
    debug: false
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function merge(cfg) {
    var out = clone(DEFAULTS), k;
    if (cfg) for (k in cfg) if (Object.prototype.hasOwnProperty.call(cfg, k)) {
      if (k === 'colors' && cfg.colors && typeof cfg.colors === 'object') out.colors = clone(cfg.colors);
      else if (cfg[k] !== undefined && cfg[k] !== null) out[k] = cfg[k];
    }
    return out;
  }

  /* ---- compact url-safe encoding ---- */
  function encodeConfig(cfg) {
    var min = {}, k;
    for (k in cfg) if (JSON.stringify(cfg[k]) !== JSON.stringify(DEFAULTS[k])) min[k] = cfg[k];
    var json = JSON.stringify(min);
    var b64 = btoa(unescape(encodeURIComponent(json)));
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodeConfig(s) {
    try {
      var b64 = String(s).replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      return JSON.parse(decodeURIComponent(escape(atob(b64))));
    } catch (e) { return null; }
  }

  /* =======================================================================
     3. CSS GENERATION
     ===================================================================== */
  var ANCHORS = {
    topleft: 'top:var(--oy);left:var(--ox);transform-origin:top left',
    topcenter: 'top:var(--oy);left:50%;margin-left:calc(var(--cardw) / -2);transform-origin:top center',
    topright: 'top:var(--oy);right:var(--ox);transform-origin:top right',
    midleft: 'top:50%;left:var(--ox);transform:translateY(-50%);transform-origin:left center',
    center: 'top:50%;left:50%;margin-left:calc(var(--cardw) / -2);transform:translateY(-50%);transform-origin:center',
    midright: 'top:50%;right:var(--ox);transform:translateY(-50%);transform-origin:right center',
    bottomleft: 'bottom:var(--oy);left:var(--ox);transform-origin:bottom left',
    bottomcenter: 'bottom:var(--oy);left:50%;margin-left:calc(var(--cardw) / -2);transform-origin:bottom center',
    bottomright: 'bottom:var(--oy);right:var(--ox);transform-origin:bottom right'
  };

  function paletteOf(cfg) {
    var p = null;
    for (var i = 0; i < D.PALETTES.length; i++) if (D.PALETTES[i].id === cfg.palette) { p = D.PALETTES[i]; break; }
    var c = clone(p ? p.c : D.PALETTES[0].c), k;
    if (cfg.colors) for (k in cfg.colors) if (cfg.colors[k]) c[k] = cfg.colors[k];
    return c;
  }

  function colorVars(c) {
    var v = [];
    v.push('--c-bg:' + c.bg, '--c-card:' + c.card, '--c-accent:' + c.accent, '--c-accent2:' + c.accent2,
      '--c-text:' + c.text, '--c-dim:' + c.dim, '--c-track:' + c.track,
      '--c-fill1:' + c.fill1, '--c-fill2:' + c.fill2, '--c-win:' + c.win);
    [10, 14, 18, 22, 26, 35, 45, 50, 55, 60, 70].forEach(function (a) { v.push('--a-' + a + ':' + rgba(c.accent, a / 100)); });
    [22, 26, 45].forEach(function (a) { v.push('--a2-' + a + ':' + rgba(c.accent2, a / 100)); });
    [7, 8, 10, 12, 14, 16, 22, 30, 35].forEach(function (a) { v.push('--t-' + (a < 10 ? '0' + a : a) + ':' + rgba(c.text, a / 100)); });
    [55, 60, 62, 70, 75, 85, 88, 92, 95].forEach(function (a) { v.push('--card-' + a + ':' + rgba(c.card, a / 100)); });
    v.push('--bg-92:' + rgba(c.bg, 0.92));
    [35, 55, 60, 75, 85].forEach(function (a) { v.push('--f1-' + a + ':' + rgba(c.fill1, a / 100)); });
    v.push('--w-16:' + rgba(c.win, 0.16), '--w-55:' + rgba(c.win, 0.55));
    /* solid blends (no color-mix needed) */
    v.push('--mix-a22:' + mix(c.accent, c.card, 0.22));
    v.push('--mix-a26:' + mix(c.accent, c.card, 0.26));
    v.push('--mix-a2-22:' + mix(c.accent2, c.card, 0.22));
    v.push('--mix-a2-26:' + mix(c.accent2, c.card, 0.26));
    v.push('--mix-t08:' + mix(c.text, c.card, 0.08));
    v.push('--track-dark:' + mix('#000000', c.track, 0.35));
    return v.join(';');
  }

  /* prefix every top-level selector so an instance never leaks styles */
  function prefixCss(css, sel) {
    return String(css).replace(/([^{}]+)\{([^{}]*)\}/g, function (m, s, body) {
      var parts = s.split(',').map(function (x) {
        x = x.trim();
        if (!x) return '';
        return sel + ' ' + x;
      }).filter(Boolean);
      return parts.join(',') + '{' + body + '}';
    });
  }

  function fxById(id) {
    for (var i = 0; i < D.EFFECTS.length; i++) if (D.EFFECTS[i].id === id) return D.EFFECTS[i];
    return null;
  }
  function skinById(id) {
    for (var i = 0; i < D.SKINS.length; i++) if (D.SKINS[i].id === id) return D.SKINS[i];
    return D.SKINS[0];
  }

  function kfBlock(name, kf) {
    var out = '@keyframes ' + name + '{', k;
    for (k in kf) out += k + '{' + kf[k] + '}';
    return out + '}';
  }

  /* keyframes referenced by skins / effect "extra" css */
  var SHARED_KF = [
    '@keyframes sbp-spin{to{transform:rotate(360deg)}}',
    '@keyframes sbp-sweep{0%{left:-60%}100%{left:130%}}',
    '@keyframes sbp-scan{0%{background-position:0 0}100%{background-position:0 300px}}',
    '@keyframes sbp-bgshift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}',
    '@keyframes sbp-aurora{0%,100%{transform:translate3d(0,0,0) scale(1)}33%{transform:translate3d(6%,-4%,0) scale(1.12)}66%{transform:translate3d(-5%,5%,0) scale(1.05)}}',
    '@keyframes sbp-grid{0%{background-position:0 0}100%{background-position:0 22px}}',
    '@keyframes sbp-grain{0%{transform:translate(0,0)}25%{transform:translate(-1px,1px)}50%{transform:translate(1px,-1px)}75%{transform:translate(-1px,-1px)}100%{transform:translate(0,0)}}',
    '@keyframes sbp-vig{0%,100%{opacity:.6}50%{opacity:1}}',
    '@keyframes sbp-marq{0%{background-position:0 100%}100%{background-position:18px 100%}}',
    '@keyframes sbp-ripple{0%{transform:scale(.98);opacity:.7}100%{transform:scale(1.12);opacity:0}}',
    '@keyframes sbp-stripes{0%{background-position:0 0}100%{background-position:28px 0}}',
    '@keyframes sbp-shimmer{0%{transform:translateX(-120%)}100%{transform:translateX(420%)}}',
    '@keyframes sbp-liquid{0%,100%{transform:translateX(0)}50%{transform:translateX(12px)}}',
    '@keyframes sbp-barpulse{0%,100%{filter:brightness(1)}50%{filter:brightness(1.35)}}',
    '@keyframes sbp-leadpulse{0%,100%{transform:scale(1)}50%{transform:scale(1.025)}}',
    '@keyframes sbp-rank{0%{transform:translateY(10px) scale(.96)}60%{transform:translateY(-4px) scale(1.04)}100%{transform:none}}',
    '@keyframes sbp-tglow{0%,100%{text-shadow:0 0 6px var(--a-50)}50%{text-shadow:0 0 22px var(--c-accent),0 0 40px var(--a-60)}}',
    '@keyframes sbp-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}',
    '@keyframes sbp-twinkle{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.55;transform:scale(1.25)}}',
    '@keyframes sbp-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-6px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}',
    '@keyframes sbp-pop{0%{transform:scale(1)}45%{transform:scale(1.18)}100%{transform:scale(1)}}',
    '@keyframes sbp-optin{0%{opacity:0;transform:translateY(12px)}100%{opacity:1;transform:none}}',
    '@keyframes sbp-flash{0%{opacity:0}18%{opacity:1}100%{opacity:0}}'
  ].join('');

  function buildCSS(cfg, rootSel, embed) {
    var c = paletteOf(cfg);
    var skin = skinById(cfg.skin);
    var anchor = ANCHORS[cfg.position] || ANCHORS.topright;
    var fin = fxById(cfg.fxIn), fidle = fxById(cfg.fxIdle), fbar = fxById(cfg.fxBar),
      flead = fxById(cfg.fxLeader), fout = fxById(cfg.fxOut);
    var css = [];

    if (!embed) {
      css.push('html,body{margin:0;padding:0;width:100%;height:100%;background:transparent;overflow:hidden}');
      css.push('body{-webkit-font-smoothing:antialiased}');
    }

    /* ---- variables + root ---- */
    css.push(rootSel + '{' + colorVars(c) + ';' +
      '--ox:' + cfg.offsetX + 'px;--oy:' + cfg.offsetY + 'px;--cardw:' + cfg.width + 'px;' +
      '--scale:' + cfg.scale + ';--radius:' + cfg.radius + 'px;--pad:' + cfg.pad + 'px;--gap:' + cfg.gap + 'px;' +
      '--barh:' + cfg.barHeight + 'px;--titlefs:' + cfg.titleSize + 'px;--optfs:' + cfg.optSize + 'px;' +
      '--in-dur:' + cfg.inDur + 'ms;--out-dur:' + cfg.outDur + 'ms;--stagger:' + cfg.stagger + 'ms;' +
      '--bar-dur:' + cfg.barDur + 'ms;--bar-ease:' + cfg.barEase + ';' +
      '--in-ease:' + ((fin && fin.ease) || 'cubic-bezier(.2,.9,.25,1)') + ';' +
      '--out-ease:' + ((fout && fout.ease) || 'cubic-bezier(.4,0,.8,.3)') + ';' +
      'position:' + (embed ? 'absolute' : 'fixed') + ';inset:0;pointer-events:none;' +
      'font-family:' + JSON.stringify(cfg.font) + ',system-ui,-apple-system,Segoe UI,Roboto,sans-serif;' +
      'color:' + c.text + ';opacity:' + cfg.opacity + ';z-index:2147483000;' +
      'letter-spacing:' + cfg.letterSpacing + 'em}');

    /* ---- structure ---- */
    css.push(prefixCss([
      '.sbp-stage{position:absolute;inset:0}',
      '.sbp-wrap{position:absolute;width:var(--cardw);' + anchor + '}',
      '.sbp-anim{will-change:transform,opacity}',
      '.sbp-card{position:relative;border-radius:var(--radius);padding:var(--pad);box-sizing:border-box}',
      '.sbp-fx-under{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;z-index:0}',
      '.sbp-fx-over{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:3}',
      '.sbp-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;border-radius:inherit}',
      /* celebratory rim pulse - never covers the text */
      '.sbp-flash{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:5;opacity:0;' +
      'box-shadow:inset 0 0 0 3px var(--c-win),inset 0 0 44px var(--w-55);' +
      'background:radial-gradient(120% 90% at 50% 50%,transparent 58%,var(--w-16) 100%)}',
      '.sbp-flash.go{animation:sbp-flash .9s ease-out}',
      '.sbp-inner{position:relative;z-index:2}',
      '.sbp-header{display:flex;align-items:center;gap:10px;margin-bottom:var(--gap)}',
      '.sbp-title{flex:1 1 auto;min-width:0;font-size:var(--titlefs);font-weight:' + cfg.titleWeight + ';line-height:1.2;' +
      (cfg.uppercaseTitle ? 'text-transform:uppercase;' : '') + 'overflow-wrap:break-word}',
      '.sbp-timer{flex:0 0 auto;font-size:calc(var(--optfs)*.95);font-weight:700;color:var(--c-accent);font-variant-numeric:tabular-nums;display:flex;align-items:center;gap:6px}',
      '.sbp-timer.hide{display:none}',
      '.sbp-ring{display:block}',
      '.sbp-ring circle{fill:none;stroke-width:3.5}',
      '.sbp-ring .bg{stroke:var(--c-track)}',
      '.sbp-ring .fg{stroke:var(--c-accent);transition:stroke-dashoffset .3s linear;transform:rotate(-90deg);transform-origin:50% 50%}',
      '.sbp-tbar{position:relative;height:4px;border-radius:999px;background:var(--c-track);margin-bottom:var(--gap);overflow:hidden}',
      '.sbp-tbar.hide{display:none}',
      '.sbp-tbar i{position:absolute;left:0;top:0;bottom:0;background:var(--c-accent);width:100%;border-radius:inherit;transition:width .3s linear}',
      '.sbp-options{display:flex;flex-direction:column;gap:var(--gap)}',
      /* min-width:0 lets rows shrink inside grid/row layouts instead of
         pushing their min-content width past the card edge */
      '.sbp-opt{position:relative;box-sizing:border-box;min-width:0}',
      '.sbp-opt-top{display:flex;align-items:baseline;gap:8px;margin-bottom:4px;font-size:var(--optfs);font-weight:' + cfg.optWeight + '}',
      '.sbp-key{flex:0 0 auto;color:var(--c-accent);font-weight:800;white-space:nowrap}',
      '.sbp-label{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;' +
      (cfg.uppercaseOptions ? 'text-transform:uppercase;' : '') + '}',
      '.sbp-stats{flex:0 0 auto;display:flex;align-items:baseline;gap:9px;white-space:nowrap}',
      /* fixed-width right-aligned % column: the readout never shifts or collides
         with the vote count while numbers change or the bump animation plays */
      '.sbp-pct{font-weight:800;font-variant-numeric:tabular-nums;text-align:right;' +
      'min-width:' + (3.1 + cfg.decimals * 0.72).toFixed(2) + 'em}',
      '.sbp-votes{color:var(--c-dim);font-size:.86em;font-variant-numeric:tabular-nums}',
      '.sbp-bar{position:relative;height:var(--barh);border-radius:calc(var(--radius) * .5);background:var(--c-track);overflow:hidden}',
      '.sbp-fill{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--c-fill1);border-radius:inherit;' +
      'transition:width var(--bar-dur) var(--bar-ease),height var(--bar-dur) var(--bar-ease)}',
      '.sbp-footer{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-top:var(--gap);' +
      'font-size:calc(var(--optfs)*.82);color:var(--c-dim)}',
      '.sbp-footer.hide{display:none}',
      '.sbp-status{color:var(--c-accent);font-weight:700}',
      '.sbp-cp{font-size:calc(var(--optfs)*.78);color:var(--c-dim);margin-top:4px;display:flex;gap:5px;align-items:center}',
      '.sbp-cp.hide{display:none}',
      cfg.textShadow ? '.sbp-inner{text-shadow:0 2px 8px rgba(0,0,0,.65)}' : ''
    ].filter(Boolean).join(''), rootSel));

    /* ---- skin ---- */
    css.push(prefixCss(skin.css, rootSel));

    /* ---- entrance / exit ---- */
    if (fin && fin.kf) {
      css.push(kfBlock('sbp-in-' + fin.id, fin.kf));
      css.push(prefixCss('.sbp-stage.sbp-in .sbp-anim{animation:sbp-in-' + fin.id + ' ' +
        (fin.dur ? fin.dur + 'ms' : 'var(--in-dur)') + ' var(--in-ease) both}', rootSel));
    }
    if (fin && fin.extra) css.push(prefixCss(fin.extra.replace(/\.sbp-in-[A-Za-z]+\s/g, '.sbp-stage.sbp-in '), rootSel));
    if (fout && fout.kf) {
      css.push(kfBlock('sbp-out-' + fout.id, fout.kf));
      css.push(prefixCss('.sbp-stage.sbp-out .sbp-anim{animation:sbp-out-' + fout.id + ' ' +
        (fout.dur ? fout.dur + 'ms' : 'var(--out-dur)') + ' var(--out-ease) both}', rootSel));
    }
    if (fout && fout.extra) css.push(prefixCss(fout.extra.replace(/\.sbp-out-[A-Za-z]+\s/g, '.sbp-stage.sbp-out '), rootSel));

    /* staggered option cascade */
    if (cfg.staggerOptions) {
      css.push(prefixCss('.sbp-stage.sbp-in .sbp-opt{animation:sbp-optin var(--in-dur) var(--in-ease) both;' +
        'animation-delay:calc(var(--stagger) * var(--i))}', rootSel));
    }

    /* ---- idle ---- */
    if (fidle && fidle.kf) {
      css.push(kfBlock('sbp-idle-' + fidle.id, fidle.kf));
      css.push(prefixCss('.sbp-card{animation:sbp-idle-' + fidle.id + ' ' +
        (fidle.dur ? fidle.dur + 'ms' : '3000ms') + ' ' + (fidle.ease || 'ease-in-out') + ' infinite}', rootSel));
    }
    if (fidle && fidle.extra) css.push(prefixCss(fidle.extra, rootSel));

    /* ---- bar + leader ---- */
    if (fbar && fbar.extra) css.push(prefixCss(fbar.extra, rootSel));
    if (cfg.leaderHighlight && flead && flead.extra) css.push(prefixCss(flead.extra, rootSel));

    /* ---- winner ---- */
    css.push(prefixCss([
      '.sbp-opt.winner .sbp-label{color:var(--c-win);font-weight:900}',
      '.sbp-opt.winner .sbp-fill{background:var(--c-win)!important;box-shadow:0 0 20px var(--w-55)}',
      '.sbp-opt.dim{opacity:.45;filter:saturate(.5)}',
      '.sbp-votes.bump,.sbp-pct.bump{animation:sbp-pop .42s cubic-bezier(.34,1.56,.64,1)}'
    ].join(''), rootSel));

    css.push(SHARED_KF);
    return css.join('\n');
  }

  /* ---- google font loading ---- */
  var loadedFonts = {};
  function loadFont(family, extra) {
    if (!family || loadedFonts[family]) return;
    loadedFonts[family] = 1;
    var fam = String(family).replace(/\s+/g, '+');
    var href = 'https://fonts.googleapis.com/css2?family=' + fam + ':wght@300;400;500;600;700;800;900&display=swap';
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = href; l.setAttribute('data-sbpoll-font', family);
    l.onerror = function () {
      /* some families have no weight axis - retry plain */
      var l2 = document.createElement('link');
      l2.rel = 'stylesheet'; l2.href = 'https://fonts.googleapis.com/css2?family=' + fam + '&display=swap';
      document.head.appendChild(l2);
    };
    document.head.appendChild(l);
    if (extra) {
      var l3 = document.createElement('link');
      l3.rel = 'stylesheet'; l3.href = extra;
      document.head.appendChild(l3);
    }
  }

  /* =======================================================================
     4. PARTICLES
     ===================================================================== */
  function Particles(canvas, cfg) {
    this.cv = canvas;
    this.ctx = canvas.getContext('2d');
    this.ps = [];
    this.burstPs = [];
    this.raf = 0;
    this.w = 1; this.h = 1; this.dpr = Math.min(root.devicePixelRatio || 1, 2);
    this.setConfig(cfg);
  }
  Particles.prototype.setConfig = function (cfg) {
    this.cfg = cfg;
    var c = paletteOf(cfg);
    this.cols = [c.accent, c.accent2, c.fill1, c.fill2, c.win];
    this.mode = cfg.fxParticle || 'pNone';
    this.ps = [];
    this.cols2 = c;
    this.resize();
    this.start();
  };
  Particles.prototype.resize = function () {
    /* offsetWidth/Height, not getBoundingClientRect: the card may be mid-animation
       or inside a scaled stage, and a transformed rect would mis-size the canvas. */
    var par = this.cv.parentNode;
    this.w = Math.max(10, (par && par.offsetWidth) || 400);
    this.h = Math.max(10, (par && par.offsetHeight) || 200);
    this.cv.width = Math.round(this.w * this.dpr);
    this.cv.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    if (this.mode === 'pMatrix' || this.mode === 'pBits') this.cols_n = Math.max(4, Math.floor(this.w / 14));
  };
  Particles.prototype.count = function () {
    var base = { pConfetti: 40, pSnow: 45, pEmbers: 36, pStars: 60, pBubbles: 26, pMatrix: 0, pSparks: 34, pOrbs: 7, pRain: 60, pPetals: 22, pFireflies: 20, pHearts: 18, pDust: 40, pBits: 0 };
    return Math.round((base[this.mode] || 0) * (this.cfg.particleDensity || 1));
  };
  Particles.prototype.rnd = function (a, b) { return a + Math.random() * (b - a); };
  Particles.prototype.spawn = function (first) {
    var p = {}, m = this.mode, R = this.rnd.bind(this);
    p.c = this.cols[Math.floor(Math.random() * this.cols.length)];
    p.x = R(0, this.w); p.y = first ? R(0, this.h) : -10;
    p.a = R(0.45, 1); p.r = R(1, 3); p.vx = 0; p.vy = 0; p.rot = R(0, Math.PI * 2); p.vr = R(-0.08, 0.08);
    p.ph = R(0, Math.PI * 2);
    if (m === 'pConfetti') { p.vy = R(0.6, 1.9); p.vx = R(-0.5, 0.5); p.w = R(4, 8); p.hh = R(6, 11); }
    else if (m === 'pSnow') { p.vy = R(0.25, 0.8); p.vx = R(-0.2, 0.2); p.r = R(1.2, 3); p.c = '#ffffff'; }
    else if (m === 'pEmbers') { p.y = first ? R(0, this.h) : this.h + 8; p.vy = -R(0.35, 1.1); p.vx = R(-0.3, 0.3); p.r = R(1, 2.6); }
    else if (m === 'pStars') { p.y = R(0, this.h); p.r = R(0.6, 1.7); p.tw = R(0.01, 0.045); p.c = '#ffffff'; }
    else if (m === 'pBubbles') { p.y = first ? R(0, this.h) : this.h + 12; p.vy = -R(0.3, 0.9); p.vx = R(-0.25, 0.25); p.r = R(3, 10); }
    else if (m === 'pSparks') { p.y = first ? R(0, this.h) : R(0, this.h); p.vx = R(-1.6, 1.6); p.vy = R(-1.6, 1.6); p.life = R(20, 60); p.r = R(0.7, 1.7); }
    else if (m === 'pOrbs') { p.y = R(0, this.h); p.r = R(22, 60); p.vx = R(-0.18, 0.18); p.vy = R(-0.14, 0.14); p.a = R(0.1, 0.26); }
    else if (m === 'pRain') { p.vy = R(3.2, 6.5); p.vx = R(-0.4, -0.1); p.len = R(7, 16); p.a = R(0.2, 0.5); p.c = this.cols2.accent; }
    else if (m === 'pPetals') { p.vy = R(0.4, 1.1); p.vx = R(-0.4, 0.4); p.w = R(5, 10); p.hh = R(3, 6); }
    else if (m === 'pFireflies') { p.y = R(0, this.h); p.vx = R(-0.25, 0.25); p.vy = R(-0.25, 0.25); p.r = R(1.2, 2.6); p.tw = R(0.015, 0.05); }
    else if (m === 'pHearts') { p.y = first ? R(0, this.h) : this.h + 10; p.vy = -R(0.3, 0.8); p.vx = R(-0.3, 0.3); p.r = R(4, 8); }
    else if (m === 'pDust') { p.y = R(0, this.h); p.vx = R(-0.12, 0.12); p.vy = R(-0.1, 0.1); p.r = R(0.5, 1.5); p.a = R(0.15, 0.5); p.c = '#ffffff'; }
    return p;
  };
  Particles.prototype.start = function () {
    var self = this;
    if (this.raf) { cancelAnimationFrame(this.raf); this.raf = 0; }
    this.ctx.clearRect(0, 0, this.w, this.h);
    if (this.mode === 'pNone' || !this.mode) { this.cv.style.display = 'none'; return; }
    this.cv.style.display = '';
    this.cv.style.opacity = this.cfg.particleOpacity;
    var n = this.count();
    this.ps = [];
    for (var i = 0; i < n; i++) this.ps.push(this.spawn(true));
    if (this.mode === 'pMatrix' || this.mode === 'pBits') {
      this.cols_n = Math.max(4, Math.floor(this.w / 14));
      this.drops = [];
      for (var j = 0; j < this.cols_n; j++) this.drops.push(Math.random() * this.h);
    }
    var loop = function () { self.step(); self.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  };
  Particles.prototype.stop = function () { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; };
  Particles.prototype.burst = function (x, y) {
    var n = 70, R = this.rnd.bind(this);
    for (var i = 0; i < n; i++) {
      this.burstPs.push({
        x: x === undefined ? this.w / 2 : x, y: y === undefined ? this.h / 2 : y,
        vx: R(-4.5, 4.5), vy: R(-6.5, 1), w: R(4, 9), hh: R(5, 12),
        rot: R(0, 6.28), vr: R(-0.25, 0.25), life: R(50, 110),
        c: this.cols[Math.floor(Math.random() * this.cols.length)]
      });
    }
    if (!this.raf) {
      var self = this;
      this.cv.style.display = '';
      this.cv.style.opacity = Math.max(this.cfg.particleOpacity, 0.9);
      var loop = function () { self.step(); self.raf = requestAnimationFrame(loop); };
      this.raf = requestAnimationFrame(loop);
    }
  };
  Particles.prototype.step = function () {
    var x = this.ctx, m = this.mode, i, p;
    x.clearRect(0, 0, this.w, this.h);

    if (m === 'pMatrix' || m === 'pBits') {
      var chars = m === 'pMatrix' ? 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿABCDEF0123456789' : '01';
      x.font = '12px monospace';
      for (i = 0; i < (this.drops || []).length; i++) {
        var ch = chars[Math.floor(Math.random() * chars.length)];
        x.fillStyle = this.cols2.accent;
        x.globalAlpha = 0.85;
        x.fillText(ch, i * 14 + 2, this.drops[i]);
        x.globalAlpha = 1;
        this.drops[i] += m === 'pMatrix' ? 9 : 7;
        if (this.drops[i] > this.h + Math.random() * 120) this.drops[i] = -Math.random() * 40;
      }
    }

    for (i = this.ps.length - 1; i >= 0; i--) {
      p = this.ps[i];
      p.ph += 0.03;
      if (m === 'pConfetti') {
        p.y += p.vy; p.x += p.vx + Math.sin(p.ph) * 0.5; p.rot += p.vr;
        x.save(); x.translate(p.x, p.y); x.rotate(p.rot);
        x.globalAlpha = p.a; x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.hh / 2, p.w, p.hh); x.restore();
      } else if (m === 'pSnow' || m === 'pDust') {
        p.y += p.vy; p.x += p.vx + Math.sin(p.ph) * (m === 'pSnow' ? 0.4 : 0.15);
        x.globalAlpha = p.a; x.fillStyle = p.c;
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.2832); x.fill();
      } else if (m === 'pEmbers') {
        p.y += p.vy; p.x += p.vx + Math.sin(p.ph) * 0.4; p.a -= 0.004;
        x.globalAlpha = Math.max(0, p.a); x.fillStyle = p.c;
        x.shadowBlur = 8; x.shadowColor = p.c;
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.2832); x.fill();
        x.shadowBlur = 0;
      } else if (m === 'pStars' || m === 'pFireflies') {
        if (m === 'pFireflies') { p.x += p.vx; p.y += p.vy; if (Math.random() < 0.02) { p.vx = this.rnd(-0.3, 0.3); p.vy = this.rnd(-0.3, 0.3); } }
        var tw = 0.55 + 0.45 * Math.sin(p.ph * (p.tw * 40));
        x.globalAlpha = p.a * tw; x.fillStyle = m === 'pFireflies' ? this.cols2.win : '#fff';
        x.shadowBlur = m === 'pFireflies' ? 10 : 4; x.shadowColor = x.fillStyle;
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.2832); x.fill(); x.shadowBlur = 0;
      } else if (m === 'pBubbles') {
        p.y += p.vy; p.x += p.vx + Math.sin(p.ph) * 0.5;
        x.globalAlpha = p.a * 0.6; x.strokeStyle = p.c; x.lineWidth = 1.2;
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.2832); x.stroke();
      } else if (m === 'pSparks') {
        p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.life--;
        x.globalAlpha = Math.max(0, p.life / 60); x.strokeStyle = p.c; x.lineWidth = p.r;
        x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * 2.5, p.y - p.vy * 2.5); x.stroke();
      } else if (m === 'pOrbs') {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -p.r) p.x = this.w + p.r; if (p.x > this.w + p.r) p.x = -p.r;
        if (p.y < -p.r) p.y = this.h + p.r; if (p.y > this.h + p.r) p.y = -p.r;
        var g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, rgba(p.c, p.a)); g.addColorStop(1, rgba(p.c, 0));
        x.globalAlpha = 1; x.fillStyle = g;
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.2832); x.fill();
      } else if (m === 'pRain') {
        p.y += p.vy; p.x += p.vx;
        x.globalAlpha = p.a; x.strokeStyle = p.c; x.lineWidth = 1.1;
        x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * 2, p.y - p.len); x.stroke();
      } else if (m === 'pPetals') {
        p.y += p.vy; p.x += p.vx + Math.sin(p.ph) * 0.8; p.rot += p.vr;
        x.save(); x.translate(p.x, p.y); x.rotate(p.rot);
        x.globalAlpha = p.a; x.fillStyle = p.c;
        x.beginPath(); x.ellipse(0, 0, p.w / 2, p.hh / 2, 0, 0, 6.2832); x.fill(); x.restore();
      } else if (m === 'pHearts') {
        p.y += p.vy; p.x += p.vx + Math.sin(p.ph) * 0.6;
        x.globalAlpha = p.a; x.fillStyle = p.c;
        x.font = (p.r * 2.4) + 'px serif';
        x.fillText('\u2665', p.x, p.y);
      }
      x.globalAlpha = 1;
      /* recycle */
      var out = (p.y > this.h + 24 && (p.vy > 0)) || (p.y < -24 && p.vy < 0) ||
        (p.a <= 0) || (p.life !== undefined && p.life <= 0);
      if (out) this.ps[i] = this.spawn(false);
    }

    /* winner burst */
    for (i = this.burstPs.length - 1; i >= 0; i--) {
      p = this.burstPs[i];
      p.vy += 0.16; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
      x.save(); x.translate(p.x, p.y); x.rotate(p.rot);
      x.globalAlpha = Math.max(0, Math.min(1, p.life / 45)); x.fillStyle = p.c;
      x.fillRect(-p.w / 2, -p.hh / 2, p.w, p.hh); x.restore();
      x.globalAlpha = 1;
      if (p.life <= 0 || p.y > this.h + 40) this.burstPs.splice(i, 1);
    }
    if (this.mode === 'pNone' && !this.burstPs.length) this.stop();
  };

  /* =======================================================================
     5. POLL DATA NORMALISER
     ===================================================================== */
  function findPollObj(d) {
    if (!d || typeof d !== 'object') return null;
    if (Array.isArray(d.choices)) return d;
    var k;
    for (k in d) {
      if (d[k] && typeof d[k] === 'object' && Array.isArray(d[k].choices)) return d[k];
    }
    return null;
  }
  function num(v) { v = Number(v); return isFinite(v) ? v : 0; }
  function normalizePoll(data, type) {
    var src = findPollObj(data) || {};
    var raw = src.choices || [];
    var choices = raw.map(function (ch, i) {
      var votes = ch.votes !== undefined ? num(ch.votes) : (num(ch.Votes) + 0);
      var cp = num(ch.channel_points_votes !== undefined ? ch.channel_points_votes : ch.channelPointsVotes);
      return {
        id: ch.id || ch.Id || ('c' + i),
        title: String(ch.title !== undefined ? ch.title : (ch.Title || ('Option ' + (i + 1)))),
        votes: votes, cp: cp, idx: i
      };
    });
    var total = choices.reduce(function (a, b) { return a + b.votes; }, 0);
    var cpv = src.channel_points_voting || src.channelPointsVoting || {};
    var win = src.winningChoice || src.winning_choice || null;
    return {
      id: src.id || src.Id || 'poll',
      title: String(src.title !== undefined ? src.title : 'Poll'),
      choices: choices,
      total: total,
      startedAt: src.started_at || src.startedAt || null,
      endsAt: src.ends_at || src.endsAt || null,
      endedAt: src.ended_at || src.endedAt || null,
      status: src.status || (type === 'PollCompleted' ? 'COMPLETED' : (type === 'PollTerminated' ? 'TERMINATED' : 'ACTIVE')),
      cpEnabled: !!(cpv.is_enabled || cpv.isEnabled),
      cpPerVote: num(cpv.amount_per_vote || cpv.amountPerVote),
      winnerId: win ? (win.id || win.Id) : null,
      winnerTitle: win ? win.title : null,
      type: type || ''
    };
  }

  /* =======================================================================
     6. OVERLAY RENDERER
     ===================================================================== */
  var instanceSeq = 0;

  function Overlay(opts) {
    opts = opts || {};
    this.embed = !!opts.embed;
    this.cfg = merge(opts.cfg);
    this.uid = 'sbp-' + (++instanceSeq);
    this.mount = opts.mount || document.body;
    this.poll = null;
    this.phase = 'idle';
    this.prevVotes = {};
    this.prevLeader = null;
    this.hideTimer = 0;
    this.tick = 0;
    this._build();
    this.applyConfig(this.cfg);
  }

  Overlay.prototype._build = function () {
    var r = document.createElement('div');
    r.id = this.uid;
    r.className = 'sbp-root';
    r.innerHTML =
      '<div class="sbp-stage">' +
      '<div class="sbp-wrap"><div class="sbp-anim"><div class="sbp-card">' +
      '<div class="sbp-fx-under"></div>' +
      '<canvas class="sbp-canvas"></canvas>' +
      '<div class="sbp-fx-over"></div>' +
      '<div class="sbp-flash"></div>' +
      '<div class="sbp-inner">' +
      '<div class="sbp-tbar hide"><i></i></div>' +
      '<div class="sbp-header"><div class="sbp-title"></div><div class="sbp-timer"></div></div>' +
      '<div class="sbp-options"></div>' +
      '<div class="sbp-cp hide"></div>' +
      '<div class="sbp-footer"><span class="sbp-total"></span><span class="sbp-status"></span></div>' +
      '</div></div></div></div></div>';
    this.el = r;
    this.mount.appendChild(r);
    this.style = document.createElement('style');
    this.style.setAttribute('data-sbpoll', this.uid);
    document.head.appendChild(this.style);

    this.$ = {
      stage: r.querySelector('.sbp-stage'),
      wrap: r.querySelector('.sbp-wrap'),
      card: r.querySelector('.sbp-card'),
      canvas: r.querySelector('.sbp-canvas'),
      flash: r.querySelector('.sbp-flash'),
      title: r.querySelector('.sbp-title'),
      timer: r.querySelector('.sbp-timer'),
      tbar: r.querySelector('.sbp-tbar'),
      tbarFill: r.querySelector('.sbp-tbar i'),
      options: r.querySelector('.sbp-options'),
      cp: r.querySelector('.sbp-cp'),
      footer: r.querySelector('.sbp-footer'),
      total: r.querySelector('.sbp-total'),
      status: r.querySelector('.sbp-status')
    };
    this.particles = new Particles(this.$.canvas, this.cfg);
    this.$.stage.style.display = 'none';
    var self = this;
    this._onResize = function () { self.particles.resize(); };
    root.addEventListener('resize', this._onResize);
  };

  Overlay.prototype.applyConfig = function (cfg) {
    this.cfg = merge(cfg || this.cfg);
    loadFont(this.cfg.font, this.cfg.fontUrlExtra);
    this.style.textContent = buildCSS(this.cfg, '#' + this.uid, this.embed);
    this.particles.setConfig(this.cfg);
    if (this.poll) this.render();
    else if (this.cfg.showWhileIdle) this.showIdlePlaceholder();
    else if (this.phase === 'idle') this.$.stage.style.display = 'none';
    var self = this;
    setTimeout(function () { self.particles.resize(); }, 60);
  };

  Overlay.prototype.showIdlePlaceholder = function () {
    this.poll = {
      id: 'idle', title: this.cfg.customTitle || 'Poll', choices: [], total: 0,
      status: 'IDLE', cpEnabled: false, choicesEmpty: true
    };
    this.phase = 'active';
    this.$.stage.style.display = '';
    this.render();
  };

  /* ---- timer ---- */
  Overlay.prototype._startTicker = function () {
    var self = this;
    this._stopTicker();
    this.tick = setInterval(function () { self._renderTimer(); }, 200);
    this._renderTimer();
  };
  Overlay.prototype._stopTicker = function () { if (this.tick) clearInterval(this.tick); this.tick = 0; };

  Overlay.prototype._renderTimer = function () {
    var c = this.cfg, p = this.poll;
    var on = c.showTimer && c.timerStyle !== 'none' && p && this.phase === 'active' && p.endsAt;
    this.$.timer.classList.toggle('hide', !(on && c.timerStyle !== 'bar'));
    this.$.tbar.classList.toggle('hide', !(on && c.timerStyle === 'bar'));
    if (!on) return;
    var end = Date.parse(p.endsAt), start = Date.parse(p.startedAt || '');
    if (!isFinite(end)) { this.$.timer.classList.add('hide'); this.$.tbar.classList.add('hide'); return; }
    var now = Date.now();
    var left = Math.max(0, end - now);
    var dur = isFinite(start) && end > start ? end - start : 0;
    var frac = dur > 0 ? Math.max(0, Math.min(1, left / dur)) : 0;
    var secs = Math.ceil(left / 1000);
    var mm = Math.floor(secs / 60), ss = secs % 60;
    var txt = mm > 0 ? (mm + ':' + (ss < 10 ? '0' : '') + ss) : (secs + 's');

    if (c.timerStyle === 'text') {
      this.$.timer.textContent = txt;
    } else if (c.timerStyle === 'ring') {
      var R = 13, CIRC = 2 * Math.PI * R;
      if (!this._ring) {
        this.$.timer.innerHTML = '<svg class="sbp-ring" width="32" height="32" viewBox="0 0 32 32">' +
          '<circle class="bg" cx="16" cy="16" r="' + R + '"></circle>' +
          '<circle class="fg" cx="16" cy="16" r="' + R + '" stroke-dasharray="' + CIRC.toFixed(1) + '" stroke-dashoffset="0"></circle>' +
          '</svg><span class="sbp-ringtxt"></span>';
        this._ring = this.$.timer.querySelector('.fg');
      }
      this._ring.setAttribute('stroke-dashoffset', (CIRC * (1 - frac)).toFixed(1));
      var rt = this.$.timer.querySelector('.sbp-ringtxt');
      if (rt) rt.textContent = txt;
    } else if (c.timerStyle === 'bar') {
      this.$.tbarFill.style.width = (frac * 100).toFixed(2) + '%';
    }
    if (left <= 0) this._stopTicker();
  };

  /* ---- main render ---- */
  Overlay.prototype.render = function () {
    var c = this.cfg, p = this.poll;
    if (!p) return;
    var ended = this.phase === 'ended';

    /* title */
    var t = c.titleMode === 'custom' ? c.customTitle : p.title;
    this.$.title.textContent = (c.titlePrefix || '') + (t || '');

    /* choices order + cap */
    var list = p.choices.slice();
    if (c.sortBy === 'votes') list.sort(function (a, b) { return b.votes - a.votes || a.idx - b.idx; });
    if (c.maxOptions > 0) list = list.slice(0, c.maxOptions);

    var total = p.total || 0;
    var maxVotes = 0;
    p.choices.forEach(function (ch) { if (ch.votes > maxVotes) maxVotes = ch.votes; });
    var leaderId = null;
    if (maxVotes > 0) {
      for (var i = 0; i < p.choices.length; i++) if (p.choices[i].votes === maxVotes) { leaderId = p.choices[i].id; break; }
    }
    var winnerId = p.winnerId || (ended ? leaderId : null);

    /* rebuild rows when the option set changes */
    var sig = list.map(function (o) { return o.id; }).join('|') + '#' + list.length;
    if (this._sig !== sig) {
      this._sig = sig;
      this.$.options.innerHTML = '';
      var self = this;
      list.forEach(function (o, i) {
        var row = document.createElement('div');
        row.className = 'sbp-opt';
        row.style.setProperty('--i', i);
        row.setAttribute('data-id', o.id);
        row.innerHTML =
          '<div class="sbp-opt-top">' +
          '<span class="sbp-key"></span>' +
          '<span class="sbp-label"></span>' +
          '<span class="sbp-stats"><span class="sbp-pct"></span><span class="sbp-votes"></span></span>' +
          '</div><div class="sbp-bar"><div class="sbp-fill"></div></div>';
        self.$.options.appendChild(row);
      });
    }

    /* update rows */
    var rows = this.$.options.children;
    for (var r = 0; r < list.length; r++) {
      var o = list[r], row = rows[r];
      if (!row) continue;
      row.style.setProperty('--i', r);
      row.setAttribute('data-id', o.id);
      var pct = total > 0 ? (o.votes / total) * 100 : 0;
      var shown = pct > 0 && pct < 1.5 ? 1.5 : pct;

      var key = row.querySelector('.sbp-key');
      key.textContent = c.showKeys ? (r + 1) + ')' : '';
      key.style.display = c.showKeys ? '' : 'none';
      row.querySelector('.sbp-label').textContent = o.title;

      var pctEl = row.querySelector('.sbp-pct');
      var vEl = row.querySelector('.sbp-votes');
      pctEl.style.display = c.showPercent ? '' : 'none';
      vEl.style.display = c.showVotes ? '' : 'none';
      pctEl.textContent = pct.toFixed(c.decimals) + '%';
      vEl.textContent = o.votes === 1 ? '1 vote' : o.votes + ' votes';

      var fill = row.querySelector('.sbp-fill');
      fill.style.width = shown.toFixed(2) + '%';
      row.style.setProperty('--pct', shown.toFixed(2) + '%');

      /* bump animation when a vote lands */
      var was = this.prevVotes[o.id];
      if (was !== undefined && o.votes !== was) {
        bump(pctEl); bump(vEl);
      }
      this.prevVotes[o.id] = o.votes;

      var isLeader = c.leaderHighlight && !ended && leaderId === o.id && maxVotes > 0;
      row.classList.toggle('leader', isLeader);
      row.classList.toggle('winner', !!(ended && c.winnerReveal && winnerId === o.id));
      row.classList.toggle('dim', !!(ended && c.winnerReveal && winnerId && winnerId !== o.id));
    }

    /* leader change flash */
    if (leaderId && this.prevLeader && leaderId !== this.prevLeader) {
      var lr = this.$.options.querySelector('[data-id="' + cssEsc(leaderId) + '"]');
      if (lr) { lr.classList.remove('lead-new'); void lr.offsetWidth; lr.classList.add('lead-new'); }
    }
    this.prevLeader = leaderId;

    /* channel points note */
    var cpOn = c.showChannelPoints && p.cpEnabled;
    this.$.cp.classList.toggle('hide', !cpOn);
    if (cpOn) {
      var cpTotal = p.choices.reduce(function (a, b) { return a + b.cp; }, 0);
      this.$.cp.textContent = '\u2726 ' + c.labelCp +
        (p.cpPerVote ? ' \u00B7 ' + p.cpPerVote.toLocaleString() + ' pts/vote' : '') +
        (cpTotal ? ' \u00B7 ' + cpTotal.toLocaleString() + ' pts voted' : '');
    }

    /* footer */
    var showFooter = c.showTotal || c.showStatusLine;
    this.$.footer.classList.toggle('hide', !showFooter);
    this.$.total.textContent = c.showTotal ? (c.labelTotal + ': ' + total.toLocaleString()) : '';
    var st = '';
    if (c.showStatusLine) {
      if (ended) {
        var w = null;
        for (var q = 0; q < p.choices.length; q++) if (p.choices[q].id === winnerId) w = p.choices[q];
        st = w ? (c.labelWinner + ': ' + w.title) : c.labelEnded;
      } else if (p.status === 'IDLE') st = '';
      else st = '';
    }
    this.$.status.textContent = st;

    this._renderTimer();
  };

  function bump(el) { if (!el) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  function cssEsc(s) { return String(s).replace(/["\\]/g, '\\$&'); }

  /* ---- lifecycle ---- */
  Overlay.prototype.show = function (poll) {
    if (this.hideTimer) { clearTimeout(this.hideTimer); this.hideTimer = 0; }
    var fresh = !this.poll || this.poll.id !== poll.id;
    this.poll = poll;
    this.phase = 'active';
    if (fresh) { this.prevVotes = {}; this.prevLeader = null; this._sig = null; }
    this.$.stage.style.display = '';
    this.$.stage.classList.remove('sbp-out');
    if (fresh) {
      this.$.stage.classList.remove('sbp-in'); void this.$.stage.offsetWidth;
      this.$.stage.classList.add('sbp-in');
    }
    this.render();
    this._startTicker();
    var self = this;
    setTimeout(function () { self.particles.resize(); }, 50);
  };
  Overlay.prototype.update = function (poll) {
    if (!this.poll || this.phase === 'idle') return this.show(poll);
    var keep = this.poll.id === poll.id;
    this.poll = poll;
    if (!keep) { this.prevVotes = {}; this._sig = null; }
    if (this.phase !== 'ended') this.phase = 'active';
    this.render();
  };
  Overlay.prototype.end = function (poll) {
    if (poll) this.poll = poll;
    if (!this.poll) return;
    this.phase = 'ended';
    this._stopTicker();
    this.$.stage.style.display = '';
    this.render();
    if (this.cfg.winnerBurst) {
      this.particles.burst();
      var f = this.$.flash;
      f.classList.remove('go'); void f.offsetWidth; f.classList.add('go');
    }
    if (this.cfg.autoHide) {
      var self = this;
      if (this.hideTimer) clearTimeout(this.hideTimer);
      this.hideTimer = setTimeout(function () { self.hide(); }, Math.max(0, this.cfg.hideDelay * 1000));
    }
  };
  Overlay.prototype.hide = function () {
    if (this.phase === 'idle') return;
    var self = this, st = this.$.stage;
    this._stopTicker();
    st.classList.remove('sbp-in');
    st.classList.add('sbp-out');
    var wait = this.cfg.fxOut === 'outNone' ? 0 : this.cfg.outDur + 60;
    setTimeout(function () {
      self.phase = 'idle';
      st.classList.remove('sbp-out');
      if (self.cfg.showWhileIdle) { self.showIdlePlaceholder(); }
      else { st.style.display = 'none'; self.poll = null; self._sig = null; }
    }, wait);
  };
  Overlay.prototype.replayIn = function () {
    var st = this.$.stage;
    st.style.display = '';
    st.classList.remove('sbp-out', 'sbp-in'); void st.offsetWidth;
    st.classList.add('sbp-in');
  };
  Overlay.prototype.destroy = function () {
    this._stopTicker();
    this.particles.stop();
    root.removeEventListener('resize', this._onResize);
    if (this.el && this.el.parentNode) this.el.parentNode.removeChild(this.el);
    if (this.style && this.style.parentNode) this.style.parentNode.removeChild(this.style);
  };

  /* =======================================================================
     7. DEMO POLL
     ===================================================================== */
  var DEMO_TITLES = ['What should we play next?', 'Pick the next challenge', 'Which boss first?', 'Hardcore or chill run?'];
  var DEMO_OPTS = [
    ['Speedrun it', 'Full completion', '100% no deaths', 'Randomizer', 'Co-op chaos'],
    ['Pizza', 'Tacos', 'Sushi', 'Burgers', 'Noodles'],
    ['Red team', 'Blue team', 'Green team', 'Chaos mode', 'Spectate']
  ];
  function makeDemoPoll(n, durSec) {
    var set = DEMO_OPTS[Math.floor(Math.random() * DEMO_OPTS.length)];
    n = n || 4; durSec = durSec || 60;
    var ch = [];
    for (var i = 0; i < n; i++) ch.push({ id: 'd' + i, title: set[i % set.length], votes: 0, channel_points_votes: 0 });
    return {
      id: 'demo-' + Date.now(),
      title: DEMO_TITLES[Math.floor(Math.random() * DEMO_TITLES.length)],
      choices: ch,
      started_at: new Date().toISOString(),
      ends_at: new Date(Date.now() + durSec * 1000).toISOString(),
      channel_points_voting: { is_enabled: true, amount_per_vote: 100 }
    };
  }

  function Demo(overlay, opts) {
    this.ov = overlay; this.opts = opts || {}; this.t = []; this.raw = null;
  }
  Demo.prototype.stop = function () { this.t.forEach(clearTimeout); this.t = []; if (this.iv) clearInterval(this.iv); this.iv = 0; };
  Demo.prototype.start = function (durSec, nOpts, loop) {
    var self = this;
    this.stop();
    durSec = durSec || 25;
    this.raw = makeDemoPoll(nOpts || Math.min(5, Math.max(2, self.ov.cfg.maxOptions || 4)), durSec);
    this.ov.show(normalizePoll(this.raw, 'PollCreated'));
    this.iv = setInterval(function () {
      var ch = self.raw.choices;
      for (var k = 0; k < 2; k++) {
        var i = Math.floor(Math.pow(Math.random(), 1.6) * ch.length);
        ch[i].votes += 1 + Math.floor(Math.random() * 4);
        if (Math.random() < 0.3) ch[i].channel_points_votes += 100;
      }
      self.ov.update(normalizePoll(self.raw, 'PollUpdated'));
    }, 900);
    this.t.push(setTimeout(function () {
      self.stop();
      var best = self.raw.choices.slice().sort(function (a, b) { return b.votes - a.votes; })[0];
      self.raw.status = 'COMPLETED';
      self.raw.winningChoice = best;
      self.ov.end(normalizePoll(self.raw, 'PollCompleted'));
      if (loop) self.t.push(setTimeout(function () { self.start(durSec, nOpts, true); },
        (self.ov.cfg.hideDelay + 3) * 1000));
    }, durSec * 1000));
  };
  Demo.prototype.addVotes = function () {
    if (!this.raw) return;
    var ch = this.raw.choices;
    var i = Math.floor(Math.random() * ch.length);
    ch[i].votes += 1 + Math.floor(Math.random() * 6);
    this.ov.update(normalizePoll(this.raw, 'PollUpdated'));
  };
  Demo.prototype.finish = function () {
    if (!this.raw) return;
    this.stop();
    var best = this.raw.choices.slice().sort(function (a, b) { return b.votes - a.votes; })[0];
    this.raw.winningChoice = best; this.raw.status = 'COMPLETED';
    this.ov.end(normalizePoll(this.raw, 'PollCompleted'));
  };

  /* =======================================================================
     8. SHA-256 (for optional WebSocket auth)
     ===================================================================== */
  var K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  function utf8Bytes(str) {
    var out = [], i, c;
    for (i = 0; i < str.length; i++) {
      c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) { out.push(0xc0 | (c >> 6), 0x80 | (c & 63)); }
      else if (c < 0xd800 || c >= 0xe000) { out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); }
      else { i++; c = 0x10000 + (((c & 1023) << 10) | (str.charCodeAt(i) & 1023)); out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); }
    }
    return out;
  }
  function sha256Bytes(bytes) {
    var h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var ml = bytes.length * 8, m = bytes.slice();
    m.push(0x80);
    while (m.length % 64 !== 56) m.push(0);
    var hi = Math.floor(ml / 4294967296), lo = ml >>> 0;
    m.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255,
      (lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
    var w = new Array(64), a, b, c, d, e, f, g, hh, t1, t2, j, s0, s1, ch, maj;
    for (var off = 0; off < m.length; off += 64) {
      for (j = 0; j < 16; j++) w[j] = (m[off + j * 4] << 24) | (m[off + j * 4 + 1] << 16) | (m[off + j * 4 + 2] << 8) | m[off + j * 4 + 3];
      for (j = 16; j < 64; j++) {
        s0 = rotr(w[j - 15], 7) ^ rotr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
        s1 = rotr(w[j - 2], 17) ^ rotr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
        w[j] = (w[j - 16] + s0 + w[j - 7] + s1) | 0;
      }
      a = h[0]; b = h[1]; c = h[2]; d = h[3]; e = h[4]; f = h[5]; g = h[6]; hh = h[7];
      for (j = 0; j < 64; j++) {
        s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        ch = (e & f) ^ (~e & g);
        t1 = (hh + s1 + ch + K[j] + w[j]) | 0;
        s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        maj = (a & b) ^ (a & c) ^ (b & c);
        t2 = (s0 + maj) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
      h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
    }
    var out = [];
    for (j = 0; j < 8; j++) out.push((h[j] >>> 24) & 255, (h[j] >>> 16) & 255, (h[j] >>> 8) & 255, h[j] & 255);
    return out;
  }
  function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
  function b64Bytes(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }
  function sha256b64(str) { return b64Bytes(sha256Bytes(utf8Bytes(str))); }

  /* =======================================================================
     9. STREAMER.BOT CLIENT
     ===================================================================== */
  var POLL_EVENTS = ['PollCreated', 'PollUpdated', 'PollCompleted', 'PollTerminated', 'PollArchived'];

  function SBClient(cfg, handlers) {
    this.cfg = cfg;
    this.h = handlers || {};
    this.ws = null;
    this.tries = 0;
    this.closed = false;
    this.reqId = 0;
  }
  SBClient.prototype.log = function () {
    if (this.cfg.debug && root.console) console.log.apply(console, ['[sbpoll]'].concat([].slice.call(arguments)));
  };
  SBClient.prototype.url = function () {
    var ep = this.cfg.sbEndpoint || '/';
    if (ep.charAt(0) !== '/') ep = '/' + ep;
    return 'ws://' + (this.cfg.sbHost || '127.0.0.1') + ':' + (this.cfg.sbPort || 8080) + ep;
  };
  SBClient.prototype.connect = function () {
    var self = this;
    if (this.closed) return;
    var u = this.url();
    this.log('connecting', u);
    try { this.ws = new WebSocket(u); }
    catch (e) { this.log('ws error', e); return this.retry(); }

    this.ws.onopen = function () {
      self.tries = 0;
      self.log('connected');
      if (self.h.status) self.h.status('connected');
      self.subscribe();
    };
    this.ws.onmessage = function (ev) {
      var msg;
      try { msg = JSON.parse(ev.data); } catch (e) { return; }
      /* auth handshake (Streamer.bot 0.2.5+) */
      if (msg.request === 'Hello') {
        self.log('hello', msg.info && msg.info.version);
        if (msg.authentication && self.cfg.sbPassword) self.authenticate(msg.authentication);
        else self.subscribe();
        return;
      }
      if (msg.id === 'sbp-auth') {
        self.log('auth', msg.status);
        if (self.h.status) self.h.status(msg.status === 'ok' ? 'authenticated' : 'auth-failed');
        self.subscribe();
        return;
      }
      if (msg.event && msg.event.source && msg.event.type) {
        if (self.h.event) self.h.event(msg.event.source, msg.event.type, msg.data || {});
        return;
      }
      if (msg.status && msg.id) self.log('reply', msg.id, msg.status);
    };
    this.ws.onerror = function () { self.log('socket error'); };
    this.ws.onclose = function () {
      self.log('closed');
      if (self.h.status) self.h.status('disconnected');
      self.retry();
    };
  };
  SBClient.prototype.authenticate = function (a) {
    try {
      var secret = sha256b64(this.cfg.sbPassword + a.salt);
      var auth = sha256b64(secret + a.challenge);
      this.send({ request: 'Authenticate', id: 'sbp-auth', authentication: auth });
    } catch (e) { this.log('auth failed', e); this.subscribe(); }
  };
  SBClient.prototype.subscribe = function () {
    this.send({ request: 'Subscribe', id: 'sbp-sub', events: { Twitch: POLL_EVENTS } });
  };
  SBClient.prototype.send = function (o) {
    if (!this.ws || this.ws.readyState !== 1) return false;
    try { this.ws.send(JSON.stringify(o)); return true; } catch (e) { return false; }
  };
  SBClient.prototype.retry = function () {
    var self = this;
    if (this.closed) return;
    this.tries++;
    var wait = Math.min(10000, 800 * Math.pow(1.5, Math.min(this.tries, 8)));
    setTimeout(function () { self.connect(); }, wait);
  };
  SBClient.prototype.close = function () {
    this.closed = true;
    if (this.ws) try { this.ws.close(); } catch (e) { }
  };
  /* chat announcement */
  SBClient.prototype.announce = function (text) {
    if (!text) return false;
    var c = this.cfg;
    if (c.announceMethod === 'sendmessage') {
      return this.send({
        request: 'SendMessage', id: 'sbp-msg-' + (++this.reqId),
        platform: c.announcePlatform || 'twitch',
        message: text, bot: !!c.announceAsBot, internal: false
      });
    }
    var action = {};
    if (c.announceActionId) action.id = c.announceActionId;
    if (c.announceAction) action.name = c.announceAction;
    var args = {};
    args[c.announceArg || 'announceMessage'] = text;
    return this.send({ request: 'DoAction', id: 'sbp-act-' + (++this.reqId), action: action, args: args });
  };

  /* =======================================================================
     10. ANNOUNCEMENT TEMPLATES
     ===================================================================== */
  function fillTemplate(tpl, poll, cfg) {
    if (!tpl) return '';
    var ch = poll.choices || [];
    var total = poll.total || 0;
    var winner = null, i;
    if (poll.winnerId) { for (i = 0; i < ch.length; i++) if (ch[i].id === poll.winnerId) winner = ch[i]; }
    if (!winner && ch.length) {
      winner = ch.slice().sort(function (a, b) { return b.votes - a.votes; })[0];
    }
    var dur = '';
    var s = Date.parse(poll.startedAt || ''), e = Date.parse(poll.endsAt || '');
    if (isFinite(s) && isFinite(e)) dur = Math.round((e - s) / 1000);
    var left = '';
    if (isFinite(e)) left = Math.max(0, Math.round((e - Date.now()) / 1000));
    var wp = winner && total > 0 ? ((winner.votes / total) * 100).toFixed(cfg ? cfg.decimals : 0) + '%' : '0%';
    var map = {
      title: poll.title || '',
      options: ch.map(function (o) { return o.title; }).join(', '),
      optionsNumbered: ch.map(function (o, k) { return (k + 1) + ') ' + o.title; }).join('  '),
      optionsBulleted: ch.map(function (o) { return '\u2022 ' + o.title; }).join(' '),
      count: ch.length,
      duration: dur,
      remaining: left,
      total: total,
      winner: winner ? winner.title : '',
      winnerVotes: winner ? winner.votes : 0,
      winnerPct: wp,
      channelPoints: poll.cpEnabled ? 'on' : 'off'
    };
    return String(tpl).replace(/\{(\w+)\}/g, function (m, k) {
      return map[k] !== undefined ? String(map[k]) : m;
    });
  }

  /* =======================================================================
     11. PUBLIC API
     ===================================================================== */
  function readUrlConfig(search) {
    var q = new URLSearchParams(search || root.location.search);
    var cfg = {};
    if (q.get('c')) { var d = decodeConfig(q.get('c')); if (d) cfg = d; }
    /* individual overrides for convenience */
    ['sbHost', 'sbPort', 'sbEndpoint', 'sbPassword', 'palette', 'skin', 'font', 'position'].forEach(function (k) {
      if (q.get(k)) cfg[k] = q.get(k);
    });
    if (q.get('width')) cfg.width = Number(q.get('width'));
    if (q.get('scale')) cfg.scale = Number(q.get('scale'));
    if (q.get('debug')) cfg.debug = q.get('debug') !== '0';
    if (q.get('announce')) cfg.announce = q.get('announce') !== '0';
    return { cfg: cfg, demo: q.get('demo') === '1' || q.get('test') === '1', q: q };
  }

  function applyPreset(cfg, presetId) {
    for (var i = 0; i < D.PRESETS.length; i++) {
      if (D.PRESETS[i].id === presetId || D.PRESETS[i].name === presetId) {
        var p = D.PRESETS[i].cfg, k, out = merge(cfg);
        for (k in p) out[k] = p[k];
        out.colors = {};
        return out;
      }
    }
    return cfg;
  }

  root.SBPOLL = {
    DEFAULTS: DEFAULTS,
    merge: merge,
    clone: clone,
    encodeConfig: encodeConfig,
    decodeConfig: decodeConfig,
    readUrlConfig: readUrlConfig,
    applyPreset: applyPreset,
    buildCSS: buildCSS,
    paletteOf: paletteOf,
    loadFont: loadFont,
    Overlay: Overlay,
    Particles: Particles,
    SBClient: SBClient,
    Demo: Demo,
    normalizePoll: normalizePoll,
    fillTemplate: fillTemplate,
    makeDemoPoll: makeDemoPoll,
    POLL_EVENTS: POLL_EVENTS,
    util: { hex2rgb: hex2rgb, rgba: rgba, mix: mix, luma: luma, sha256b64: sha256b64 }
  };
})(typeof window !== 'undefined' ? window : globalThis);

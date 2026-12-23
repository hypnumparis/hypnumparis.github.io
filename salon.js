/* Salon : la galerie de Teniers avec les peintures et dessins accrochés dans les cadres (ordinateur seulement). */
(function(){
  if(window.__salon) return; window.__salon = 1;
  var sec = document.getElementById('galerie'); if(!sec || !window.HYP_ITEMS) return;
  var W = 2400, HH = 1910, BG = '/img/salon/teniers.webp', T = [["Maman", "peinture", 0.647], ["Jeune femme au voile", "peinture", 0.786], ["Orphée et Eurydice", "peinture", 0.666], ["Bateaux", "peinture", 1.786], ["Tommies au bain", "peinture", 0.648], ["Alyona joue pour moi", "dessin", 1.511], ["Cuirassier blessé", "dessin", 1], ["Portrait d'homme", "dessin", 0.75], ["La baignoire", "dessin", 0.791], ["Jeune fille à la frange", "dessin", 1], ["Les traces", "dessin", 1.07], ["Buissons dans le vent", "dessin", 1.501], ["L'Amant", "dessin", 0.774], ["Croquis d'homme", "dessin", 0.639], ["Torse", "dessin", 0.768], ["Possession", "dessin", 1.408], ["Figure debout", "dessin", 0.812], ["Buste de profil", "dessin", 0.832], ["De dos", "dessin", 1.012], ["Figure assise", "dessin", 1.261], ["Figure repliée", "dessin", 1]], SL = [[3, 2.271, [14, 12], [618, 12], [618, 278], [14, 278]], ['m', 0, 0, 632, 14, 0, 279, 0, 1], ['m', 0, 0, 14, 293, 618, 0, 1, 0], ['m', 0, 0, 14, 14, 618, 279, 1, 1], [8, 0.888, [238.0, 345.0], [601.2, 345.0], [601.2, 754.2], [238.0, 754.2]], [0, 0.623, [928.8, 340.0], [1193.7, 340.0], [1193.7, 765.5], [928.8, 765.5]], [14, 0.450, [1256.5, 328.8], [1464.5, 328.8], [1464.5, 791.0], [1256.5, 791.0], 0, '25% 50%', 0, 'translateY(2.6%) scale(1.055)'], [1, 0.755, [1518.2, 345.2], [1841.7, 345.2], [1841.7, 773.7], [1518.2, 773.7]], [6, 1.070, [1912.0, 349.0], [2381, 349.0], [2381, 787.5], [1912.0, 787.5]], ['m', 2380, 335, 20, 465, 1892, 335, 1, 0], [11, 1.510, [154.0, 805.8], [371.7, 805.8], [371.7, 950.0], [154.0, 950.0]], [15, 1.584, [152.5, 989.5], [382.2, 989.5], [382.2, 1134.5], [152.5, 1134.5]], [4, 0.645, [437.5, 816.2], [638.0, 816.2], [638.0, 1127.0], [437.5, 1127.0]], ["o", 598, 1107, 646, 1127, 1], [7, 0.755, [932.5, 833.5], [1151.0, 833.5], [1151.0, 1123.0], [932.5, 1123.0]], ["o", 992, 1113, 1044, 1126, 1], [5, 1.216, [1202.5, 829.8], [1591.2, 829.8], [1591.2, 1149.5], [1202.5, 1149.5]], [10, 1.000, [1639.0, 840.2], [1838.0, 840.2], [1838.0, 1039.2], [1639.0, 1039.2], 0, 0, 'c'], [19, 1.244, [1896.2, 845.5], [2120.7, 845.5], [2120.7, 1026.0], [1896.2, 1026.0]], [12, 0.700, [2178.2, 849.2], [2377.0, 849.2], [2377.0, 1133.0], [2178.2, 1133.0], 0, '0 50%'], ['m', 2376, 836, 24, 184, 2160, 836, 1, 0], ['m', 2376, 1020, 24, 130, 2160, 836, 1, 1], [2, 0.666, [1677, 1077], [2130, 1064], [2034, 1848], [1604, 1664]], ["o", 1490, 1465, 1795, 1840], ["o", 1975, 1452, 2315, 1890], [16, 0.759, [1525.8, 1501.0], [1755.5, 1501.0], [1755.5, 1803.5], [1525.8, 1803.5]], [13, 0.717, [2011.8, 1488.2], [2272.9, 1488.2], [2272.9, 1852.2], [2011.8, 1852.2], 0, 0, 'c'], [18, 1.0, [1292, 1542], [1462, 1607], [1412, 1792], [1247, 1710]], ["o", 1405, 1642, 1595, 1885], [17, 0.6, [1324, 1318], [1449, 1322], [1462, 1536], [1343, 1506], 0, 0, 'c'], ['o', 415, 1525, 695, 1910, 'polygon(1.8% 9.9%,82.1% 1.8%,97.1% 81.8%,16.8% 98.7%)'], [9, 0.72, [452, 1590], [627, 1565], [655, 1815], [487, 1867]]];
  var css = '.salon{display:none}@media (min-width:1000px) and (hover:hover){.salon{display:block;position:fixed;left:0;top:0;width:100vw;height:100vh;height:100dvh;z-index:64;overflow:hidden;background:#170d0b}html.salon-lock,html.salon-lock body{overflow:hidden !important}' +
    '.salon-st{position:absolute;left:0;top:0;width:2400px;height:1910px;transform-origin:0 0}.salon-st>img.bg{position:absolute;left:0;top:0;width:2400px;height:1910px;max-width:none}' +
    '.salon .sl{position:absolute;left:0;top:0;transform-origin:0 0;cursor:pointer;overflow:hidden}.salon .sl img{width:100%;height:100%;max-width:none;object-fit:cover;display:block}' +
    '.salon .sl:after{content:"";position:absolute;inset:0;box-shadow:inset 0 10px 14px -6px rgba(20,10,5,.55),inset 6px 0 10px -6px rgba(20,10,5,.35);pointer-events:none}' +
    '.salon-t{display:none;position:absolute;right:28px;top:60px;margin:0;font-weight:400;font-size:32px;line-height:1.2;color:#f6ecdb;text-shadow:0 1px 6px rgba(0,0,0,.8);pointer-events:none}' +
    '.salon-bar{position:absolute;left:28px;top:18px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 26px;max-width:calc(100% - 190px)}.salon:before{content:"";position:absolute;left:0;right:0;top:0;height:90px;background:linear-gradient(rgba(15,8,6,.72),rgba(15,8,6,0));pointer-events:none;z-index:1}.salon-bar,.salon .salon-x,.salon-z{z-index:2}.salon-bar button,.salon-back,.salon-z button{font:inherit;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#f6ecdb;background:none;border:0;border-bottom:1px solid transparent;border-radius:0;padding:4px 0;cursor:pointer;line-height:1.2;text-shadow:0 1px 5px rgba(0,0,0,.9)}.salon-bar button{opacity:.8}.salon-bar button.on{opacity:1;border-bottom-color:#f6ecdb;cursor:default}.salon-bar button:hover{opacity:1}.salon:after{content:"";position:absolute;left:0;right:0;bottom:0;height:80px;background:linear-gradient(rgba(15,8,6,0),rgba(15,8,6,.7));pointer-events:none;z-index:1}.salon-h,.salon-c{z-index:2}.salon-z{position:absolute;right:28px;bottom:22px;display:flex;gap:18px}.salon-z button{font-size:26px;padding:0 8px;letter-spacing:0;text-shadow:0 0 6px #000,0 0 14px #000}.salon-load{position:absolute;inset:0;z-index:3;background:#170d0b;color:#f6ecdb;display:flex;align-items:center;justify-content:center;font-size:13px;letter-spacing:.2em;text-transform:uppercase;transition:opacity .7s}.salon-st{cursor:grab}.salon.drag .salon-st{cursor:grabbing}.salon-bar i{width:1px;height:18px;background:rgba(246,236,219,.4);margin:0 4px}' +
    '.salon-back{display:inline-block;color:inherit;text-shadow:none;border-bottom-color:currentColor;margin-left:18px;vertical-align:middle}#galerie.salon-on>.container{visibility:hidden;transition:visibility 0s linear .8s}#galerie>.salon{transition:opacity .8s ease}.salon .salon-x{position:absolute;right:28px;top:18px;margin:0;color:#f6ecdb;border-bottom-color:transparent;text-shadow:0 1px 5px rgba(0,0,0,.9)}#galerie.salon-off>.salon{opacity:0;visibility:hidden;pointer-events:none;transition:opacity .8s ease,visibility 0s linear .8s}' +
    '.salon-h{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);margin:0;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#f6ecdb;text-shadow:0 1px 6px #000,0 0 14px #000;white-space:nowrap;pointer-events:none;transition:opacity 1.2s}' +
    'html[data-theme^="v"] .salon,html[data-theme^="v"] .salon-load{background:#3a0b0d}html[data-theme^="v"] .salon:before{background:linear-gradient(rgba(58,8,14,.85),rgba(58,8,14,0))}html[data-theme^="v"] .salon:after{background:linear-gradient(rgba(58,8,14,0),rgba(58,8,14,.8))}' +
    '.salon-c{position:absolute;left:14px;bottom:6px;margin:0;font-size:9px;letter-spacing:.05em;color:#f6ecdb;opacity:.7;text-shadow:0 1px 4px #000}.salon-c a{color:inherit}' +
    '}@media not ((min-width:1000px) and (hover:hover)){.salon-back{display:none}}@media (min-width:1000px) and (hover:hover){.dt.dt-salon{transform:none !important;transition:opacity .9s ease,visibility 0s linear .9s !important;box-shadow:none}.dt.dt-salon.open{transition:opacity .9s ease .15s,visibility 0s !important}.dt.dt-salon:not(.open){opacity:0}.dt.dt-salon .dt-in{display:grid;grid-template-columns:46vw 1fr;align-items:start;min-height:100vh}.dt.dt-salon .dt-top{grid-column:1/-1;background:none !important}.dt.dt-salon .dt-top::before{display:none}.dt.dt-salon .dt-top>*{color:var(--ink) !important;text-shadow:none !important}.dt.dt-salon .dt-hero{grid-column:1;grid-row:2;position:sticky;top:0;height:100vh !important;display:flex;align-items:center;justify-content:center;background:none !important;transition:none}.dt.dt-salon .dt-hero img{width:auto;max-width:40vw;height:auto;max-height:78vh;box-shadow:0 30px 60px rgba(0,0,0,.25)}.dt.dt-salon .dt-views{grid-column:1;grid-row:3;justify-content:center;margin-top:-84px;position:relative;z-index:2}.dt.dt-salon .dt-body{grid-column:2;grid-row:2 / span 2;margin:0;max-width:640px;padding:110px 60px 110px 16px}.salon-fly{position:fixed;z-index:9999;object-fit:cover;pointer-events:none;box-shadow:0 10px 30px rgba(0,0,0,.25);transition:left 1.25s cubic-bezier(.45,0,.15,1),top 1.25s cubic-bezier(.45,0,.15,1),width 1.25s cubic-bezier(.45,0,.15,1),height 1.25s cubic-bezier(.45,0,.15,1),box-shadow 1.25s,opacity .5s}.salon-tip{position:fixed;z-index:64;pointer-events:none;color:#f6ecdb;font-size:16px;font-style:italic;text-shadow:0 1px 3px #000,0 0 10px #000,0 0 18px #000;opacity:0;transition:opacity .25s;transform:translate(16px,18px);white-space:nowrap}html[data-lang="zh"] .salon-tip{font-style:normal}.salon-z span{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#f6ecdb;text-shadow:0 0 6px #000,0 0 14px #000;align-self:center}.salon-st{will-change:transform}}';
  var stl = document.createElement('style'); stl.textContent = css; document.head.appendChild(stl);
  var box = document.createElement('div'); box.className = 'salon'; box.setAttribute('aria-hidden', 'true');
  var st = document.createElement('div'); st.className = 'salon-st'; box.appendChild(st);
  var bg = document.createElement('img'); bg.className = 'bg'; bg.alt = ''; bg.src = BG; st.appendChild(bg);
  var ttl = document.createElement('h3'); ttl.className = 'salon-t display'; box.appendChild(ttl);
  var bar = document.createElement('div'); bar.className = 'salon-bar'; box.appendChild(bar);
  var ex = document.createElement('button'); ex.type = 'button'; ex.className = 'salon-back salon-x'; ex.addEventListener('click', function(){ list('peinture'); }); box.appendChild(ex);
  var ld = document.createElement('div'); ld.className = 'salon-load'; box.appendChild(ld);
  var zb = document.createElement('div'); zb.className = 'salon-z'; box.appendChild(zb);
  var hint = document.createElement('p'); hint.className = 'salon-h'; box.appendChild(hint);
  var cred = document.createElement('p'); cred.className = 'salon-c'; box.appendChild(cred);
  var tip = document.createElement('div'); tip.className = 'salon-tip'; document.body.appendChild(tip);
  sec.insertBefore(box, sec.firstChild);
  function tt(t){ try{ return window.__t ? window.__t(t) : t; }catch(e){ return t; } }
  function lg(){ return document.documentElement.getAttribute('data-lang') || document.documentElement.lang || 'fr'; }
  function texts(){
    var l = lg().slice(0, 2);
    ttl.textContent = l === 'zh' ? tt('Peintures') + '与' + tt('Dessins') : tt('Peintures') + ' & ' + tt('Dessins').toLowerCase();
    bar.innerHTML = ''; var b0 = document.createElement('button'); b0.type = 'button'; b0.className = 'on'; b0.textContent = ttl.textContent; bar.appendChild(b0);
    (window.HYP_CATS || []).forEach(function(c){ if(c.id === 'peinture' || c.id === 'dessin') return; var b = document.createElement('button'); b.type = 'button'; b.textContent = tt(c.label); b.addEventListener('click', function(){ if(c.id === 'photo') openPhoto(); else list(c.id); }); bar.appendChild(b); });
    bar.appendChild(document.createElement('i')); var bl = document.createElement('button'); bl.type = 'button'; bl.textContent = l === 'zh' ? '列表' : l === 'en' ? 'List' : 'Liste'; bl.addEventListener('click', function(){ list('peinture'); }); bar.appendChild(bl);
    bar.appendChild(document.createElement('i')); var thNow = document.documentElement.getAttribute('data-theme') ? 'v2' : 'epure'; ['epure', 'v2'].forEach(function(t){ var sb = document.querySelector('[data-theme-btn="' + t + '"]'), b = document.createElement('button'); b.type = 'button'; b.textContent = sb ? sb.textContent : t; if(t === thNow) b.className = 'on'; else b.addEventListener('click', function(){ if(window.__setTheme) window.__setTheme(t); texts(); }); bar.appendChild(b); });
    ex.textContent = (l === 'zh' ? '退出' : l === 'en' ? 'Exit' : 'Quitter') + ' ✕';
    back.textContent = l === 'zh' ? '油画展厅' : l === 'en' ? 'Salon view' : 'Vue salon';
    hint.textContent = l === 'zh' ? '拖动浏览 · 双指缩放 · 点击作品查看' : l === 'en' ? 'Drag to move · pinch to zoom · click a work' : 'Glissez pour vous déplacer · pincez pour zoomer · cliquez une œuvre';
    if(zb.firstChild) zb.firstChild.textContent = l === 'zh' ? '缩放' : 'Zoom';
    ld.textContent = l === 'zh' ? '画廊加载中…' : l === 'en' ? 'Opening the gallery…' : 'Ouverture de la galerie…';
    cred.innerHTML = (l === 'zh' ? '背景：' : l === 'en' ? 'Background: ' : 'Fond : ') + 'David Teniers le Jeune, L\'archiduc Léopold-Guillaume dans sa galerie de peintures à Bruxelles, 1653 · ' + (l === 'zh' ? '公有领域' : l === 'en' ? 'public domain' : 'domaine public') + ', via <a href="https://commons.wikimedia.org/wiki/File:David_Teniers_II_-_Archduke_Leopold_Wilhelm_and_the_artist_in_the_archducal_picture_gallery_in_Brussels_(1653).jpg" target="_blank" rel="noopener">Wikimedia Commons</a>';
  }
  var gt = window.__galTab, lastExt = 0, back = document.createElement('button'); back.type = 'button'; back.className = 'salon-back';
  var hd2 = sec.querySelector('.gallery-head h2'); if(hd2) hd2.appendChild(back);
  function lock(){ document.documentElement.classList.toggle('salon-lock', sec.classList.contains('salon-on') && !sec.classList.contains('pg-off')); }
  function mode(on){ sec.classList.toggle('salon-on', on); sec.classList.toggle('salon-off', !on); lock(); if(on){ fit(); } }
  function list(c){ mode(false); if(gt) gt(c); try{ window.scrollTo(0, 0); }catch(e){} }
  var psBusy = false;
  function psKeep(v){ try{ if(v) sessionStorage.setItem('hyp-ps', '1'); else sessionStorage.removeItem('hyp-ps'); }catch(e){} }
  function addScript(src, ok, ko){ var e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = ko; document.body.appendChild(e); }
  function openPhoto(){
    function run(){ psBusy = false; var ok = false; try{ ok = window.__photoSalle && window.__photoSalle.open({salon: function(){ psKeep(0); mode(true); }, list: function(c){ psKeep(0); list(c); }}); }catch(e){} if(ok) psKeep(1); else { psKeep(0); list('photo'); } }
    function ko(){ psBusy = false; list('photo'); }
    if(window.__photoSalle) return run(); if(psBusy) return; psBusy = true;
    function step2(){ addScript('/photo-salle.js?v=1223d', run, ko); }
    if(window.THREE) step2(); else addScript('/vendor/three-r128.min.js', step2, ko);
  }
  back.addEventListener('click', function(){ mode(true); try{ window.scrollTo(0, 0); }catch(e){} });
  if(gt) window.__galTab = function(c){ lastExt = Date.now(); mode(false); return gt.apply(this, arguments); };
  document.addEventListener('click', function(e){ var l = e.target.closest && e.target.closest('a[href$="#galerie"]'); if(l && !l.hasAttribute('data-tab') && !l.closest('.ap-strip') && l.id !== 'browseFlash') setTimeout(function(){ lastExt = 0; mode(true); }, 30); });
  try{ new MutationObserver(function(){ if(!sec.classList.contains('pg-off') && Date.now() - lastExt > 1200 && !sec.__vis){ mode(true); } sec.__vis = !sec.classList.contains('pg-off'); lock(); }).observe(sec, {attributes:true, attributeFilter:['class']}); }catch(e){}
  texts(); try{ new MutationObserver(texts).observe(document.documentElement, {attributes:true, attributeFilter:['data-lang', 'lang']}); }catch(e){}
  function find(t){ var a = window.HYP_ITEMS; for(var i = 0; i < a.length; i++) if(a[i].title === t[0] && a[i].cat === t[1] && a[i].imgs) return a[i]; return null; }
  function thumb(u){ return 'img/s/' + u.slice(4).replace(/\.\w+$/, '') + '-480.webp'; }
  function H(w, h, q){
    var x0 = q[0][0], y0 = q[0][1], x1 = q[1][0], y1 = q[1][1], x2 = q[2][0], y2 = q[2][1], x3 = q[3][0], y3 = q[3][1];
    var dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1;
    var g = (sx * dy2 - dx2 * sy) / d, hh = (dx1 * sy - sx * dy1) / d, a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, c = x0, e = y1 - y0 + g * y1, f = y3 - y0 + hh * y3, i = y0;
    return 'matrix3d(' + [a / w, e / w, 0, g / w, b / h, f / h, 0, hh / h, 0, 0, 1, 0, c, i, 0, 1].join(',') + ')';
  }
  var dt = document.getElementById('dt'), cur = null;
  function target(ar){ var w = Math.min(innerWidth * .4, innerHeight * .78 * ar), h = w / ar; return {left: innerWidth * .23 - w / 2, top: innerHeight / 2 - h / 2, width: w, height: h}; }
  function put(el, r){ el.style.left = r.left + 'px'; el.style.top = r.top + 'px'; el.style.width = r.width + 'px'; el.style.height = r.height + 'px'; }
  function still(){ return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function openW(it, im, ar, src){
    if(!dt || !window.HYP_OPEN){ return; }
    if(gt) gt(it.cat); dt.classList.add('dt-salon'); window.HYP_OPEN(it);
    var hero = dt.querySelector('.dt-hero img'); if(!hero){ dt.classList.remove('dt-salon'); return; }
    cur = {it: it, im: im, ar: ar, src: src};
    if(still()) return;
    hero.style.visibility = 'hidden'; var f = document.createElement('img'); f.className = 'salon-fly'; f.alt = ''; f.src = src; put(f, im.getBoundingClientRect()); document.body.appendChild(f); im.style.visibility = 'hidden';
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ put(f, target(ar)); f.style.boxShadow = '0 30px 60px rgba(0,0,0,.25)'; }); });
    setTimeout(function(){ hero.style.visibility = ''; im.style.visibility = ''; f.style.opacity = 0; setTimeout(function(){ f.remove(); }, 520); }, 1330);
  }
  if(dt) try{ new MutationObserver(function(){
    if(dt.classList.contains('open') || !dt.classList.contains('dt-salon')) return;
    var c = cur, hero = dt.querySelector('.dt-hero img'); cur = null;
    if(c && hero && !sec.classList.contains('pg-off') && sec.classList.contains('salon-on') && (hero.getAttribute('src') || '').indexOf(c.it.imgs[0]) >= 0 && !still()){
      var f = document.createElement('img'); f.className = 'salon-fly'; f.alt = ''; f.src = c.src; put(f, target(c.ar)); document.body.appendChild(f); c.im.style.visibility = 'hidden';
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ put(f, c.im.getBoundingClientRect()); }); });
      setTimeout(function(){ c.im.style.visibility = ''; f.remove(); }, 1310);
    }
    setTimeout(function(){ if(!dt.classList.contains('open')) dt.classList.remove('dt-salon'); }, 950);
  }).observe(dt, {attributes:true, attributeFilter:['class']}); }catch(e){}
  SL.forEach(function(o){
    if(o[0] === 'o'){ var oc = document.createElement('div'); oc.style.cssText = 'position:absolute;overflow:hidden;pointer-events:none;left:' + o[1] + 'px;top:' + o[2] + 'px;width:' + (o[3] - o[1]) + 'px;height:' + (o[4] - o[2]) + 'px'; var oi = document.createElement('img'); oi.alt = ''; oi.src = BG; oi.style.cssText = 'position:absolute;max-width:none;width:' + W + 'px;height:' + HH + 'px;left:' + (-o[1]) + 'px;top:' + (-o[2]) + 'px'; if(typeof o[5] === 'string'){ oc.style.clipPath = o[5]; oc.style.webkitClipPath = o[5]; } else if(o[5]) oc.style.borderRadius = '50% 50% 0 0 / 100% 100% 0 0'; oc.appendChild(oi); st.appendChild(oc); return; }
    if(o[0] === 'm'){ var mc = document.createElement('div'); mc.style.cssText = 'position:absolute;overflow:hidden;pointer-events:none;left:' + o[1] + 'px;top:' + o[2] + 'px;width:' + o[3] + 'px;height:' + o[4] + 'px;transform:scale(' + (o[7] ? -1 : 1) + ',' + (o[8] ? -1 : 1) + ')'; var mi = document.createElement('img'); mi.alt = ''; mi.src = BG; mi.style.cssText = 'position:absolute;max-width:none;width:' + W + 'px;height:' + HH + 'px;left:' + (-o[5]) + 'px;top:' + (-o[6]) + 'px'; mc.appendChild(mi); st.appendChild(mc); return; }
    var t = T[o[0]], it = find(t); if(!it) return;
    var src = '/img/salon/w/' + (o[0] < 10 ? '0' : '') + o[0] + '.webp', ar = t[2], h = 400, w = h * (o[1] || ar), d = document.createElement('div'); d.className = 'sl';
    d.style.width = w + 'px'; d.style.height = h + 'px'; d.style.transform = H(w, h, o.slice(2, 6)); if(typeof o[6] === 'string'){ d.style.clipPath = o[6]; d.style.webkitClipPath = o[6]; } else if(o[6]) d.style.borderRadius = '50% 50% 0 0 / ' + o[6] + '% ' + o[6] + '% 0 0';
    var im = document.createElement('img'); im.alt = ''; im.src = src;
    (function(){ var pr = new Image(); pr.onload = function(){ try{ var c = document.createElement('canvas'); c.width = c.height = 24; var x = c.getContext('2d'); x.drawImage(pr, 0, 0, 24, 24); var p = x.getImageData(0, 0, 24, 24).data, L = 0; for(var q = 0; q < 576; q++) L += (.299*p[q*4] + .587*p[q*4+1] + .114*p[q*4+2]) / 255; L /= 576; var wp = t[1] === 'dessin' && L > .5; var f = wp ? .9 : Math.max(.8, Math.min(.9, Math.pow(.5 / L, .75))); var flt = 'brightness(' + f.toFixed(3) + ') contrast(1.04)' + (t[1] === 'dessin' ? (wp ? ' sepia(.16)' : ' sepia(.05)') : ' saturate(1.06)') + ' blur(.3px)'; d.querySelectorAll('img').forEach(function(g){ g.style.filter = flt; }); }catch(e){} }; pr.src = src; })();
    if(o[7]) im.style.objectPosition = o[7]; if(o[9]) im.style.transform = o[9];
    if(o[8]){ im.style.objectFit = 'contain'; var sar = w / h, iar = ar; [0, 1].forEach(function(side){ var b = document.createElement('div'), bi = document.createElement('img'); bi.alt = ''; bi.src = src; b.style.cssText = 'position:absolute;overflow:hidden;pointer-events:none;'; bi.style.cssText = 'position:absolute;max-width:none;object-fit:fill;';
      if(iar > sar){ var bh = (h - w / iar) / 2 + 1; b.style.left = 0; b.style.width = w + 'px'; b.style.height = bh + 'px'; b.style[side ? 'bottom' : 'top'] = 0; bi.style.left = 0; bi.style.width = w + 'px'; bi.style.height = (bh * 50) + 'px'; bi.style[side ? 'bottom' : 'top'] = 0; }
      else { var bw = (w - h * iar) / 2 + 1; b.style.top = 0; b.style.height = h + 'px'; b.style.width = bw + 'px'; b.style[side ? 'right' : 'left'] = 0; bi.style.top = 0; bi.style.height = h + 'px'; bi.style.width = (bw * 50) + 'px'; bi.style[side ? 'right' : 'left'] = 0; }
      b.appendChild(bi); d.appendChild(b); }); }
    d.appendChild(im); st.appendChild(d);
    d.addEventListener('click', function(){ tip.style.opacity = 0; openW(it, im, ar, src); });
    d.addEventListener('mousemove', function(e){ tip.textContent = tt(it.title); tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px'; tip.style.opacity = 1; });
    d.addEventListener('mouseleave', function(){ tip.style.opacity = 0; });
  });
  // view: opens filling the width; drag / two-finger scroll pans, pinch or +/- zooms
  var V = {k: 0, x: 0, y: 0}, inited = false, dragged = false;
  function vw(){ return box.clientWidth || innerWidth; } function vh(){ return box.clientHeight || innerHeight; }
  function kmin(){ return Math.min(vw() / W, vh() / HH); } function kcov(){ return Math.max(vw() / W, vh() / HH); }
  var Tg = {k: 0, x: 0, y: 0}, raf = 0;
  function lim(v){ var w = vw(), h = vh(); v.k = Math.max(kmin(), Math.min(kcov() * 3, v.k)); var sw = W * v.k, sh = HH * v.k;
    v.x = sw <= w ? (w - sw) / 2 : Math.min(0, Math.max(w - sw, v.x)); v.y = sh <= h ? (h - sh) / 2 : Math.min(0, Math.max(h - sh, v.y)); }
  function paint(){ st.style.transform = 'translate(' + V.x + 'px,' + V.y + 'px) scale(' + V.k + ')'; }
  function draw(){ lim(V); Tg.k = V.k; Tg.x = V.x; Tg.y = V.y; paint(); }
  function tick(){ raf = 0; var e = .16, dk = Tg.k - V.k, dx = Tg.x - V.x, dy = Tg.y - V.y;
    if(Math.abs(dk) < V.k * .0005 && Math.abs(dx) < .3 && Math.abs(dy) < .3){ V.k = Tg.k; V.x = Tg.x; V.y = Tg.y; paint(); return; }
    V.k += dk * e; V.x += dx * e; V.y += dy * e; paint(); raf = requestAnimationFrame(tick); }
  function go(){ lim(Tg); if(!raf) raf = requestAnimationFrame(tick); }
  function fit(){ if(!inited && vw() > 0){ inited = true; V.k = kcov(); V.x = (vw() - W * V.k) / 2; V.y = (vh() - HH * V.k) * .62; } draw(); }
  function zoom(f, cx, cy){ var k0 = Tg.k, k1 = Math.max(kmin(), Math.min(kcov() * 3, k0 * f)); if(cx == null){ cx = vw() / 2; cy = vh() / 2; }
    Tg.x = cx - (cx - Tg.x) * k1 / k0; Tg.y = cy - (cy - Tg.y) * k1 / k0; Tg.k = k1; go(); }
  box.addEventListener('wheel', function(e){ e.preventDefault(); var r = box.getBoundingClientRect();
    if(e.ctrlKey || e.metaKey){ zoom(Math.exp(-e.deltaY * .014), e.clientX - r.left, e.clientY - r.top); } else { Tg.x -= e.deltaX; Tg.y -= e.deltaY; go(); } hint.style.opacity = 0; }, {passive: false});
  var g0 = 1; box.addEventListener('gesturestart', function(e){ e.preventDefault(); g0 = 1; });
  box.addEventListener('gesturechange', function(e){ e.preventDefault(); zoom(e.scale / g0, e.clientX, e.clientY); g0 = e.scale; });
  box.addEventListener('gestureend', function(e){ e.preventDefault(); });
  var pd = null; st.addEventListener('pointerdown', function(e){ if(e.button) return; pd = [e.clientX, e.clientY, 0]; dragged = false; });
  addEventListener('pointermove', function(e){ if(!pd) return; var dx = e.clientX - pd[0], dy = e.clientY - pd[1]; pd[2] += Math.abs(dx) + Math.abs(dy); pd[0] = e.clientX; pd[1] = e.clientY;
    if(pd[2] > 6){ dragged = true; box.classList.add('drag'); tip.style.opacity = 0; V.x += dx; V.y += dy; draw(); } });
  addEventListener('pointerup', function(){ pd = null; box.classList.remove('drag'); setTimeout(function(){ dragged = false; }, 0); });
  st.addEventListener('click', function(e){ if(dragged){ e.stopPropagation(); e.preventDefault(); } }, true);
  st.addEventListener('dragstart', function(e){ e.preventDefault(); });
  var zl = document.createElement('span'); zl.textContent = (document.documentElement.getAttribute('data-lang') || '') === 'zh' ? '缩放' : 'Zoom'; zb.appendChild(zl);
  [['−', 1 / 1.5], ['+', 1.5]].forEach(function(z){ var b = document.createElement('button'); b.type = 'button'; b.textContent = z[0]; b.setAttribute('aria-label', z[1] > 1 ? 'Zoom +' : 'Zoom −'); b.addEventListener('click', function(){ zoom(z[1]); }); zb.appendChild(b); });
  // loading screen until the painting and the works are in
  (function(){ var ims = st.querySelectorAll('img'), n = ims.length, done = false;
    function end(){ if(done) return; done = true; ld.style.opacity = 0; setTimeout(function(){ ld.remove(); }, 800); }
    function one(){ if(--n <= 0) end(); }
    [].forEach.call(ims, function(i){ if(i.complete) one(); else { i.addEventListener('load', one); i.addEventListener('error', one); } });
    setTimeout(end, 12000); })();
  setTimeout(function(){ try{ if(sessionStorage.getItem('hyp-ps') === '1'){ if(!sec.classList.contains('pg-off')) openPhoto(); else psKeep(0); } }catch(e){} }, 60);
  mode(true); addEventListener('resize', fit); setTimeout(fit, 600); try{ new ResizeObserver(fit).observe(box); }catch(e){}
  setTimeout(function(){ hint.style.opacity = 0; }, 9000);
})();

/* Gemeinsame Video-Logik (Paket 3b, L3), Markup aus snippets/fb-video-loop.liquid.
   - preload="none": nichts wird geladen, bevor das Video nahe am Sichtfeld ist (200 px Vorlauf).
   - Start nahe am Sichtfeld, Pause außerhalb.
   - prefers-reduced-motion: kein Start, das Standbild bleibt stehen.
   - data-wait-still: Start erst, wenn das Standbild darunter geladen ist (Hero).
   - [data-video-gate]: läuft nur, solange dieser Vorfahr .is-active trägt (Hero-Szenen).
     Wer Szenen umschaltet, ruft window.fbVideoLoop.sync() auf.
   - .is-playing blendet das Video über dem Standbild ein.
   - Kein Video vor dem load-Ereignis der Seite (Bilder, Schriften und Skripte zuerst).
   - Datensparmodus (Save-Data bzw. prefers-reduced-data): kein Video, das Standbild bleibt.
   - data-desktop-only (Theme-Einstellung "Videos auf dem Handy" aus): unter 900 px kein Video. */
(function () {
  if (window.fbVideoLoop) return;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var videos = [];
  var pageLoaded = document.readyState === 'complete';
  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
  var mqData = window.matchMedia ? window.matchMedia('(prefers-reduced-data: reduce)') : null;
  var mqNarrow = window.matchMedia ? window.matchMedia('(max-width: 899.98px)') : null;
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.target._fb) { e.target._fb.near = e.isIntersecting; sync(e.target); } });
  }, { rootMargin: '200px 0px' }) : null;

  function reduced() { return !!(mq && mq.matches); }
  function saveData() { return !!((conn && conn.saveData) || (mqData && mqData.matches)); }
  function gateOpen(v) { var g = v.closest('[data-video-gate]'); return !g || g.classList.contains('is-active'); }
  function stillReady(v) {
    var st = v._fb;
    if (st.stillOk) return true;
    var img = v.parentNode ? v.parentNode.querySelector('img') : null;
    if (!img || (img.complete && img.naturalWidth > 0)) { st.stillOk = true; return true; }
    if (!st.stillWait) {
      st.stillWait = true;
      img.addEventListener('load', function () { st.stillOk = true; sync(v); }, { once: true });
      img.addEventListener('error', function () { st.stillOk = true; sync(v); }, { once: true });
    }
    return false;
  }
  function sync(v) {
    var st = v._fb;
    if (!st) return;
    var want = pageLoaded && st.near && gateOpen(v) && !reduced() && !saveData() && document.visibilityState !== 'hidden';
    if (want && v.hasAttribute('data-desktop-only') && mqNarrow && mqNarrow.matches) want = false;
    if (want && v.hasAttribute('data-wait-still') && !stillReady(v)) want = false;
    if (want) {
      if (v.preload !== 'auto') v.preload = 'auto';
      v.muted = true;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    } else if (!v.paused) {
      v.pause();
    }
  }
  function syncAll() { videos.forEach(sync); }
  function init(v) {
    if (v._fb) return;
    v._fb = { near: !io, stillOk: false, stillWait: false };
    videos.push(v);
    v.addEventListener('playing', function () { v.classList.add('is-playing'); });
    if (io) io.observe(v); else sync(v);
  }
  function scan(scope) { (scope || document).querySelectorAll('video[data-fb-video]').forEach(init); }

  window.fbVideoLoop = { sync: syncAll, scan: scan };
  if (mq) { if (mq.addEventListener) mq.addEventListener('change', syncAll); else if (mq.addListener) mq.addListener(syncAll); }
  document.addEventListener('visibilitychange', syncAll);
  if (!pageLoaded) window.addEventListener('load', function () { pageLoaded = true; syncAll(); }, { once: true });
  if (conn && conn.addEventListener) conn.addEventListener('change', syncAll);
  if (mqNarrow) { if (mqNarrow.addEventListener) mqNarrow.addEventListener('change', syncAll); else if (mqNarrow.addListener) mqNarrow.addListener(syncAll); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { scan(); });
  else scan();
  document.addEventListener('shopify:section:load', function (e) { scan(e.target); syncAll(); });
})();

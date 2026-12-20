/* لو جاي من اللينك القديم: يظهر شريط «نزّل التطبيق» + تنبيه يمسح الأيقونة القديمة. بيختفي لوحده لما التطبيق يتنزّل أو يتفتح كتطبيق. */
(function () {
  var W = window, KEY = 'ajd_moved_from_old';
  if (W.parent !== W) return; // جوه منصة Mahal Comp مفيش داعي للشريط
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  var standalone = (W.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  try {
    var u = new URL(location.href);
    if (u.searchParams.get('from') === 'old') {
      ls(KEY, '1'); u.searchParams.delete('from');
      history.replaceState(history.state, '', u.pathname + (u.search || '') + u.hash);
    }
  } catch (e) {}
  if (standalone) { ls(KEY, null); return; }
  if (!W.__ajdMB) {
    W.__ajdMB = 1;
    addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); W.__ajdBip = e; });
    addEventListener('appinstalled', function () { ls(KEY, null); var b = document.getElementById('ajdMoved'); if (b) b.remove(); });
  }
  if (ls(KEY) !== '1') return;
  try { if (sessionStorage.getItem('ajd_moved_hide')) return; } catch (e) {}
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  function render() {
    if (!document.body || document.getElementById('ajdMoved')) return;
    var d = document.createElement('div'); d.id = 'ajdMoved'; d.dir = 'rtl';
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483647;background:#3b2416;color:#fff;border-radius:14px;padding:14px 16px;font:15px/1.7 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35);max-width:520px;margin:0 auto';
    d.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><b>التطبيق اتنقل لعنوان جديد</b><button id="ajdMovedX" type="button" aria-label="إغلاق" style="background:none;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer">×</button></div>' +
      '<div style="margin:6px 0 10px">نزّل التطبيق من هنا، وبعدها <b>امسح أيقونة التطبيق القديمة</b> من الشاشة عشان ما تفتحش منها تاني.</div>' +
      '<button id="ajdMovedGo" type="button" style="width:100%;background:#f5efe6;color:#3b2416;border:0;border-radius:10px;padding:11px;font:700 16px system-ui,sans-serif;cursor:pointer">نزّل التطبيق</button>' +
      '<div id="ajdMovedHelp" style="display:none;margin-top:10px;font-size:14px"></div>';
    document.body.appendChild(d);
    document.getElementById('ajdMovedX').onclick = function () { d.remove(); try { sessionStorage.setItem('ajd_moved_hide', '1'); } catch (e) {} };
    document.getElementById('ajdMovedGo').onclick = function () {
      var p = W.__ajdBip;
      if (p) { p.prompt(); p.userChoice.then(function (r) { if (r.outcome === 'accepted') { ls(KEY, null); d.remove(); } }); W.__ajdBip = null; return; }
      var h = document.getElementById('ajdMovedHelp'); h.style.display = 'block';
      h.textContent = ios ? 'على الآيفون: افتح اللينك من Safari ← زرار المشاركة (المربع اللي فيه سهم) ← «إضافة إلى الشاشة الرئيسية» ← إضافة.'
        : 'من قايمة المتصفح (⋮ فوق) اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». لو مش ظاهرة، افتح اللينك من Chrome.';
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
  setTimeout(render, 1500); setTimeout(render, 4000);
})();

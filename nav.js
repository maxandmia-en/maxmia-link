/* MYSTEP 공통 상단 메뉴 (PC: 가로 메뉴, 모바일: 햄버거 버튼 + 펼침 메뉴) */
(function () {
  var me = document.currentScript;
  var base = me ? me.src.replace(/nav\.js(\?.*)?$/, '') : '/maxmia-link/';
  var here = location.pathname.replace(/index\.html$/, '');
  var items = [
    { t: '홈', h: '', k: 'home' },
    { t: '프로그램', h: '#programs', k: 'home' },
    { t: '그림책', h: '#levels', k: 'home' },
    { t: '파닉스', h: '#phonics', k: 'home' },
    { t: '영어 도서관', h: 'all/', k: 'all' },
    { t: '교재 영상', h: 'w/', k: 'w' },
    { t: '문의', h: '#contact', k: 'home' }
  ];
  var cta = { t: '교재 주문', h: 'order/', k: 'order' };
  var onHome = here === new URL(base).pathname;
  function url(h) { return h.charAt(0) === '#' ? (onHome ? h : base + h) : base + h; }
  function cur(i) { return i.k !== 'home' && here.indexOf(new URL(base + i.h).pathname) === 0; }

  var css = 'html{scroll-padding-top:72px}' +
    '#msnav{position:sticky;top:0;z-index:30;background:rgba(255,252,245,.94);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-bottom:1px solid #EADFCF;font-family:"Noto Sans KR","IBM Plex Sans KR",sans-serif}' +
    '#msnav *{box-sizing:border-box}' +
    '#msnav .mn-in{max-width:1180px;margin:0 auto;display:flex;align-items:center;gap:12px;padding:10px 16px;padding-left:max(16px,env(safe-area-inset-left));padding-right:max(16px,env(safe-area-inset-right))}' +
    '#msnav .mn-logo{display:flex;align-items:center;gap:8px;text-decoration:none;color:#1F3A5F;font:700 20px/1 Fredoka,sans-serif;letter-spacing:.02em;white-space:nowrap}' +
    '#msnav .mn-logo small{font:600 12px "Noto Sans KR",sans-serif;color:#6B7A86;letter-spacing:0}' +
    '#msnav ul{display:flex;gap:2px;list-style:none;margin:0 0 0 auto;padding:0}' +
    '#msnav ul a{display:block;padding:8px 12px;border-radius:999px;text-decoration:none;color:#3D5168;font-weight:600;font-size:15px;white-space:nowrap}' +
    '#msnav ul a:hover,#msnav ul a.on{background:#FFF0D6;color:#1F3A5F}' +
    '#msnav .mn-cta{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border-radius:999px;background:#E8603C;color:#fff;text-decoration:none;font-weight:700;font-size:15px;white-space:nowrap}' +
    '#msnav .mn-cta.on{background:#1F3A5F}' +
    '#msnav .mn-login{display:inline-flex;align-items:center;gap:5px;min-height:40px;padding:0 14px;border-radius:999px;border:2px solid #1F3A5F;background:#fff;color:#1F3A5F;text-decoration:none;font-weight:800;font-size:15px;white-space:nowrap}' +
    '#msnav .mn-login:hover,#msnav .mn-login.on{background:#1F3A5F;color:#fff}' +
    '#msnav .mn-btn{display:none;margin-left:6px;width:44px;height:44px;border:0;border-radius:12px;background:transparent;cursor:pointer;align-items:center;justify-content:center}' +
    '#msnav .mn-btn span,#msnav .mn-btn span:before,#msnav .mn-btn span:after{display:block;width:22px;height:2.5px;border-radius:2px;background:#1F3A5F;position:relative;transition:.2s}' +
    '#msnav .mn-btn span:before,#msnav .mn-btn span:after{content:"";position:absolute;left:0}' +
    '#msnav .mn-btn span:before{top:-7px}#msnav .mn-btn span:after{top:7px}' +
    '#msnav.open .mn-btn span{background:transparent}#msnav.open .mn-btn span:before{top:0;transform:rotate(45deg)}#msnav.open .mn-btn span:after{top:0;transform:rotate(-45deg)}' +
    '@media (max-width:900px){' +
      '#msnav ul{display:none;position:absolute;left:0;right:0;top:100%;flex-direction:column;gap:0;margin:0;padding:8px 12px 14px;background:#FFFCF5;border-bottom:1px solid #EADFCF;box-shadow:0 10px 24px rgba(31,58,95,.12)}' +
      '#msnav.open ul{display:flex}' +
      '#msnav ul a{padding:14px 12px;border-radius:12px;font-size:17px}' +
      '#msnav ul li+li a{border-top:1px solid #F1E8DA;border-radius:0}' +
      '#msnav .mn-cta{min-height:38px;padding:0 12px;font-size:14px}' +
      '#msnav .mn-login{margin-left:auto;min-height:38px;padding:0 11px;font-size:14px}' +
      '#msnav .mn-btn{display:inline-flex}' +
      '#msnav .mn-logo small{display:none}' +
    '}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var logged = false; try { logged = !!localStorage.getItem('mm-code'); } catch (e) {} // 학원 코드로 로그인했는지
  var nav = document.createElement('nav'); nav.id = 'msnav'; nav.setAttribute('aria-label', 'MYSTEP 메뉴');
  var lis = items.map(function (i) {
    return '<li><a href="' + url(i.h) + '"' + (cur(i) ? ' class="on" aria-current="page"' : '') + '>' + i.t + '</a></li>';
  }).join('');
  nav.innerHTML = '<div class="mn-in">' +
    '<a class="mn-logo" href="' + base + '">MYSTEP <small>마이스텝</small></a>' +
    '<ul id="mn-list">' + lis + '</ul>' +
    '<a class="mn-login' + (here.indexOf(new URL(base + 'my/').pathname) === 0 ? ' on' : '') + '" href="' + base + 'my/">' + (logged ? '내 주문' : '로그인') + '</a>' +
    '<a class="mn-cta' + (cur(cta) ? ' on' : '') + '" href="' + url(cta.h) + '">' + cta.t + '</a>' +
    '<button class="mn-btn" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mn-list"><span></span></button>' +
    '</div>';
  var slot = document.getElementById('msnav-slot');
  if (slot) slot.replaceWith(nav); else document.body.insertBefore(nav, document.body.firstChild);

  var btn = nav.querySelector('.mn-btn');
  function set(o) { nav.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); btn.setAttribute('aria-label', o ? '메뉴 닫기' : '메뉴 열기'); }
  btn.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  nav.querySelectorAll('ul a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) set(false); });
})();

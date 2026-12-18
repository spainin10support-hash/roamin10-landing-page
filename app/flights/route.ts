import { readFile } from 'node:fs/promises'

export const runtime = 'nodejs'

const templateUrl = new URL('./template.html', import.meta.url)

const embedScript = String.raw`<script data-noptimize="1" data-cfasync="false" data-wpfc-render="false">
(function () {
  window.TPWL_CONFIGURATION = {
    version: 'v2',
    ab_flag: 'wl_web_drive',
    ab_variant: 'B',
    ab_evaluation_id: '79104270d4a1c5ad65f244d50c44e5fad07c0c0b038a505ef09c48964dfda31c'
  };
  window.TPWL_EXTRA = {
    currency: 'GBP',
    marker: '712583',
    trs: '606833',
    domain: 'flights.roamin10.com',
    locale: 'EN',
    link_color: '245A72'
  };
  function setCookie(name, value) {
    var expiry = new Date(Date.now() + 31536000000).toUTCString();
    var secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = name + '=' + encodeURIComponent(value) + '; expires=' + expiry + '; path=/; SameSite=Lax' + secure;
  }
  window.tpwlCurrencyChange = function (value) { setCookie('tpwl_currency', value); };
  window.tpwlLocaleChange = function (value) {
    setCookie('tpwl_locale', value);
    window.location.reload();
  };
  var widgetScript = document.createElement('script');
  widgetScript.async = true;
  widgetScript.type = 'module';
  widgetScript.src = 'https://tpwdgt.com/wl_web/main.js?wl_id=25432';
  document.head.appendChild(widgetScript);
  if (window.TPWL_CONFIGURATION.ab_flag === 'wl_web_drive' && window.TPWL_CONFIGURATION.ab_variant.toUpperCase() === 'B') {
    var trs = window.TPWL_EXTRA.trs;
    var encodedTrs = window.btoa(String(trs)).replace(/[+/=]/g, function (character) {
      return { '+': '.', '/': '_', '=': '' }[character];
    });
    var driveScript = document.createElement('script');
    driveScript.async = true;
    driveScript.src = 'https://tpembars.com/' + encodedTrs + '.js?t=' + trs;
    document.head.appendChild(driveScript);
  }
  function scrollToResults() {
    var results = document.getElementById('tpwl-tickets');
    if (!results) return;
    var header = document.querySelector('.tpwl-search-header');
    var offset = results.offsetTop;
    if (header && window.getComputedStyle(header).position === 'sticky') offset -= header.clientHeight;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  }
  function checkFlightSearchParam() {
    var hasFlightSearch = /flightSearch=\w+/.test(window.location.href);
    var widgets = document.querySelector('.tpwl-widgets__wrapper');
    if (!widgets) return;
    if (!hasFlightSearch) {
      widgets.style.display = 'flex';
      return;
    }
    scrollToResults();
    var results = document.getElementById('tpwl-tickets');
    if (!results) {
      widgets.style.display = 'none';
      return;
    }
    var interval = window.setInterval(function () {
      if (results.offsetHeight > 0) {
        widgets.style.display = 'none';
        window.clearInterval(interval);
      }
    }, 100);
    window.setTimeout(function () { window.clearInterval(interval); }, 10000);
  }
  window.addEventListener('load', function () {
    checkFlightSearchParam();
    var originalPushState = history.pushState;
    var originalReplaceState = history.replaceState;
    history.pushState = function () {
      originalPushState.apply(this, arguments);
      checkFlightSearchParam();
    };
    history.replaceState = function () {
      originalReplaceState.apply(this, arguments);
      checkFlightSearchParam();
    };
  });
})();
</script>`

const cookiePolicyScript = String.raw`<script data-noptimize="1" data-cfasync="false" data-wpfc-render="false">
(function () {
  function getCookie(name) {
    var prefix = name + '=';
    var cookies = document.cookie.split(';');
    for (var index = 0; index < cookies.length; index += 1) {
      var cookie = cookies[index].trim();
      if (cookie.indexOf(prefix) === 0) return cookie.slice(prefix.length);
    }
    return null;
  }
  function setAcceptedCookie() {
    var secure = window.location.protocol === 'https:' ? '; Secure' : '';
    var domain = window.location.hostname === 'roamin10.com' || window.location.hostname.endsWith('.roamin10.com') ? '; Domain=.roamin10.com' : '';
    document.cookie = 'tpwl_cookie_accepted=true; Max-Age=31536000; Path=/; SameSite=Lax' + secure + domain;
  }
  function showCookieBanner() {
    var banner = document.getElementById('tpwl-cookie-banner');
    if (!banner) return;
    if (getCookie('tpwl_cookie_accepted') === 'true') return;
    banner.style.display = 'flex';
    var button = document.getElementById('tpwl-accept-cookie-btn');
    if (!button) return;
    button.addEventListener('click', function () {
      setAcceptedCookie();
      banner.style.display = 'none';
    }, { once: true });
  }
  window.addEventListener('DOMContentLoaded', showCookieBanner);
})();
</script>`

function replaceAll(source: string, token: string, value: string) {
  return source.split(token).join(value)
}

export async function GET() {
  let html = await readFile(templateUrl, 'utf8')

  html = replaceAll(html, '[:embed_script:]', embedScript)
  html = replaceAll(html, '[:cookie_policy_script:]', cookiePolicyScript)
  html = replaceAll(html, '[:og_image:]', 'https://www.roamin10.com/roamin10-app.png')
  html = replaceAll(html, '[:route_info:]', '')
  html = replaceAll(html, '[:current_year:]', String(new Date().getFullYear()))
  html = replaceAll(html, '[:widget_domain:]', 'tpwdgt.com')

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  })
}

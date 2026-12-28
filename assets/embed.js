/* When a case study is shown under its cover on the homepage, hide the parts the
   homepage already has, and tell the homepage how tall the page is. */
if (self !== top) {
  const css = document.createElement('style');
  css.textContent = '.site-header,.site-footer,.cs-back,.cs-next{display:none!important}' +
    '.cs-hero{padding-top:clamp(72px,9vw,128px)!important;padding-bottom:clamp(64px,8vw,112px)!important}' +
    '.cs-section{margin-top:clamp(64px,7vw,96px)!important}.cs-section h2{margin-bottom:24px!important}.cs-section p{margin-bottom:22px!important}' +
    '.cs-body{padding-bottom:clamp(88px,10vw,144px)!important}.tldr{margin-top:72px!important}.diagram{margin:56px 0!important}' +
    '.demo{padding-top:clamp(72px,8vw,112px)!important;padding-bottom:clamp(72px,8vw,112px)!important}.switch{margin:40px auto 48px!important}.frames{row-gap:64px!important}';
  document.head.append(css);
  document.querySelectorAll('a').forEach(a => { a.target = a.classList.contains('window') ? '_blank' : '_top'; });
  const tell = () => parent.postMessage({ caseHeight: document.body.getBoundingClientRect().height }, '*');
  new ResizeObserver(tell).observe(document.body);
  addEventListener('load', tell);
  tell();
}

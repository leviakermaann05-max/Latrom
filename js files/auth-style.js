/* Latrom drawer size and Sign In tab style */
(function() {
  'use strict';
  
  const page = document.createElement('style');
  page.textContent = `
    #drawer{width:85%!important;max-width:420px!important}
    #views,#panel,#bottom{zoom:.8}
    #panel:has(#au-side){display:flex!important;flex-direction:column!important}
    #panel #au-side{flex:1 0 auto;display:flex;flex-direction:column;justify-content:center;padding:20px 14px 70px!important}
  `;
  document.head.appendChild(page);
  
  const SMALL = `
    button{max-width:290px!important;height:50px!important;flex-shrink:0}
    .legal{max-width:300px;margin:0 auto!important;text-align:center}
    .msg{text-align:center}
  `;
  
  function style() {
    const box = document.getElementById('au-side');
    if (!box || !box.shadowRoot || box.shadowRoot.querySelector('.au-small')) return;
    const s = document.createElement('style');
    s.className = 'au-small';
    s.textContent = SMALL;
    box.shadowRoot.appendChild(s);
  }
  
  const panel = document.getElementById('panel');
  if (panel) new MutationObserver(style).observe(panel, { childList: true, subtree: true });
  style();
})();

// END OF AUTH STYLE

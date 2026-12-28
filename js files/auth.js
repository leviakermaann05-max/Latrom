/* Latrom sign in */
(function() {
  'use strict';
  
  const URL_ = 'https://raexbuqmbxudwmpgkleo.supabase.co';
  const KEY = 'sb_publishable_gQR4G_EK5lkTf5ElUqYAKw_QDcFzEfv';
  
  let sb = null;
  let session = null;
  
  /* ---------- Supabase ---------- */
  const ready = new Promise((resolve, reject) => {
    if (window.supabase) return resolve();
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('No internet connection'));
    document.head.appendChild(s);
  }).then(async () => {
    sb = window.supabase.createClient(URL_, KEY);
    sb.auth.onAuthStateChange((event, s) => {
      session = s;
      drawSide(true);
      if (s) closeSheet();
    });
    session = (await sb.auth.getSession()).data.session;
    drawSide(true);
  });
  ready.catch((e) => console.warn(e));
  
  /* Is this provider turned on in Supabase? */
  async function isOn(provider) {
    try {
      const res = await fetch(URL_ + '/auth/v1/settings', { headers: { apikey: KEY } });
      const data = await res.json();
      return !!data.external[provider];
    } catch (e) {
      return true;
    }
  }
  
  /* ---------- Icons and text ---------- */
  const G = '<svg width="22" height="22" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M47 24.6c0-1.6-.2-3.1-.4-4.6H24v9h12.9c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9C44.3 38 47 31.9 47 24.6z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.8-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
  const GH = '<svg width="23" height="23" viewBox="0 0 16 16" fill="#fff"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
  const MAIL = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>';
  
  const DOCS = {
    terms: '<b>Terms of Service</b><br>Only publish code you have the right to share. No harmful, illegal or abusive content. Published labs are public and may be removed if they break these rules. Latrom is provided as is, so keep your own backups.',
    privacy: '<b>Privacy Policy</b><br>Signing in saves your email and account ID with Supabase, our database provider. Your username and published labs are public. Projects you do not publish stay on your device. To delete your account, contact the Latrom owner.'
  };
  
  const CSS = `<style>
    *{box-sizing:border-box;margin:0;padding:0;font-family:Roboto,system-ui,sans-serif}
    button{display:flex;align-items:center;justify-content:center;gap:14px;width:100%;max-width:330px;height:52px;margin:0 auto 18px;border:0;border-radius:30px;font-size:16px;font-weight:500;cursor:pointer}
    button:active{transform:scale(.97)}
    button:disabled{opacity:.6}
    .google{background:#fff;color:#333}
    .github{background:#333;color:#fff}
    .email{background:transparent;color:#e8eaf0;border:1px solid #454a59}
    .legal{color:#9aa0b0;font-size:13px;line-height:2;padding:10px 6px}
    u{color:#8aa4ff;text-decoration:none;cursor:pointer}
    .msg{color:#c8cdd8;font-size:13px;line-height:1.6;padding:0 6px}
    .msg:not(:empty){padding-top:8px}
    input{display:block;width:100%;max-width:330px;height:50px;margin:0 auto 14px;padding:0 18px;border:1px solid #343844;border-radius:14px;background:#18191f;color:#e8eaf0;font-size:16px;outline:none;transition:border-color .2s,box-shadow .2s}
    input:focus{border-color:#8aa4ff;box-shadow:0 0 12px rgba(138,164,255,.45)}
    .primary{background:#8aa4ff;color:#111522;font-weight:700}
    .link{background:none;color:#8aa4ff;height:36px;margin-bottom:4px;font-size:14px}
  </style>`;
  
  const buttons = () => `
    <button class="google" data-p="google">${G}Sign in with Google</button>
    <button class="github" data-p="github">${GH}Sign in with Github</button>
    <button class="email" data-email>${MAIL}Sign in with Email</button>
    <div class="legal">Click “Sign In” to agree to our <u data-doc="terms">Terms of Service</u> and acknowledge that our <u data-doc="privacy">Privacy Policy</u> applies to you.</div>
    <div class="msg"></div>`;
  
  function wire(root) {
    const msg = root.querySelector('.msg');
    root.querySelector('[data-email]').onclick = () => openSheet('email');
    root.querySelectorAll('[data-doc]').forEach((a) => {
      a.onclick = () => { msg.innerHTML = DOCS[a.dataset.doc]; };
    });
    root.querySelectorAll('[data-p]').forEach((b) => {
      b.onclick = async () => {
        const provider = b.dataset.p;
        msg.textContent = 'Opening…';
        try {
          await ready;
          if (!(await isOn(provider))) {
            msg.textContent = 'This sign in is not turned on yet.';
            return;
          }
          const { error } = await sb.auth.signInWithOAuth({
            provider,
            options: { redirectTo: location.origin + location.pathname }
          });
          if (error) msg.textContent = error.message;
        } catch (e) {
          msg.textContent = e.message;
        }
      };
    });
  }
  
  /* ---------- Email form ---------- */
  function emailForm(body) {
    body.innerHTML = `
      <input type="email" placeholder="Email" autocomplete="email">
      <input type="password" placeholder="Password (at least 6 characters)" autocomplete="current-password">
      <button class="primary" data-go="in">Sign in</button>
      <button class="email" data-go="up">Create account</button>
      <button class="link" data-back>Other ways to sign in</button>
      <div class="msg"></div>`;
    
    const email = body.querySelector('[type="email"]');
    const pass = body.querySelector('[type="password"]');
    const msg = body.querySelector('.msg');
    const goButtons = body.querySelectorAll('[data-go]');
    
    body.querySelector('[data-back]').onclick = () => {
      body.innerHTML = buttons();
      wire(body);
    };
    
    goButtons.forEach((b) => {
      b.onclick = async () => {
        const login = { email: email.value.trim(), password: pass.value };
        if (!login.email.includes('@')) { msg.textContent = 'Type a valid email.'; return; }
        if (login.password.length < 6) { msg.textContent = 'Password needs at least 6 characters.'; return; }
        
        msg.textContent = 'Please wait…';
        goButtons.forEach((x) => { x.disabled = true; });
        try {
          await ready;
          const { data, error } = b.dataset.go === 'up' ?
            await sb.auth.signUp({ ...login, options: { emailRedirectTo: location.origin + location.pathname } }) :
            await sb.auth.signInWithPassword(login);
          if (error) msg.textContent = error.message;
          else if (!data.session) msg.textContent = 'Check your email to confirm your account.';
          else closeSheet();
        } catch (e) {
          msg.textContent = e.message;
        }
        goButtons.forEach((x) => { x.disabled = false; });
      };
    });
  }
  
  /* ---------- Bottom sheet ---------- */
  let host = null;
  
  function openSheet(mode) {
    closeSheet();
    host = document.createElement('div');
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483647';
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = CSS + `
      <style>
        .shade{position:absolute;inset:0;background:rgba(0,0,0,.55);animation:fade .25s}
        .sheet{position:absolute;left:0;right:0;bottom:0;max-height:100%;overflow:auto;background:#1f222a;border-top:1px solid #343844;border-radius:20px 20px 0 0;animation:up .3s cubic-bezier(.2,.8,.2,1)}
        .head{display:flex;align-items:center;justify-content:space-between;padding:14px 14px 14px 22px;border-bottom:1px solid #343844;color:#e8eaf0;font-size:19px;font-weight:700}
        .x{width:40px;height:40px;margin:0;background:none;color:#9aa0b0;font-size:28px;font-weight:300}
        .body{padding:26px 20px 30px}
        @keyframes up{from{transform:translateY(100%)}}
        @keyframes fade{from{opacity:0}}
      </style>
      <div class="shade"></div>
      <div class="sheet">
        <div class="head">Sign up. It’s easy!<button class="x">×</button></div>
        <div class="body">${buttons()}</div>
      </div>`;
    root.querySelector('.x').onclick = closeSheet;
    root.querySelector('.shade').onclick = closeSheet;
    const body = root.querySelector('.body');
    if (mode === 'email') emailForm(body);
    else wire(body);
    document.body.appendChild(host);
  }
  
  function closeSheet() {
    if (host) host.remove();
    host = null;
  }
  
  /* ---------- Sign In tab ---------- */
  
  /* Hides every other set of buttons, keeps only the heading and ours */
  function hideExtras(el, keep) {
    Array.from(el.children).forEach((child) => {
      if (child === keep) return;
      const text = child.textContent.trim();
      if (text === 'Sign In') return;
      if (text.startsWith('Sign In')) hideExtras(child, keep);
      else child.style.setProperty('display', 'none', 'important');
    });
  }
  
  function drawSide(force) {
    const panel = document.getElementById('panel');
    if (!panel) return;
    
    let box = panel.querySelector('#au-side');
    const isTab = panel.textContent.trim().startsWith('Sign In');
    
    if (!isTab) { if (box) box.remove(); return; }
    if (box && !force) { hideExtras(panel, box); return; }
    if (box) box.remove();
    
    box = document.createElement('div');
    box.id = 'au-side';
    box.style.padding = '18px 14px';
    const root = box.attachShadow({ mode: 'open' });
    
    if (session) {
      root.innerHTML = CSS + `
        <div class="msg">Signed in as<br><b></b></div><br>
        <button class="google" data-a="mine">My Labs</button>
        <button class="github" data-a="out">Sign out</button>`;
      root.querySelector('b').textContent = session.user.email || 'your account';
      root.querySelector('[data-a="mine"]').onclick = () => openLabs('mine');
      root.querySelector('[data-a="out"]').onclick = () => sb.auth.signOut();
    } else {
      root.innerHTML = CSS + buttons();
      wire(root);
    }
    panel.appendChild(box);
    hideExtras(panel, box);
  }
  
  /* ---------- Labs ---------- */
  function openLabs(tab) {
    const flask = document.querySelector('#views [aria-label="Labs"]');
    if (!flask) { alert('labs.js is not loaded'); return; }
    flask.click();
    setTimeout(() => {
      const t = document.querySelector('#labs [data-act="tab"][data-v="' + tab + '"]');
      if (t) t.click();
    }, 100);
  }
  
  /* Runs before the old My Labs screen can open */
  window.addEventListener('click', (e) => {
    if (!(e.target instanceof Element)) return;
    let action = null;
    
    if (e.target.closest('#labs [data-act="signin"], #labs [data-act="signup"]')) {
      action = 'sheet';
    } else if (e.target.closest('#drawer')) {
      let node = e.target;
      while (node && node.id !== 'drawer') {
        const text = node.textContent.replace(/[›>]/g, '').trim();
        if (text === 'My Labs') { action = 'mine'; break; }
        if (text === 'Community Labs') { action = 'explore'; break; }
        node = node.parentElement;
      }
    }
    if (!action) return;
    
    e.preventDefault();
    e.stopImmediatePropagation();
    
    if (action === 'explore') openLabs('explore');
    else if (action === 'mine' && session) openLabs('mine');
    else openSheet();
  }, true);
  
  const flaskHider = document.createElement('style');
  flaskHider.textContent = '#views [aria-label="Labs"]{display:none!important}';
  document.head.appendChild(flaskHider);
  
  const panel = document.getElementById('panel');
  if (panel) new MutationObserver(() => drawSide(false)).observe(panel, { childList: true, subtree: true });
  
  if (typeof RELEASES !== 'undefined') {
    RELEASES[0].changes.push([RELEASES[0].changes[0][0], 'Accounts', 'Sign in with Google, Github or email to use My Labs']);
  }
})();

// END OF AUTH

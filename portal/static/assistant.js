(() => {
  const root = document.getElementById('dba-root');
  if (!root) return;

  const launcher = document.getElementById('dba-launcher');
  const panel = document.getElementById('dba-panel');
  const body = document.getElementById('dba-body');
  const chipsWrap = document.getElementById('dba-chips');
  const form = document.getElementById('dba-form');
  const input = document.getElementById('dba-input');
  const titleEl = document.getElementById('dba-title');
  const subEl = document.getElementById('dba-sub');
  const clearBtn = document.getElementById('dba-clear');
  const closeBtn = document.getElementById('dba-close');

  const userKey = root.dataset.user || 'guest';
  const roleKey = root.dataset.role || 'guest';
  const storeKey = `daybook-chat-${userKey}-${roleKey}`;
  let initialized = false;

  function csrfToken() {
    const match = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : (root.dataset.csrf || '');
  }

  function loadHistory() {
    try {
      return JSON.parse(sessionStorage.getItem(storeKey) || '[]');
    } catch {
      return [];
    }
  }

  function saveHistory(list) {
    try {
      sessionStorage.setItem(storeKey, JSON.stringify(list.slice(-24)));
    } catch {}
  }

  function scrollBottom() {
    body.scrollTop = body.scrollHeight;
  }

  function renderBot(data, persist = true) {
    const div = document.createElement('div');
    div.className = 'dba-msg bot';

    const p = document.createElement('div');
    p.textContent = data.reply || data.greeting || '';
    div.appendChild(p);

    if (Array.isArray(data.items) && data.items.length) {
      const itemsEl = document.createElement('div');
      itemsEl.className = 'dba-items';
      data.items.forEach((it) => {
        const row = document.createElement('div');
        row.className = 'dba-item';
        const b = document.createElement('b');
        b.textContent = it.label || '';
        const span = document.createElement('span');
        span.textContent = it.value || '';
        row.append(b, span);
        itemsEl.appendChild(row);
      });
      div.appendChild(itemsEl);
    }

    if (Array.isArray(data.actions) && data.actions.length) {
      const acts = document.createElement('div');
      acts.className = 'dba-actions';
      data.actions.forEach((a) => {
        const link = document.createElement('a');
        link.href = a.url || '/';
        link.textContent = `${a.label || 'Open'} →`;
        acts.appendChild(link);
      });
      div.appendChild(acts);
    }

    body.appendChild(div);
    scrollBottom();
    if (persist) {
      const hist = loadHistory();
      hist.push({ who: 'bot', data });
      saveHistory(hist);
    }
  }

  function renderUser(text, persist = true) {
    const div = document.createElement('div');
    div.className = 'dba-msg user';
    div.textContent = text;
    body.appendChild(div);
    scrollBottom();
    if (persist) {
      const hist = loadHistory();
      hist.push({ who: 'user', text });
      saveHistory(hist);
    }
  }

  function renderChips(list) {
    chipsWrap.innerHTML = '';
    (list || []).forEach((q) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dba-chip';
      btn.textContent = q;
      btn.addEventListener('click', () => sendQuery(q));
      chipsWrap.appendChild(btn);
    });
  }

  async function initAssistant() {
    if (initialized) return;
    initialized = true;
    try {
      const res = await fetch('/api/assistant/', { cache: 'no-store' });
      if (!res.ok) return;
      const meta = await res.json();
      if (meta.title) titleEl.textContent = meta.title;
      if (meta.subtitle) subEl.textContent = meta.subtitle;
      renderChips(meta.suggestions || []);

      const hist = loadHistory();
      if (hist.length) {
        hist.forEach((entry) => {
          if (entry.who === 'user') renderUser(entry.text, false);
          else renderBot(entry.data, false);
        });
      } else {
        renderBot({ reply: meta.greeting || 'Hi! How can I help you today?' }, true);
      }
    } catch {
      renderBot({ reply: 'Assistant is temporarily unavailable. Please try again.' }, false);
    }
  }

  async function sendQuery(text) {
    const msg = text.trim();
    if (!msg) return;
    renderUser(msg, true);
    input.value = '';

    const typing = document.createElement('div');
    typing.className = 'dba-msg bot';
    typing.innerHTML = '<div class="dba-typing" aria-label="Thinking"><span></span><span></span><span></span></div>';
    body.appendChild(typing);
    scrollBottom();

    try {
      const res = await fetch('/api/assistant/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': csrfToken(),
        },
        body: JSON.stringify({ message: msg }),
      });
      typing.remove();
      if (!res.ok) {
        renderBot({ reply: 'Sorry, I could not process that request right now.' }, false);
        return;
      }
      const data = await res.json();
      renderBot(data, true);
      if (Array.isArray(data.suggestions)) renderChips(data.suggestions);
    } catch {
      typing.remove();
      renderBot({ reply: 'Network error. Please check that the server is running.' }, false);
    }
  }

  function setOpen(open) {
    panel.classList.toggle('open', open);
    panel.setAttribute('aria-hidden', String(!open));
    launcher.setAttribute('aria-expanded', String(open));
    if (open) {
      initAssistant();
      setTimeout(() => input?.focus(), 140);
    }
  }

  launcher?.addEventListener('click', () => setOpen(!panel.classList.contains('open')));
  closeBtn?.addEventListener('click', () => setOpen(false));
  clearBtn?.addEventListener('click', () => {
    try { sessionStorage.removeItem(storeKey); } catch {}
    body.innerHTML = '';
    initialized = false;
    initAssistant();
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    sendQuery(input.value);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('open')) setOpen(false);
  });
})();

// ─────────────────────────────────────────
// TRANSLATIONS
// ─────────────────────────────────────────
const i18n = {
  en: {
    dashboard_title: "Good morning 👋",
    dashboard_sub: "Here's what's happening at home",
    total_items: "Total items",
    running_low: "Running low",
    to_buy: "To buy",
    ai_insight: "AI Insight",
    needs_attention: "Needs attention",
    inventory_title: "Inventory",
    inventory_sub: "Track everything at home",
    add_item: "Add item",
    search_placeholder: "Search items...",
    shopping_title: "Shopping list",
    shopping_sub: "Items to pick up",
    ai_sub: "Ask anything about your home",
    ai_welcome: "Hi! I'm your HomeStock AI. I can help you manage your inventory, suggest what to buy, and give smart tips. What would you like to know?",
    suggest1: "What's running low?",
    suggest2: "Make a shopping list",
    suggest3: "Give me home tips",
    chat_placeholder: "Ask AI anything...",
    item_name: "Item name",
    item_name_ph: "e.g. Milk",
    category: "Category",
    quantity: "Quantity",
    status: "Status",
    enough: "Enough",
    low: "Low",
    urgent_s: "Urgent",
    cancel: "Cancel",
    save: "Save",
    auto: "Auto",
  },
  uz: {
    dashboard_title: "Xayrli kun 👋",
    dashboard_sub: "Uyingizda nima bo'layapti",
    total_items: "Jami buyumlar",
    running_low: "Kamaymoqda",
    to_buy: "Sotib olish kerak",
    ai_insight: "AI Tahlil",
    needs_attention: "E'tibor talab qiladi",
    inventory_title: "Inventar",
    inventory_sub: "Uyingizni kuzating",
    add_item: "Buyum qo'shish",
    search_placeholder: "Buyum qidirish...",
    shopping_title: "Xarid ro'yxati",
    shopping_sub: "Sotib olish kerak",
    ai_sub: "Uyingiz haqida istalganini so'rang",
    ai_welcome: "Salom! Men HomeStock AI man. Inventaringizni boshqarishga, nima sotib olishni taklif qilishga va aqlli maslahatlar berishga yordam beraman. Nima bilmoqchisiz?",
    suggest1: "Nima kamaymoqda?",
    suggest2: "Xarid ro'yxatini tuzib ber",
    suggest3: "Uy maslahatlarini ber",
    chat_placeholder: "AI ga savol bering...",
    item_name: "Buyum nomi",
    item_name_ph: "Masalan: Sut",
    category: "Kategoriya",
    quantity: "Miqdori",
    status: "Holati",
    enough: "Yetarli",
    low: "Kamaymoqda",
    urgent_s: "Tez kerak",
    cancel: "Bekor",
    save: "Saqlash",
    auto: "Avtomatik",
  }
};

let lang = 'en';

function t(key) { return i18n[lang][key] || key; }

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[lang][key]) el.textContent = i18n[lang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (i18n[lang][key]) el.placeholder = i18n[lang][key];
  });
}

// ─────────────────────────────────────────
// DATA
// ─────────────────────────────────────────
let items = [
  { id: 1, name: 'Milk',         category: 'Food',     qty: 1,  status: 'urgent' },
  { id: 2, name: 'Shampoo',      category: 'Hygiene',  qty: 2,  status: 'low'    },
  { id: 3, name: 'Dish soap',    category: 'Cleaning', qty: 5,  status: 'ok'     },
  { id: 4, name: 'Bread',        category: 'Food',     qty: 1,  status: 'urgent' },
  { id: 5, name: 'Eggs',         category: 'Food',     qty: 10, status: 'ok'     },
  { id: 6, name: 'Toothpaste',   category: 'Hygiene',  qty: 2,  status: 'low'    },
  { id: 7, name: 'Laundry pods', category: 'Cleaning', qty: 8,  status: 'ok'     },
];

let shoppingItems = [
  { id: 1, name: 'Milk',    checked: false, auto: true },
  { id: 2, name: 'Bread',   checked: false, auto: true },
  { id: 3, name: 'Shampoo', checked: false, auto: true },
  { id: 4, name: 'Eggs',    checked: true,  auto: false },
];

let selectedCategory = 'All';
let selectedStatus = 'ok';
let nextId = 20;
let currentLang = 'en';

// ─────────────────────────────────────────
// STATUS HELPERS
// ─────────────────────────────────────────
const STATUS_LABELS = {
  ok:     { en: '✅ Enough',  uz: '✅ Yetarli',    cls: 'pill-ok'     },
  low:    { en: '🟡 Low',     uz: '🟡 Kamaymoqda', cls: 'pill-low'    },
  urgent: { en: '🔴 Urgent',  uz: '🔴 Tez kerak',  cls: 'pill-urgent' },
};

function statusLabel(status) {
  return STATUS_LABELS[status]?.[lang] || status;
}
function statusClass(status) {
  return STATUS_LABELS[status]?.cls || '';
}

// ─────────────────────────────────────────
// RENDER: DASHBOARD
// ─────────────────────────────────────────
function renderDashboard() {
  const lowItems    = items.filter(i => i.status === 'low' || i.status === 'urgent');
  const urgentItems = items.filter(i => i.status === 'urgent');
  const toBuy       = shoppingItems.filter(i => !i.checked).length;

  document.getElementById('stat-total').textContent = items.length;
  document.getElementById('stat-low').textContent   = lowItems.length;
  document.getElementById('stat-shop').textContent  = toBuy;

  // Urgent list
  const urgentList = document.getElementById('urgent-list');
  if (lowItems.length === 0) {
    urgentList.innerHTML = `<p style="color:var(--text3);font-size:14px">🎉 Everything looks good!</p>`;
  } else {
    urgentList.innerHTML = lowItems.map(item => `
      <div class="urgent-item">
        <div class="urgent-dot ${item.status === 'urgent' ? 'dot-urgent' : 'dot-low'}"></div>
        <span class="urgent-name">${item.name}</span>
        <span class="urgent-cat">${item.category}</span>
        <span class="status-pill ${statusClass(item.status)}">${statusLabel(item.status)}</span>
      </div>
    `).join('');
  }

  // AI insight
  generateInsight();
}

function generateInsight() {
  const lowItems    = items.filter(i => i.status === 'low' || i.status === 'urgent');
  const urgentItems = items.filter(i => i.status === 'urgent');
  const toBuy       = shoppingItems.filter(i => !i.checked).length;

  let insight = '';
  if (lang === 'en') {
    if (urgentItems.length > 0) {
      insight = `⚠️ You have ${urgentItems.length} urgent item${urgentItems.length > 1 ? 's' : ''} (${urgentItems.map(i => i.name).join(', ')}) that need immediate restocking. Consider a shopping trip today!`;
    } else if (lowItems.length > 0) {
      insight = `📊 ${lowItems.length} item${lowItems.length > 1 ? 's are' : ' is'} running low. You have ${toBuy} item${toBuy !== 1 ? 's' : ''} on your shopping list. A good time to restock soon!`;
    } else {
      insight = `✨ Your home inventory looks great! Everything is well-stocked. I'll let you know when anything starts running low.`;
    }
  } else {
    if (urgentItems.length > 0) {
      insight = `⚠️ ${urgentItems.length} ta buyum (${urgentItems.map(i => i.name).join(', ')}) tez orada tugaydi. Bugun xaridga chiqishni tavsiya qilaman!`;
    } else if (lowItems.length > 0) {
      insight = `📊 ${lowItems.length} ta buyum kamaymoqda. Xarid ro'yxatida ${toBuy} ta buyum bor. Tez orada zaxira qiling!`;
    } else {
      insight = `✨ Uyingiz inventari juda yaxshi! Hamma narsa to'liq. Biror narsa kamaysa xabar beraman.`;
    }
  }
  document.getElementById('insight-text').textContent = insight;
}

// ─────────────────────────────────────────
// RENDER: INVENTORY
// ─────────────────────────────────────────
function renderInventory() {
  const categories = ['All', ...new Set(items.map(i => i.category))];
  const chipsEl = document.getElementById('filter-chips');

  chipsEl.innerHTML = categories.map(cat => `
    <div class="chip ${cat === selectedCategory ? 'active' : ''}" data-cat="${cat}">
      ${cat === 'All' ? (lang === 'en' ? 'All' : 'Hammasi') : cat}
    </div>
  `).join('');

  chipsEl.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      selectedCategory = chip.dataset.cat;
      renderInventory();
    });
  });

  const search = document.getElementById('search-input').value.toLowerCase();
  let filtered = selectedCategory === 'All' ? items : items.filter(i => i.category === selectedCategory);
  if (search) filtered = filtered.filter(i => i.name.toLowerCase().includes(search));

  const gridEl = document.getElementById('items-grid');
  if (filtered.length === 0) {
    gridEl.innerHTML = `<p style="color:var(--text3);font-size:14px;grid-column:1/-1">No items found.</p>`;
    return;
  }

  gridEl.innerHTML = filtered.map(item => `
    <div class="item-card">
      <div class="item-card-top">
        <span class="item-name">${item.name}</span>
        <span class="item-cat-badge">${item.category}</span>
      </div>
      <span class="item-qty">${item.qty} ${lang === 'en' ? 'units' : 'dona'}</span>
      <span class="status-pill ${statusClass(item.status)}">${statusLabel(item.status)}</span>
    </div>
  `).join('');
}

// ─────────────────────────────────────────
// RENDER: SHOPPING
// ─────────────────────────────────────────
function renderShopping() {
  const autoItems   = shoppingItems.filter(i => i.auto);
  const manualItems = shoppingItems.filter(i => !i.auto);
  const toBuy       = shoppingItems.filter(i => !i.checked).length;

  document.getElementById('shop-count').textContent = toBuy;

  const listEl = document.getElementById('shopping-list');
  let html = '';

  if (autoItems.length) {
    html += `<p class="shopping-section-label">${lang === 'en' ? 'Auto-added' : "Avtomatik qo'shilgan"}</p>`;
    html += autoItems.map(item => shopItemHTML(item)).join('');
  }
  if (manualItems.length) {
    html += `<p class="shopping-section-label">${lang === 'en' ? 'Added manually' : "Qo'lda qo'shilgan"}</p>`;
    html += manualItems.map(item => shopItemHTML(item)).join('');
  }

  listEl.innerHTML = html;

  listEl.querySelectorAll('.shop-check').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const item = shoppingItems.find(i => i.id === id);
      if (item) { item.checked = !item.checked; renderShopping(); renderDashboard(); }
    });
  });
}

function shopItemHTML(item) {
  return `
    <div class="shop-item ${item.checked ? 'done' : ''}">
      <button class="shop-check ${item.checked ? 'checked' : ''}" data-id="${item.id}">
        ${item.checked ? '<i class="ti ti-check"></i>' : ''}
      </button>
      <span class="shop-name ${item.checked ? 'crossed' : ''}">${item.name}</span>
      ${item.auto ? `<span class="shop-auto">${t('auto')}</span>` : ''}
    </div>
  `;
}

// ─────────────────────────────────────────
// AI CHAT
// ─────────────────────────────────────────
const SYSTEM_PROMPT = `You are HomeStock AI, a smart home inventory assistant. The user's current inventory: ${JSON.stringify(items)}. Be helpful, concise, and friendly. Give practical advice about home inventory management. If asked in Uzbek, respond in Uzbek. If asked in English, respond in English. Keep responses under 3 sentences unless giving a list.`;

async function sendAIMessage(userText) {
  appendMessage(userText, 'user');

  const typingId = appendTyping();

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: `You are HomeStock AI, a smart home inventory assistant. Current inventory: ${JSON.stringify(items)}. Shopping list: ${JSON.stringify(shoppingItems)}. Be helpful, concise and friendly. Keep responses under 4 sentences unless listing items.`,
        messages: [{ role: "user", content: userText }]
      })
    });

    const data = await response.json();
    removeTyping(typingId);

    const aiText = data.content?.[0]?.text || (lang === 'en'
      ? "Sorry, I couldn't process that. Try again!"
      : "Kechirasiz, javob bera olmadim. Qayta urinib ko'ring!");

    appendMessage(aiText, 'ai');
  } catch (err) {
    removeTyping(typingId);
    appendMessage(lang === 'en'
      ? "Connection error. Check your internet and try again."
      : "Ulanish xatosi. Internetni tekshiring.", 'ai');
  }
}

function appendMessage(text, role) {
  const msgs = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  div.innerHTML = `
    <div class="chat-avatar">
      <i class="ti ${role === 'ai' ? 'ti-sparkles' : 'ti-user'}"></i>
    </div>
    <div class="chat-bubble">${text}</div>
  `;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function appendTyping() {
  const msgs = document.getElementById('chat-messages');
  const id = 'typing-' + Date.now();
  const div = document.createElement('div');
  div.className = 'chat-msg ai';
  div.id = id;
  div.innerHTML = `
    <div class="chat-avatar"><i class="ti ti-sparkles"></i></div>
    <div class="chat-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>
  `;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return id;
}

function removeTyping(id) {
  document.getElementById(id)?.remove();
}

// ─────────────────────────────────────────
// MODAL
// ─────────────────────────────────────────
let selectedStatus2 = 'low';

function initModal() {
  const overlay = document.getElementById('modal-overlay');

  document.getElementById('btn-add-item').addEventListener('click', () => {
    overlay.classList.add('open');
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('btn-cancel').addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

  // Status picker
  document.querySelectorAll('.status-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.status-opt').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedStatus2 = btn.dataset.status;
    });
  });

  document.getElementById('btn-save').addEventListener('click', () => {
    const name  = document.getElementById('input-name').value.trim();
    const cat   = document.getElementById('input-category').value;
    const qty   = parseInt(document.getElementById('input-qty').value) || 1;

    if (!name) { document.getElementById('input-name').focus(); return; }

    items.push({ id: nextId++, name, category: cat, qty, status: selectedStatus2 });

    if (selectedStatus2 === 'urgent' || selectedStatus2 === 'low') {
      shoppingItems.push({ id: nextId++, name, checked: false, auto: true });
    }

    closeModal();
    renderInventory();
    renderShopping();
    renderDashboard();
  });
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.getElementById('input-name').value = '';
  document.getElementById('input-qty').value = '1';
}

// ─────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────
function initNav() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      item.classList.add('active');
      document.getElementById(`page-${item.dataset.page}`).classList.add('active');
      closeSidebar();
    });
  });
}

// ─────────────────────────────────────────
// THEME
// ─────────────────────────────────────────
function initTheme() {
  const html = document.documentElement;
  const savedTheme = localStorage.getItem('hs-theme') || 'light';
  setTheme(savedTheme);

  function setTheme(theme) {
    html.dataset.theme = theme;
    localStorage.setItem('hs-theme', theme);
    const isDark = theme === 'dark';
    document.getElementById('theme-light').classList.toggle('active', !isDark);
    document.getElementById('theme-dark').classList.toggle('active', isDark);
    const mobileIcon = document.getElementById('theme-toggle-mobile').querySelector('i');
    mobileIcon.className = isDark ? 'ti ti-moon' : 'ti ti-sun';
  }

  document.getElementById('theme-light').addEventListener('click', () => setTheme('light'));
  document.getElementById('theme-dark').addEventListener('click', () => setTheme('dark'));
  document.getElementById('theme-toggle-mobile').addEventListener('click', () => {
    setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
  });
}

// ─────────────────────────────────────────
// LANGUAGE
// ─────────────────────────────────────────
function initLang() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang;
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyTranslations();
      renderInventory();
      renderShopping();
      renderDashboard();
    });
  });
}

// ─────────────────────────────────────────
// MOBILE SIDEBAR
// ─────────────────────────────────────────
function initMobile() {
  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
  });
  document.getElementById('sidebar-close').addEventListener('click', closeSidebar);
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
}

// ─────────────────────────────────────────
// SHOPPING ADD
// ─────────────────────────────────────────
function initShoppingAdd() {
  document.getElementById('btn-add-shop').addEventListener('click', () => {
    const name = prompt(lang === 'en' ? 'Item name:' : 'Buyum nomi:');
    if (name?.trim()) {
      shoppingItems.push({ id: nextId++, name: name.trim(), checked: false, auto: false });
      renderShopping();
    }
  });
}

// ─────────────────────────────────────────
// SEARCH
// ─────────────────────────────────────────
function initSearch() {
  document.getElementById('search-input').addEventListener('input', renderInventory);
}

// ─────────────────────────────────────────
// AI CHAT INPUT
// ─────────────────────────────────────────
function initChat() {
  const input = document.getElementById('chat-input');
  const send  = document.getElementById('chat-send');

  function doSend() {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    sendAIMessage(text);
    document.getElementById('chat-suggestions').style.display = 'none';
  }

  send.addEventListener('click', doSend);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doSend(); });

  document.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      input.value = chip.textContent;
      doSend();
    });
  });
}

// ─────────────────────────────────────────
// INIT
// ─────────────────────────────────────────
initTheme();
initLang();
initNav();
initModal();
initMobile();
initShoppingAdd();
initSearch();
initChat();
applyTranslations();
renderDashboard();
renderInventory();
renderShopping();
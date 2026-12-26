/* ============================================================
   neco* · 个人工作台
   纯前端本地应用 · 所有数据保存在 localStorage
   ============================================================ */
(() => {
  'use strict';

  const STORAGE_KEY = 'neco_desk_state_v1';
  const WORKBENCH_DIR = '/Users/yang666/WorkBuddy/2026-12-26-14-28-09/workbench';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const fmtTime = ts => { const d = new Date(ts); return `${d.getMonth()+1}月${d.getDate()}日 ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; };

  /* ---------------- 图标 ---------------- */
  const I = {
    dashboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    links:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
    docs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
    todo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    focus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg>',
    cat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4l4.2 2.4A8 8 0 0 1 12 6a8 8 0 0 1 3.8.4L20 4v5"/><path d="M4 9a8 8 0 0 0 16 0"/><circle cx="9" cy="12" r=".8" fill="currentColor"/><circle cx="15" cy="12" r=".8" fill="currentColor"/><path d="M10.5 15c.9.8 2.1.8 3 0"/></svg>',
    kimi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8A8.5 8.5 0 0 1 12.5 20a8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7A8.4 8.4 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3a8.4 8.4 0 0 1 3.8.9A8.5 8.5 0 0 1 21 11.5z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>',
    settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>',
    menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
  };
  const VIEW_TITLES = { dashboard:'总览', links:'链接收藏', docs:'文档中心', todo:'待办清单', focus:'专注番茄钟', kimi:'AI 对话', cat:'我的小猫咪', settings:'设置与备份' };
  const CATEGORIES = ['GitHub','Tabbit','常用网站','自定义'];
  const SWATCHES = [
    'linear-gradient(135deg,#5b6273,#343946)',
    'linear-gradient(135deg,#9ba1ae,#7c8290)',
    'linear-gradient(135deg,#b4b8c2,#8e94a0)',
    'linear-gradient(135deg,#f2b3a2,#e68d84)',
    'linear-gradient(135deg,#8fd6bb,#5eb896)',
    'linear-gradient(135deg,#f6cf87,#e9a75c)',
    'linear-gradient(135deg,#87c8ee,#5ba5db)'
  ];

  /* ---------------- 默认数据 ---------------- */
  function defaultState() {
    const now = Date.now();
    return {
      version: 1,
      view: 'dashboard',
      theme: 'light',
      catFab: true,
      sidebarCollapsed: false,
      links: [
        { id:uid(), name:'GitHub', url:'https://github.com', cat:'GitHub', desc:'全球最大的代码托管与开源社区', icon:'GH', color:SWATCHES[0] },
        { id:uid(), name:'GitHub Gist', url:'https://gist.github.com', cat:'GitHub', desc:'轻量代码片段与草稿分享', icon:'Gi', color:SWATCHES[0] },
        { id:uid(), name:'页问 Tabbit 官网', url:'https://www.tabbit.com', cat:'Tabbit', desc:'为你工作的 AI 浏览器 · 下载与登录', icon:'Ta', color:SWATCHES[2] },
        { id:uid(), name:'Tabbit 网页版', url:'https://web.tabbit.com', cat:'Tabbit', desc:'直接在浏览器中打开 Tabbit 会话', icon:'Tw', color:SWATCHES[1] },
        { id:uid(), name:'Tabbit 博客', url:'https://www.tabbit.com/blog', cat:'Tabbit', desc:'新功能发布与使用技巧', icon:'Tb', color:SWATCHES[2] },
        { id:uid(), name:'Kaggle', url:'https://www.kaggle.com', cat:'常用网站', desc:'数据集、免费算力与机器学习竞赛', icon:'Kg', color:SWATCHES[5] },
        { id:uid(), name:'OpenUTAU', url:'https://openutau.github.io', cat:'常用网站', desc:'开源歌声合成编辑器', icon:'OU', color:SWATCHES[4] },
        { id:uid(), name:'编程猫', url:'https://www.codemao.cn', cat:'常用网站', desc:'浅白工作室作品发布平台', icon:'编', color:SWATCHES[1] },
        { id:uid(), name:'哔哩哔哩', url:'https://www.bilibili.com', cat:'常用网站', desc:'视频、教程与灵感来源', icon:'B', color:SWATCHES[6] },
        { id:uid(), name:'MDN Web Docs', url:'https://developer.mozilla.org/zh-CN/', cat:'常用网站', desc:'Web 开发权威参考文档', icon:'M', color:SWATCHES[0] }
      ],
      docs: [
        { id:uid(), title:'欢迎来到 neco*', content:'# 欢迎来到 neco*\n\n这里是一张安静的灰白桌面，把常用入口、灵感和日常安排都放在一起，还有小猫咪 neco 陪着你。\n\n## 你可以做什么\n\n- **链接收藏**：GitHub、页问 Tabbit 与常用网站一键直达，随时增删改\n- **文档中心**：支持 Markdown 编辑与实时预览，改动自动保存到本地\n- **待办清单**：记录今天要做的事，重要事项会标红\n- **专注番茄钟**：25 分钟专注，小猫咪会陪你一起\n- **宠物小猫咪**：摸摸头、喂小鱼、玩毛线，看它慢慢长大\n\n> 所有数据都保存在这台设备的浏览器里，可以在「设置与备份」导出 JSON 备份。\n\n祝创作顺利，也别忘了随时摸摸 neco 🐾', updatedAt:now },
        { id:uid(), title:'neco* · 灵感速记', content:'# neco* · 灵感速记\n\n## 视觉规范\n\n- 主色调：简洁灰白\n- 点缀：淡蓝紫渐变\n- 气质：安静、柔和、克制\n\n## 待推进\n\n- [ ] 社区新作品的交互打磨\n- [ ] AI 模型「辰」的性格设定整理\n- [ ] 浅白ITE 终端助手功能迭代\n\n---\n\n_想到什么就随手记在这里，按 ⌘S 立即保存。_', updatedAt:now - 86400000 }
      ],
      activeDocId: null,
      docMode: 'write',
      todos: [
        { id:uid(), text:'整理 GitHub 与 Tabbit 常用入口', done:false, pri:'normal', createdAt:now },
        { id:uid(), text:'完成一个 25 分钟专注番茄', done:false, pri:'high', createdAt:now },
        { id:uid(), text:'给小猫咪 neco 喂一条小鱼', done:false, pri:'low', createdAt:now }
      ],
      todoFilter: 'all',
      quickNote: '',
      focus: { todayMinutes:0, day:todayKey(), logs:[], totalSessions:0 },
      cat: {
        name:'neco', mood:82, hunger:68, energy:88, exp:15, level:1,
        petCount:0, feedCount:0, playCount:0, napCount:0,
        bornAt:now, lastTick:now, action:'idle', speech:'喵～今天也要一起加油呀！'
      },
      kimi: {
        provider: 'zhipu',
        keys: { zhipu:'', deepseek:'', kimi:'', custom:'' },
        models: { zhipu:'glm-4-flash', deepseek:'deepseek-chat', kimi:'kimi-k3.1-pro', custom:'' },
        customBaseUrl: '',
        systemPrompt: '你是 neco* 个人工作台里的 AI 助手，回答简洁、友善、有条理，使用中文。',
        messages: [],
        // 兼容旧版单服务配置
        apiKey: '',
        baseUrl: 'https://api.moonshot.cn/v1',
        model: 'kimi-k3.1-pro'
      }
    };
  }

  let S = load();
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const merged = { ...base, ...parsed, cat:{ ...base.cat, ...(parsed.cat||{}) }, focus:{ ...base.focus, ...(parsed.focus||{}) }, kimi:{ ...base.kimi, ...(parsed.kimi||{}) } };
      if (!Array.isArray(merged.links)) merged.links = base.links;
      if (!Array.isArray(merged.docs)) merged.docs = base.docs;
      if (!Array.isArray(merged.todos)) merged.todos = base.todos;
      if (!Array.isArray(merged.kimi.messages)) merged.kimi.messages = [];
      // 迁移旧版单 Key 到 kimi 服务商
      merged.kimi.keys = { ...base.kimi.keys, ...(merged.kimi.keys||{}) };
      merged.kimi.models = { ...base.kimi.models, ...(merged.kimi.models||{}) };
      if (!merged.kimi.keys.kimi && merged.kimi.apiKey) merged.kimi.keys.kimi = merged.kimi.apiKey;
      if (merged.focus.day !== todayKey()) { merged.focus.day = todayKey(); merged.focus.todayMinutes = 0; }
      return merged;
    } catch (e) { console.warn('读取本地数据失败，使用默认数据', e); return defaultState(); }
  }
  let saveTimer = null;
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(S)); }
    catch (e) { toast('保存失败：本地存储空间不足', true); }
  }
  function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 350); }

  /* ---------------- 小工具 ---------------- */
  function toast(msg, warn = false) {
    const el = document.createElement('div');
    el.className = 'toast' + (warn ? ' warn' : '');
    el.textContent = msg;
    $('#toastWrap').appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .25s'; setTimeout(() => el.remove(), 260); }, 2300);
  }

  function openModal({ title, body, onConfirm, confirmText = '保存', cancelText = '取消', onOpen }) {
    $('#modalTitle').textContent = title;
    $('#modalBody').innerHTML = body;
    const foot = $('#modalFoot');
    foot.innerHTML = '';
    const cancel = document.createElement('button');
    cancel.className = 'btn btn-ghost'; cancel.textContent = cancelText;
    cancel.onclick = closeModal;
    foot.appendChild(cancel);
    if (onConfirm) {
      const ok = document.createElement('button');
      ok.className = 'btn btn-primary'; ok.textContent = confirmText;
      ok.onclick = () => { if (onConfirm($('#modalBody')) !== false) closeModal(); };
      foot.appendChild(ok);
    }
    $('#modalBackdrop').hidden = false;
    if (onOpen) onOpen($('#modalBody'));
    const first = $('#modalBody input,#modalBody textarea');
    if (first) setTimeout(() => first.focus(), 40);
  }
  function closeModal() { $('#modalBackdrop').hidden = true; }

  /* ---------------- 猫咪形象（自定义图片） ---------------- */
  const NECO_IMG = 'assets/neco.jpg';
  function catSVG(opts = {}) {
    const { sleeping=false } = opts;
    return `<img class="neco-img${sleeping?' sleeping':''}" src="${NECO_IMG}" alt="${esc(S && S.cat ? S.cat.name : 'neco')}" draggable="false" />`;
  }

  function catLevel(exp) { return Math.floor(exp / 100) + 1; }
  function catTitle(level) {
    return ['见习小猫','慵懒团员','桌面守护者','云朵布偶','星间猫猫','传说猫猫'][Math.min(level-1,5)] || '传说猫猫';
  }
  function catMoodText() {
    const m = S.cat.mood;
    if (m >= 85) return '超级开心';
    if (m >= 65) return '心情不错';
    if (m >= 40) return '有点无聊';
    return '想要陪陪';
  }

  function tickCat() {
    const now = Date.now();
    const hrs = (now - (S.cat.lastTick || now)) / 3600000;
    if (hrs > 0.2) {
      S.cat.mood = Math.max(20, Math.round(S.cat.mood - hrs * 3));
      S.cat.hunger = Math.max(15, Math.round(S.cat.hunger - hrs * 6));
      S.cat.energy = Math.min(100, Math.round(S.cat.energy + hrs * 4));
      S.cat.lastTick = now;
      saveSoon();
    }
    S.cat.level = catLevel(S.cat.exp);
  }

  const SPEECH = {
    pet:['呼噜噜…再摸一下嘛～','喵呜～最喜欢你了！','尾巴都翘起来啦 ♥','被摸得舒服得眯起眼…'],
    feed:['小鱼干！幸福得转圈圈 🐟','吧唧吧唧…好好吃！','谢谢投喂，能量满满～','嗝～这条鱼真鲜！'],
    play:['接住毛线球啦！🧶','喵！再来一次～','今天也是活力满满的小猫','扑！扑！扑！'],
    nap:['呼…先眯一小会儿 💤','梦里也有小鱼干…','Zzz…别吵我哦～','午睡是猫猫的正经事'],
    idle:['喵～点我摸摸头吧','一起专注一会儿吗？','今天也要慢慢来哦','我在这里陪着你 🐾','发呆中…偶尔想想小鱼干']
  };
  function say(list, act) {
    const arr = SPEECH[list] || SPEECH.idle;
    S.cat.speech = arr[Math.floor(Math.random() * arr.length)];
    S.cat.action = act || 'idle';
  }
  function catInteract(act, sourceEl) {
    tickCat();
    const c = S.cat;
    let gain = 0;
    if (act === 'pet') { c.mood = Math.min(100,c.mood+7); c.exp += 5; c.petCount++; gain = 6; say('pet','happy'); }
    else if (act === 'feed') { c.hunger = Math.min(100,c.hunger+22); c.mood = Math.min(100,c.mood+6); c.exp += 6; c.feedCount++; gain = 8; say('feed','happy'); }
    else if (act === 'play') { c.mood = Math.min(100,c.mood+12); c.energy = Math.max(10,c.energy-12); c.hunger = Math.max(10,c.hunger-5); c.exp += 8; c.playCount++; gain = 10; say('play','happy'); }
    else if (act === 'nap') { c.energy = Math.min(100,c.energy+25); c.mood = Math.min(100,c.mood+3); c.napCount++; gain = 3; say('nap','sleep'); }
    else { say('idle','happy'); }
    const oldLv = c.level; c.level = catLevel(c.exp);
    if (c.level > oldLv) toast(`🎉 neco 升级到 Lv.${c.level} · ${catTitle(c.level)}！`);
    if (sourceEl) spawnFx(sourceEl, act === 'feed' ? '🐟' : act === 'play' ? '🧶' : act === 'nap' ? '💤' : '♥');
    save(); renderAll();
  }
  function spawnFx(el, ch) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    for (let i=0;i<3;i++) {
      const fx = document.createElement('div');
      fx.className = 'cat-fx'; fx.textContent = ch;
      fx.style.left = (r.left + r.width/2 - 10 + (Math.random()*40-20)) + 'px';
      fx.style.top = (r.top + r.height/2 - 20) + 'px';
      fx.style.animationDelay = (i*0.13) + 's';
      document.body.appendChild(fx);
      setTimeout(() => fx.remove(), 1500);
    }
  }

  /* ---------------- Markdown 简易渲染 ---------------- */
  function mdToHtml(src) {
    let lines = String(src || '').split('\n');
    let out = '', inCode = false, listType = '';
    const inline = t => esc(t)
      .replace(/`([^`]+)`/g,'<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g,'<em>$1</em>')
      .replace(/~~([^~]+)~~/g,'<del>$1</del>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
    const closeList = () => { if (listType) { out += `</${listType}>`; listType = ''; } };
    for (let line of lines) {
      if (/^```/.test(line.trim())) {
        closeList();
        out += inCode ? '</code></pre>' : '<pre><code>';
        inCode = !inCode; continue;
      }
      if (inCode) { out += esc(line) + '\n'; continue; }
      if (/^---+$/.test(line.trim())) { closeList(); out += '<hr>'; continue; }
      let m;
      if ((m = line.match(/^(#{1,3})\s+(.*)$/))) { closeList(); out += `<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`; continue; }
      if ((m = line.match(/^>\s?(.*)$/))) { closeList(); out += `<blockquote>${inline(m[1])}</blockquote>`; continue; }
      if ((m = line.match(/^\s*[-*]\s+\[([ xX])\]\s+(.*)$/))) {
        if (listType !== 'ul') { closeList(); out += '<ul>'; listType = 'ul'; }
        out += `<li><input type="checkbox" disabled ${m[1].toLowerCase()==='x'?'checked':''}> ${inline(m[2])}</li>`; continue;
      }
      if (/^\s*[-*]\s+/.test(line)) {
        if (listType !== 'ul') { closeList(); out += '<ul>'; listType = 'ul'; }
        out += `<li>${inline(line.replace(/^\s*[-*]\s+/,''))}</li>`; continue;
      }
      if (/^\s*\d+\.\s+/.test(line)) {
        if (listType !== 'ol') { closeList(); out += '<ol>'; listType = 'ol'; }
        out += `<li>${inline(line.replace(/^\s*\d+\.\s+/,''))}</li>`; continue;
      }
      if (!line.trim()) { closeList(); continue; }
      closeList(); out += `<p>${inline(line)}</p>`;
    }
    closeList(); if (inCode) out += '</code></pre>';
    return out || '<p style="color:var(--muted)">暂无内容</p>';
  }

  /* ---------------- 渲染：全局 ---------------- */
  function renderChrome() {
    $('#app').classList.toggle('sidebar-collapsed', !!S.sidebarCollapsed);
    document.documentElement.dataset.theme = S.theme;
    $('#themeToggle').innerHTML = S.theme === 'dark' ? I.sun : I.moon;
    $('#themeToggle').title = S.theme === 'dark' ? '切换到浅色灰白' : '切换到深色';
    $$('#themeSegmented button').forEach(b => b.classList.toggle('active', b.dataset.themeVal === S.theme));
    $('#catFabToggle').checked = !!S.catFab;
    $('#catFab').hidden = !S.catFab;
    $('#sidebarToggle').innerHTML = I.menu;
    $$('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === S.view));
    $('#crumbCurrent').textContent = VIEW_TITLES[S.view] || '总览';
    const d = new Date();
    const wk = ['日','一','二','三','四','五','六'][d.getDay()];
    $('#topbarDate').textContent = `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日 · 周${wk}`;
    $('#heroGreeting').textContent = '欢迎回来 · neco* 陪着你';
    $('#navLinkCount').textContent = S.links.length;
    $('#navDocCount').textContent = S.docs.length;
    $('#navTodoCount').textContent = S.todos.filter(t => !t.done).length;
    $('#catMiniAvatar').innerHTML = catSVG({ mood: S.cat.mood>=65?'happy':'calm', sleeping:S.cat.action==='sleep' });
    $('#catMiniName').textContent = S.cat.name;
    $('#catMiniStatus').textContent = `${catMoodText()} · Lv.${S.cat.level}`;
    $('#catFabBtn').innerHTML = catSVG({ mood:'happy', sleeping:S.cat.action==='sleep' });
    $$('.view').forEach(v => v.classList.toggle('active', v.dataset.view === S.view));
  }

  function renderDashboard() {
    const done = S.todos.filter(t=>t.done).length;
    const stats = [
      { ico:'🔗', cls:'c1', num:S.links.length, label:'收藏链接' },
      { ico:'📄', cls:'c2', num:S.docs.length, label:'本地文档' },
      { ico:'✅', cls:'c3', num:`${done}/${S.todos.length}`, label:'待办完成' },
      { ico:'⏱', cls:'c4', num:S.focus.todayMinutes, label:'今日专注(分)' }
    ];
    $('#statsGrid').innerHTML = stats.map(s => `<div class="stat-card"><div class="stat-ico ${s.cls}">${s.ico}</div><div><div class="stat-num">${s.num}</div><div class="stat-label">${s.label}</div></div></div>`).join('');
    $('#heroCat').innerHTML = catSVG({ mood:'happy', sleeping:S.cat.action==='sleep' });

    const quick = S.links.slice(0,6);
    $('#dashQuickLinks').innerHTML = quick.length ? quick.map(l => `
      <a class="quick-link" href="${esc(l.url)}" target="_blank" rel="noopener" title="${esc(l.url)}">
        <span class="ql-icon" style="background:${l.color}">${esc(l.icon||l.name.slice(0,1))}</span>
        <span class="ql-text"><strong>${esc(l.name)}</strong><span>${esc(l.cat)}</span></span>
      </a>`).join('') : '<p style="color:var(--muted);font-size:13px">还没有链接，去「链接收藏」添加吧</p>';

    const recent = [...S.docs].sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,4);
    $('#dashRecentDocs').innerHTML = recent.length ? recent.map(d => `
      <div class="recent-doc" data-open-doc="${d.id}">
        <div class="rd-ico">📄</div>
        <div class="rd-info"><strong>${esc(d.title||'无标题文档')}</strong><span>${fmtTime(d.updatedAt)} · ${(d.content||'').length} 字</span></div>
        <span class="rd-arrow">›</span>
      </div>`).join('') : '<p style="color:var(--muted);font-size:13px">还没有文档，点上方「新建文档」开始吧</p>';

    const undone = S.todos.filter(t=>!t.done).slice(0,5);
    $('#dashTodoSub').textContent = undone.length ? `还有 ${undone.length} 项待完成` : '今天都完成啦 🎉';
    $('#dashTodo').innerHTML = undone.length ? undone.map(t => `
      <div class="dash-todo-item" data-toggle-todo="${t.id}"><span class="chk"></span><span>${esc(t.text)}</span><span class="pri ${t.pri}"></span></div>
    `).join('') : '<div style="color:var(--muted);font-size:12.5px;padding:8px 4px">暂无待办，享受清闲吧 ☕</div>';

    $('#quickNote').value = S.quickNote || '';
    $('#noteCount').textContent = `${(S.quickNote||'').length} 字`;
  }

  let linkCat = '全部';
  function renderLinks() {
    $('#linkTabs').innerHTML = ['全部',...CATEGORIES].map(c => `<button class="tab ${linkCat===c?'active':''}" data-link-cat="${c}">${c}</button>`).join('');
    const kw = ($('#linkSearch').value || '').trim().toLowerCase();
    const list = S.links.filter(l => (linkCat==='全部' || l.cat===linkCat) && (!kw || (l.name+l.url+l.desc).toLowerCase().includes(kw)));
    $('#linkEmpty').hidden = list.length > 0;
    $('#linkGrid').innerHTML = list.map(l => `
      <div class="link-card">
        <div class="link-card-ops">
          <button class="mini-op" data-edit-link="${l.id}" title="编辑">✎</button>
          <button class="mini-op del" data-del-link="${l.id}" title="删除">✕</button>
        </div>
        <div class="link-card-top">
          <div class="link-card-icon" style="background:${l.color}">${esc(l.icon || l.name.slice(0,2))}</div>
          <div class="link-card-title"><strong>${esc(l.name)}</strong><small>${esc(l.url.replace(/^https?:\/\//,''))}</small></div>
        </div>
        <div class="link-card-desc">${esc(l.desc || '点击右侧按钮打开网站')}</div>
        <div class="link-card-foot">
          <span class="link-tag">${esc(l.cat)}</span>
          <a class="link-open" href="${esc(l.url)}" target="_blank" rel="noopener">打开 ↗</a>
        </div>
      </div>`).join('');
  }

  function currentDoc() {
    let d = S.docs.find(x => x.id === S.activeDocId);
    if (!d && S.docs.length) { d = S.docs[0]; S.activeDocId = d.id; }
    return d || null;
  }
  function renderDocs() {
    const kw = ($('#docSearch').value || '').trim().toLowerCase();
    const list = [...S.docs].sort((a,b)=>b.updatedAt-a.updatedAt).filter(d => !kw || (d.title+d.content).toLowerCase().includes(kw));
    $('#docList').innerHTML = list.map(d => `
      <div class="doc-item ${d.id===S.activeDocId?'active':''}" data-doc-id="${d.id}">
        <div class="doc-item-title">${esc(d.title||'无标题文档')}</div>
        <div class="doc-item-meta"><span>${fmtTime(d.updatedAt)}</span><span>${(d.content||'').length}字</span></div>
        <button class="doc-item-del" data-del-doc="${d.id}" title="删除">✕</button>
      </div>`).join('');
    const d = currentDoc();
    const pane = $('#editorPane');
    pane.style.display = d ? '' : 'none';
    if (!d) return;
    if (document.activeElement !== $('#docTitle')) $('#docTitle').value = d.title || '';
    if (document.activeElement !== $('#docContent')) $('#docContent').value = d.content || '';
    $('#docPreview').innerHTML = mdToHtml(d.content);
    $('#docWordCount').textContent = `${(d.content||'').length} 字`;
    $('#editorBody').dataset.mode = S.docMode || 'write';
    $$('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === (S.docMode||'write')));
  }
  function setSaveMeta(text) { $('#docMeta').textContent = text; }

  let todoTab = 'all';
  function toggleTodo(id) {
    const t = S.todos.find(x => x.id === id);
    if (!t) return;
    t.done = !t.done;
    save(); renderAll();
  }
  function renderTodo() {
    const done = S.todos.filter(t=>t.done).length;
    $('#todoProgressPill').textContent = `${done} / ${S.todos.length} 已完成`;
    $('#todoTabs').innerHTML = [['all','全部'],['active','未完成'],['done','已完成']].map(([k,v]) => `<button class="tab ${todoTab===k?'active':''}" data-todo-tab="${k}">${v}</button>`).join('');
    const list = S.todos.filter(t => todoTab==='all' || (todoTab==='active'?!t.done:t.done));
    const priText = { high:'重要', normal:'普通', low:'稍后' };
    $('#todoList').innerHTML = list.length ? list.map(t => `
      <div class="todo-item ${t.done?'done':''}">
        <div class="chk" data-toggle-todo="${t.id}">${t.done?'✓':''}</div>
        <span class="todo-text">${esc(t.text)}</span>
        <span class="todo-pri-tag ${t.pri}">${priText[t.pri]||'普通'}</span>
        <button class="mini-op" data-edit-todo="${t.id}" title="编辑">✎</button>
        <button class="mini-op del" data-del-todo="${t.id}" title="删除">✕</button>
      </div>`).join('') : '<div class="empty-state" style="padding:32px"><p>这里空空如也</p></div>';
    const pct = S.todos.length ? Math.round(done/S.todos.length*100) : 0;
    $('#todoSummary').innerHTML = `
      <div><div class="ts-row"><span>完成进度</span><strong>${pct}%</strong></div><div class="ts-bar"><div class="ts-bar-fill" style="width:${pct}%"></div></div></div>
      <div class="ts-row"><span>全部事项</span><strong>${S.todos.length}</strong></div>
      <div class="ts-row"><span>待完成</span><strong>${S.todos.length-done}</strong></div>
      <div class="ts-row"><span>重要事项</span><strong>${S.todos.filter(t=>t.pri==='high'&&!t.done).length}</strong></div>`;
  }

  /* ---------------- 番茄钟 ---------------- */
  let timer = { total:25*60, left:25*60, running:false, mode:'focus', interval:null, label:'保持专注' };
  const CIRC = 2 * Math.PI * 106;
  function renderFocus() {
    const min = $('#timerDigits');
    min.textContent = `${pad(Math.floor(timer.left/60))}:${pad(timer.left%60)}`;
    $('#ringProgress').style.strokeDasharray = CIRC;
    $('#ringProgress').style.strokeDashoffset = CIRC * (1 - timer.left / timer.total);
    $('#timerStart').textContent = timer.running ? '暂停' : (timer.left < timer.total ? '继续' : '开始专注');
    $('#timerLabel').textContent = timer.running ? timer.label : (timer.mode==='focus'?'保持专注':'放松一下');
    $$('#focusModes button').forEach(b => b.classList.toggle('active', Number(b.dataset.min)*60 === timer.total && b.dataset.min === String(timer.total/60)));
    $('#focusStats').innerHTML = `
      <div class="fs-box"><strong>${S.focus.todayMinutes}</strong><span>今日分钟</span></div>
      <div class="fs-box"><strong>${S.focus.logs.filter(x=>x.day===todayKey()).length}</strong><span>今日番茄</span></div>
      <div class="fs-box"><strong>${S.focus.totalSessions}</strong><span>累计番茄</span></div>`;
    $('#focusLog').innerHTML = S.focus.logs.length ? S.focus.logs.slice(0,8).map(l => `
      <div class="fl-item"><span class="fl-dot"></span><span>${esc(l.task||'专注时段')} · ${l.min}分钟</span><time>${esc(l.time)}</time></div>
    `).join('') : '<div style="color:var(--muted);font-size:12.5px;padding:6px 2px">还没有完成记录，开始第一个番茄吧 🍅</div>';
  }
  function stopTimer() { clearInterval(timer.interval); timer.interval = null; timer.running = false; }
  function toggleTimer() {
    if (timer.running) { stopTimer(); renderFocus(); return; }
    timer.running = true;
    timer.label = $('#focusTaskInput').value.trim() ? '正在专注：' + $('#focusTaskInput').value.trim() : (timer.mode==='focus'?'保持专注':'放松一下');
    timer.interval = setInterval(() => {
      timer.left--;
      if (timer.left <= 0) {
        stopTimer(); timer.left = 0; renderFocus();
        if (timer.mode === 'focus') {
          S.focus.todayMinutes += Math.round(timer.total/60);
          S.focus.totalSessions++;
          S.focus.logs.unshift({ day:todayKey(), min:Math.round(timer.total/60), task:$('#focusTaskInput').value.trim(), time:`${pad(new Date().getHours())}:${pad(new Date().getMinutes())}` });
          S.cat.mood = Math.min(100,S.cat.mood+8); S.cat.exp += 12; S.cat.level = catLevel(S.cat.exp);
          say('pet','happy');
          toast('🍅 番茄完成！neco 也为你开心，心情 +8');
          save();
        } else { toast('☕ 休息结束，准备好继续了吗？'); }
        timer.left = timer.total;
        renderAll();
        return;
      }
      renderFocus();
    }, 1000);
    renderFocus();
  }
  function setTimerMode(min) {
    stopTimer();
    timer.total = min * 60; timer.left = timer.total;
    timer.mode = min === 25 ? 'focus' : 'break';
    renderFocus();
  }

  /* ---------------- 猫咪页 ---------------- */
  function renderCat() {
    const sleeping = S.cat.action === 'sleep';
    const big = $('#catBig');
    big.innerHTML = catSVG({ mood: S.cat.mood>=70?'happy':'calm', sleeping });
    $('#catSpeech').textContent = S.cat.speech || '喵～';
    $('#catLevelText').textContent = `Lv.${S.cat.level} · ${catTitle(S.cat.level)}`;
    const bars = [
      ['心情', S.cat.mood, 'mood'], ['饱食', S.cat.hunger, 'hunger'], ['精力', S.cat.energy, 'energy']
    ];
    $('#catBars').innerHTML = bars.map(([name,val,cls]) => `
      <div class="cat-bar-row"><div class="cat-bar-label"><span>${name}</span><strong>${val}%</strong></div><div class="bar-track"><div class="bar-fill ${cls}" style="width:${val}%"></div></div></div>`).join('');
    $('#catExpText').textContent = `${S.cat.exp % 100} / 100`;
    $('#catExpBar').style.width = `${S.cat.exp % 100}%`;
    const days = Math.max(1, Math.floor((Date.now()-S.cat.bornAt)/86400000)+1);
    $('#catFacts').innerHTML = `
      <div class="cat-fact"><span>名字</span><strong>${esc(S.cat.name)}</strong></div>
      <div class="cat-fact"><span>陪伴天数</span><strong>${days} 天</strong></div>
      <div class="cat-fact"><span>被摸摸</span><strong>${S.cat.petCount} 次</strong></div>
      <div class="cat-fact"><span>吃掉小鱼</span><strong>${S.cat.feedCount} 条</strong></div>
      <div class="cat-fact"><span>玩耍次数</span><strong>${S.cat.playCount} 次</strong></div>
      <div class="cat-fact"><span>小睡次数</span><strong>${S.cat.napCount} 次</strong></div>`;
    $$('.cat-act').forEach(b => b.classList.toggle('active', false));
  }

  /* ---------------- AI 对话（多服务商） ---------------- */
  let kimiBusy = false, kimiAbort = null;
  let kimiProxyBase = undefined; // undefined=未探测, string=可用代理前缀, null=不可用

  const AI_PROVIDERS = {
    zhipu: {
      name: '智谱 GLM（免费）',
      baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
      models: ['glm-4-flash','glm-4-flash-250414','glm-4.5-flash','glm-4-air','glm-4-plus'],
      defaultModel: 'glm-4-flash',
      keyUrl: 'https://open.bigmodel.cn/console/api-keys',
      note: 'GLM-4-Flash 永久免费、不限量，国内直连，OpenAI 兼容'
    },
    deepseek: {
      name: 'DeepSeek',
      baseUrl: 'https://api.deepseek.com/v1',
      models: ['deepseek-chat','deepseek-reasoner'],
      defaultModel: 'deepseek-chat',
      keyUrl: 'https://platform.deepseek.com/api_keys',
      note: '按量付费、价格极低，需账户有余额'
    },
    kimi: {
      name: 'Kimi（月之暗面）',
      baseUrl: 'https://api.moonshot.cn/v1',
      models: ['kimi-k3.1-pro','kimi-k3.1-pro-highspeed','kimi-k3','moonshot-v1-8k','moonshot-v1-32k','moonshot-v1-128k'],
      defaultModel: 'kimi-k3.1-pro',
      keyUrl: 'https://platform.moonshot.cn/console/api-keys',
      note: '按量付费，需账户有余额'
    },
    custom: {
      name: '自定义（OpenAI 兼容）',
      baseUrl: '',
      models: [],
      defaultModel: '',
      keyUrl: '',
      note: '填写任意兼容 /chat/completions 的 Base URL 与模型名'
    }
  };

  function aiProv() { return AI_PROVIDERS[S.kimi.provider] ? S.kimi.provider : 'zhipu'; }
  function aiBaseUrl() {
    const p = aiProv();
    return p === 'custom' ? (S.kimi.customBaseUrl || '').replace(/\/$/,'') : AI_PROVIDERS[p].baseUrl;
  }
  function aiModel() { return (S.kimi.models || {})[aiProv()] || AI_PROVIDERS[aiProv()].defaultModel || ''; }
  function aiApiKey() { return ((S.kimi.keys || {})[aiProv()] || '').trim(); }
  function aiReady() { return !!aiApiKey() && !!aiBaseUrl() && !!aiModel(); }
  function kimiReady() { return aiReady(); }

  // 探测本地转发代理：优先同源，其次本机 8765 端口（内置预览快照场景）
  async function detectKimiProxy(force) {
    if (!force && kimiProxyBase !== undefined) return kimiProxyBase;
    const candidates = ['', 'http://127.0.0.1:8765'];
    for (const base of candidates) {
      try {
        const r = await fetch(base + '/api/ai/health', { cache:'no-store' });
        if (r.ok) { const j = await r.json().catch(()=>({})); if (j.ok) { kimiProxyBase = base + '/api/ai'; return kimiProxyBase; } }
      } catch {}
    }
    kimiProxyBase = null;
    return null;
  }
  function kimiEndpoint(path) {
    const direct = aiBaseUrl() + '/' + path;
    return kimiProxyBase ? kimiProxyBase + '/' + path : direct;
  }
  // 根据状态码 + 服务器原文分类错误（余额不足常被归到 429，需按内容识别）
  function kimiErrorText(status, detail, via = '') {
    const d = (detail || '').toLowerCase();
    const tail = via ? '（' + via + '）' : '';
    if (status === 401) return 'API Key 无效（401' + tail + '）：请确认 Key 完整无空格，且与所选服务商一致' + (detail ? ' · ' + detail : '');
    if (/insufficient balance|suspended|recharge|billing|balance|余额|欠费|insufficient_quota/.test(d))
      return '账户余额不足或已暂停（' + status + '）：请到对应平台控制台充值或检查套餐，充值后即可恢复' + (detail ? ' · ' + detail : '');
    if (status === 402) return '账户余额不足（402）：请到对应平台充值' + (detail ? ' · ' + detail : '');
    if (status === 429) return '请求过于频繁（429，已触发限流）：稍等片刻再试' + (detail ? ' · ' + detail : '');
    return '请求失败（HTTP ' + status + tail + '）' + (detail ? ' · ' + detail : '');
  }

  function renderKimi() {
    const k = S.kimi;
    const prov = aiProv(), preset = AI_PROVIDERS[prov];
    const ready = aiReady();
    const statusEl = $('#kimiStatus');
    statusEl.classList.toggle('ready', ready);
    statusEl.innerHTML = `<span class="kimi-status-dot"></span>${ready ? preset.name + ' · ' + esc(aiModel()) : '未配置 API Key'}`;
    $('#kimiStatusDot').style.background = ready ? 'var(--ok)' : 'var(--danger)';
    $('#kimiProviderSelect').value = prov;
    const sel = $('#kimiModelSelect');
    const models = preset.models.slice();
    const curModel = aiModel();
    if (curModel && !models.includes(curModel)) models.push(curModel);
    sel.innerHTML = models.length
      ? models.map(m => `<option value="${esc(m)}">${esc(m)}</option>`).join('')
      : '<option value="">（在 API 设置里填写模型）</option>';
    if (curModel) sel.value = curModel;
    $('#kimiHint').textContent = ready
      ? 'Enter 发送 · Shift+Enter 换行 · 当前：' + preset.name + '（' + (kimiProxyBase ? '本地代理' : '直连') + '）'
      : '需要 API Key 才能对话，点右上角「API 设置」填写';
    $('#kimiSendBtn').textContent = kimiBusy ? '停止' : '发送';
    const box = $('#kimiMessages');
    const msgs = k.messages || [];
    if (!msgs.length) {
      box.innerHTML = `<div class="kimi-empty">
        <div class="kimi-empty-ico"><img src="${NECO_IMG}" alt="AI" /></div>
        <h3>和 AI 聊聊吧</h3>
        <p>${ready ? '输入消息开始对话，支持多轮上下文与 Markdown 格式，内容只保存在本机。' : '点右上角「API 设置」填入服务商 API Key（推荐免费的智谱 GLM），即可流式对话。'}</p>
      </div>`;
      return;
    }
    box.innerHTML = msgs.map(m => {
      if (m.role === 'user') return `<div class="kimi-msg user"><div class="kimi-avatar">${esc(S.cat.name || '我').slice(0,1)}</div><div class="kimi-bubble"><p>${esc(m.content)}</p></div></div>`;
      if (m.error) return `<div class="kimi-msg error"><div class="kimi-avatar">A</div><div class="kimi-bubble">${esc(m.content)}</div></div>`;
      return `<div class="kimi-msg assistant"><div class="kimi-avatar"><img src="${NECO_IMG}" alt="AI" /></div><div class="kimi-bubble"><div class="markdown-body">${mdToHtml(m.content)}</div></div></div>`;
    }).join('');
    box.scrollTop = box.scrollHeight;
  }

  function kimiConfigModal() {
    const k = S.kimi;
    const prov = aiProv();
    openModal({
      title: 'AI 对话设置',
      confirmText: '保存设置',
      body: `
        <div class="form-field"><label>服务商</label><select id="kfProv">
          ${Object.entries(AI_PROVIDERS).map(([key,p]) => `<option value="${key}" ${prov===key?'selected':''}>${esc(p.name)}</option>`).join('')}
        </select></div>
        <p class="setting-desc" id="kfNote" style="margin:-4px 0 12px;font-size:11.5px">${esc(AI_PROVIDERS[prov].note)}</p>
        <div class="form-field"><label>API Key</label><div class="kimi-key-input"><input id="kfKey" type="password" value="${esc(aiApiKey())}" placeholder="sk-..." autocomplete="off" /><span class="kimi-key-toggle" id="kfToggle">显示</span></div></div>
        <div id="kfCustomFields" ${prov==='custom'?'':'hidden'}>
          <div class="form-field"><label>自定义 Base URL</label><input id="kfCustomBase" value="${esc(k.customBaseUrl||'')}" placeholder="https://your-api.example.com/v1" /></div>
          <div class="form-field"><label>自定义模型名</label><input id="kfCustomModel" value="${esc((k.models||{}).custom||'')}" placeholder="模型 ID" /></div>
        </div>
        <div class="form-field" id="kfModelField" ${prov==='custom'?'hidden':''}><label>模型</label><select id="kfModel">${AI_PROVIDERS[prov].models.map(m=>`<option ${aiModel()===m?'selected':''}>${esc(m)}</option>`).join('')}</select></div>
        <div class="form-field"><label>系统提示词（可选）</label><textarea id="kfPrompt" rows="3" placeholder="设定 AI 的角色与语气">${esc(k.systemPrompt || '')}</textarea></div>
        <div style="display:flex;gap:8px;margin-top:4px"><button type="button" class="btn btn-ghost btn-sm" id="kfTest">测试连接</button><a id="kfKeyLink" href="${esc(AI_PROVIDERS[prov].keyUrl)}" target="_blank" rel="noopener" style="font-size:12px;color:var(--accent-ink);align-self:center">获取 Key ↗</a><span id="kfTestResult" style="font-size:12px;color:var(--muted);align-self:center"></span></div>
        <div class="setting-desc" id="kfChannel" style="margin-top:10px;font-size:11.5px">检测连接通道中…</div>`,
      onOpen: body => {
        const syncFields = () => {
          const p = $('#kfProv', body).value, preset = AI_PROVIDERS[p];
          $('#kfNote', body).textContent = preset.note;
          $('#kfKey', body).value = ((S.kimi.keys||{})[p] || '').trim();
          $('#kfCustomFields', body).hidden = p !== 'custom';
          $('#kfModelField', body).hidden = p === 'custom';
          $('#kfKeyLink', body).href = preset.keyUrl || '#';
          $('#kfKeyLink', body).style.display = preset.keyUrl ? '' : 'none';
          $('#kfTestResult', body).textContent = '';
          if (p !== 'custom') {
            const models = preset.models.slice();
            const cur = (S.kimi.models||{})[p] || preset.defaultModel;
            if (cur && !models.includes(cur)) models.push(cur);
            $('#kfModel', body).innerHTML = models.map(m => `<option ${cur===m?'selected':''}>${esc(m)}</option>`).join('');
          } else {
            $('#kfCustomBase', body).value = S.kimi.customBaseUrl || '';
            $('#kfCustomModel', body).value = (S.kimi.models||{}).custom || '';
          }
        };
        $('#kfProv', body).onchange = syncFields;
        $('#kfToggle', body).onclick = e => {
          const inp = $('#kfKey', body);
          const show = inp.type === 'password';
          inp.type = show ? 'text' : 'password';
          e.target.textContent = show ? '隐藏' : '显示';
        };
        detectKimiProxy(true).then(p => {
          const el = $('#kfChannel', body);
          if (el) el.textContent = p
            ? '✓ 已启用本地转发代理（' + esc(p) + '），请求同源转发，可绕开浏览器跨域限制。'
            : '⚠ 未检测到本地代理，将走浏览器直连。若报 Failed to fetch，请用 workbench/server.py 启动工作台。';
        });
        $('#kfTest', body).onclick = async () => {
          const key = $('#kfKey', body).value.trim();
          const p = $('#kfProv', body).value;
          const base = p === 'custom' ? $('#kfCustomBase', body).value.trim().replace(/\/$/,'') : AI_PROVIDERS[p].baseUrl;
          const res = $('#kfTestResult', body);
          if (!key) { res.textContent = '请先填写 API Key'; return; }
          if (!base) { res.textContent = '请先填写 Base URL'; return; }
          res.textContent = '检测连接通道…';
          const proxy = await detectKimiProxy(true);
          const via = proxy ? '本地代理' : '浏览器直连';
          const url = (proxy || base) + '/models';
          const headers = { Authorization:'Bearer '+key };
          if (proxy) headers['X-AI-Base'] = base;
          res.textContent = '测试中（' + via + '）…';
          try {
            const r = await fetch(url, { headers });
            let detail = '';
            try { const j = await r.json(); detail = j.error?.message || j.message || ''; } catch {}
            if (r.ok) res.textContent = '✓ 连接成功，密钥有效（' + via + '）';
            else if (r.status === 404) res.textContent = '✓ 服务器可达（' + via + '，部分服务商不开放 /models 列表，可直接发送消息测试）';
            else res.textContent = '✗ ' + kimiErrorText(r.status, detail || (r.status === 401 ? 'Invalid Authentication' : ''), via);
          } catch (err) {
            const em = (err.message || '无法连接');
            res.textContent = proxy
              ? '✗ 本地代理转发失败（' + via + '）：' + em + ' · 请确认本机网络/系统代理正常'
              : '✗ 无法连接（浏览器直连被拦截）：' + em + ' · 请运行 python3 server.py 8765 启动工作台启用本地代理';
          }
        };
      },
      onConfirm: body => {
        const p = $('#kfProv', body).value;
        S.kimi.provider = p;
        S.kimi.keys = S.kimi.keys || {};
        S.kimi.models = S.kimi.models || {};
        S.kimi.keys[p] = $('#kfKey', body).value.trim();
        if (p === 'custom') {
          S.kimi.customBaseUrl = $('#kfCustomBase', body).value.trim().replace(/\/$/,'');
          S.kimi.models.custom = $('#kfCustomModel', body).value.trim();
        } else {
          S.kimi.models[p] = $('#kfModel', body).value;
        }
        S.kimi.systemPrompt = $('#kfPrompt', body).value.trim();
        // 同步旧字段
        S.kimi.apiKey = S.kimi.keys[p];
        S.kimi.baseUrl = aiBaseUrl();
        S.kimi.model = aiModel();
        save(); renderKimi(); toast(aiReady() ? 'AI 配置已保存（' + AI_PROVIDERS[p].name + '）' : '已保存（尚未填写完整配置）');
      }
    });
  }

  async function kimiSend() {
    if (kimiBusy) { if (kimiAbort) kimiAbort.abort(); return; }
    if (!aiReady()) { toast('请先配置 API Key', true); kimiConfigModal(); return; }
    const inp = $('#kimiInput');
    const text = (inp.value || '').trim();
    if (!text) return;
    inp.value = '';
    const k = S.kimi;
    k.messages.push({ role:'user', content:text });
    k.messages.push({ role:'assistant', content:'' });
    save(); renderKimi();
    kimiBusy = true; kimiAbort = new AbortController();
    $('#kimiSendBtn').textContent = '停止';
    const box = $('#kimiMessages');
    const lastBubble = box.querySelector('.kimi-msg.assistant:last-child .kimi-bubble');
    if (lastBubble) lastBubble.innerHTML = '<div class="markdown-body"><span class="kimi-cursor"></span></div>';
    const payload = {
      model: aiModel(),
      stream: true,
      messages: [
        ...(k.systemPrompt ? [{ role:'system', content:k.systemPrompt }] : []),
        ...k.messages.filter(m => !m.error && m.content).slice(0, -1).map(m => ({ role:m.role, content:m.content }))
      ]
    };
    let full = '';
    try {
      await detectKimiProxy();
      const headers = { 'Content-Type':'application/json', Authorization:'Bearer ' + aiApiKey() };
      if (kimiProxyBase) headers['X-AI-Base'] = aiBaseUrl();
      const resp = await fetch(kimiEndpoint('chat/completions'), {
        method:'POST',
        headers,
        body: JSON.stringify(payload),
        signal: kimiAbort.signal
      });
      if (!resp.ok) {
        let detail = '';
        try { const j = await resp.json(); detail = j.error?.message || j.message || ''; } catch {}
        throw new Error(kimiErrorText(resp.status, detail));
      }
      const reader = resp.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buf = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream:true });
        const lines = buf.split('\n');
        buf = lines.pop() || '';
        for (const line of lines) {
          const s = line.trim();
          if (!s.startsWith('data:')) continue;
          const data = s.slice(5).trim();
          if (data === '[DONE]') continue;
          try {
            const obj = JSON.parse(data);
            const delta = obj.choices?.[0]?.delta?.content || '';
            if (delta) {
              full += delta;
              if (lastBubble) lastBubble.innerHTML = '<div class="markdown-body">' + mdToHtml(full) + '<span class="kimi-cursor"></span></div>';
              box.scrollTop = box.scrollHeight;
            }
          } catch {}
        }
      }
      k.messages[k.messages.length - 1] = { role:'assistant', content: full || '（无响应内容）' };
    } catch (err) {
      let msg;
      if (err.name === 'AbortError') {
        msg = '（已停止生成）' + (full ? '\n\n' + full : '');
      } else if (/failed to fetch|load failed|networkerror|network request failed/i.test(err.message || '')) {
        const proxy = kimiProxyBase;
        msg = proxy
          ? '⚠ 本地代理转发失败：本机服务无法连接上游 AI 服务。请确认网络可达（或系统代理正常），稍后重试。'
          : '⚠ 无法连接 AI 服务：本地代理未运行，浏览器直连又被拦截。请先用以下命令启动工作台：\n\ncd ' + (typeof WORKBENCH_DIR !== 'undefined' ? WORKBENCH_DIR : 'workbench') + ' && python3 server.py 8765\n\n然后刷新本页再发消息。';
      } else {
        msg = '⚠ ' + (err.message || '请求失败，请检查网络、API Key 与跨域设置');
      }
      k.messages[k.messages.length - 1] = { role:'assistant', content: msg, error: err.name !== 'AbortError' };
      toast(err.name === 'AbortError' ? '已停止生成' : 'AI 请求失败', true);
    } finally {
      kimiBusy = false; kimiAbort = null;
      save(); renderKimi();
    }
  }

  function renderAll() { tickCat(); renderChrome(); renderDashboard(); renderLinks(); renderDocs(); renderTodo(); renderFocus(); renderKimi(); renderCat(); }

  /* ---------------- 导航 ---------------- */
  function goto(view) {
    if (!VIEW_TITLES[view]) return;
    S.view = view;
    saveSoon();
    renderChrome();
    if (view === 'cat') renderCat();
    if (view === 'links') renderLinks();
    if (view === 'todo') renderTodo();
    if (view === 'focus') renderFocus();
    if (view === 'docs') renderDocs();
    if (view === 'kimi') { renderKimi(); setTimeout(()=>$('#kimiInput').focus(), 60); }
    $('#content').scrollTop = 0;
    if (window.innerWidth <= 760) S.sidebarCollapsed = true, renderChrome();
  }

  /* ---------------- 文档操作 ---------------- */
  function newDoc() {
    const d = { id:uid(), title:'', content:'', updatedAt:Date.now() };
    S.docs.unshift(d); S.activeDocId = d.id; S.docMode = 'write';
    save(); goto('docs'); renderDocs();
    setTimeout(()=>$('#docTitle').focus(), 60);
    toast('已创建新文档');
  }
  function persistActiveDoc() {
    const d = currentDoc(); if (!d) return;
    d.title = $('#docTitle').value;
    d.content = $('#docContent').value;
    d.updatedAt = Date.now();
    saveSoon();
    $('#docWordCount').textContent = `${d.content.length} 字`;
    $('#docPreview').innerHTML = mdToHtml(d.content);
    setSaveMeta('保存中…');
    clearTimeout(persistActiveDoc._t);
    persistActiveDoc._t = setTimeout(() => { save(); setSaveMeta('已保存 ' + new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})); renderDocs(); }, 450);
  }
  function exportActiveDoc() {
    const d = currentDoc(); if (!d) return toast('没有可导出的文档');
    const blob = new Blob([d.content || ''], { type:'text/markdown;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (d.title || '无标题文档').replace(/[\\/:*?"<>|]/g,'_') + '.md';
    a.click(); URL.revokeObjectURL(a.href);
    toast('已导出 Markdown 文件');
  }
  function insertFormat(fmt) {
    const ta = $('#docContent');
    const s = ta.selectionStart, e = ta.selectionEnd, sel = ta.value.slice(s,e);
    let ins = '', caret = 0;
    const wrap = (a,b,ph) => { ins = a + (sel||ph) + b; caret = a.length + (sel||ph).length; };
    switch(fmt) {
      case 'bold': wrap('**','**','加粗文字'); break;
      case 'italic': wrap('*','*','斜体文字'); break;
      case 'h1': ins = '\n# ' + (sel||'一级标题') + '\n'; caret = ins.length; break;
      case 'h2': ins = '\n## ' + (sel||'二级标题') + '\n'; caret = ins.length; break;
      case 'ul': ins = '\n' + (sel||'列表项').split('\n').map(x=>'- '+x).join('\n') + '\n'; caret = ins.length; break;
      case 'check': ins = '\n- [ ] ' + (sel||'任务项') + '\n'; caret = ins.length; break;
      case 'quote': ins = '\n> ' + (sel||'引用内容') + '\n'; caret = ins.length; break;
      case 'code': ins = '\n```\n' + (sel||'代码') + '\n```\n'; caret = ins.length; break;
      case 'link': ins = `[${sel||'链接文字'}](https://)`; caret = ins.length - 1; break;
      case 'hr': ins = '\n---\n'; caret = ins.length; break;
    }
    ta.value = ta.value.slice(0,s) + ins + ta.value.slice(e);
    ta.focus(); ta.setSelectionRange(s+caret, s+caret);
    persistActiveDoc();
  }

  /* ---------------- 链接弹窗 ---------------- */
  function linkForm(l) {
    l = l || { name:'', url:'https://', cat:'常用网站', desc:'', icon:'', color:SWATCHES[1] };
    return `
      <div class="form-field"><label>名称</label><input id="fName" value="${esc(l.name)}" placeholder="例如：GitHub" /></div>
      <div class="form-field"><label>网址</label><input id="fUrl" value="${esc(l.url)}" placeholder="https://example.com" /></div>
      <div class="form-field"><label>分组</label><select id="fCat">${CATEGORIES.map(c=>`<option ${c===l.cat?'selected':''}>${c}</option>`).join('')}</select></div>
      <div class="form-field"><label>描述（可选）</label><input id="fDesc" value="${esc(l.desc)}" placeholder="一句话说明这个网站" /></div>
      <div class="form-field"><label>图标文字（可选，留空取名称前两位）</label><input id="fIcon" value="${esc(l.icon)}" maxlength="3" placeholder="GH" /></div>
      <div class="form-field"><label>图标配色</label><div class="color-row" id="fColors">${SWATCHES.map(c=>`<button type="button" class="color-swatch ${c===l.color?'active':''}" data-color="${c}" style="background:${c}"></button>`).join('')}</div></div>`;
  }
  function editLink(id) {
    const l = S.links.find(x=>x.id===id); if (!l) return;
    openModal({
      title:'编辑链接', body:linkForm(l), onOpen:bindColorSwatches,
      onConfirm:body => {
        const url = $('#fUrl',body).value.trim();
        const name = $('#fName',body).value.trim();
        if (!name) { toast('请填写名称', true); return false; }
        if (!/^https?:\/\//i.test(url)) { toast('网址需以 http:// 或 https:// 开头', true); return false; }
        Object.assign(l, { name, url, cat:$('#fCat',body).value, desc:$('#fDesc',body).value.trim(), icon:$('#fIcon',body).value.trim(), color:$('.color-swatch.active',body)?.dataset.color || l.color });
        save(); renderAll(); toast('链接已更新');
      }
    });
  }
  function addLink() {
    openModal({
      title:'添加链接', body:linkForm(null), onOpen:bindColorSwatches,
      onConfirm:body => {
        const url = $('#fUrl',body).value.trim();
        const name = $('#fName',body).value.trim();
        if (!name) { toast('请填写名称', true); return false; }
        if (!/^https?:\/\//i.test(url)) { toast('网址需以 http:// 或 https:// 开头', true); return false; }
        S.links.push({ id:uid(), name, url, cat:$('#fCat',body).value, desc:$('#fDesc',body).value.trim(), icon:$('#fIcon',body).value.trim(), color:$('.color-swatch.active',body)?.dataset.color || SWATCHES[1] });
        save(); renderAll(); toast('已添加链接');
      }
    });
  }
  function bindColorSwatches(body) {
    $$('.color-swatch',body).forEach(b => b.onclick = () => { $$('.color-swatch',body).forEach(x=>x.classList.remove('active')); b.classList.add('active'); });
  }

  /* ---------------- 全局搜索 ---------------- */
  function buildCmdItems(q) {
    q = (q||'').trim().toLowerCase();
    const items = [];
    S.links.forEach(l => { if (!q || (l.name+l.url+l.desc+l.cat).toLowerCase().includes(q)) items.push({ ico:'🔗', title:l.name, sub:`链接 · ${l.cat} · ${l.url}`, action:()=>window.open(l.url,'_blank','noopener') }); });
    S.docs.forEach(d => { if (!q || (d.title+d.content).toLowerCase().includes(q)) items.push({ ico:'📄', title:d.title||'无标题文档', sub:`文档 · ${fmtTime(d.updatedAt)}`, action:()=>{ S.activeDocId=d.id; goto('docs'); renderDocs(); } }); });
    S.todos.forEach(t => { if (!q || t.text.toLowerCase().includes(q)) items.push({ ico:'☑', title:t.text, sub:`待办 · ${t.done?'已完成':'未完成'}`, action:()=>goto('todo') }); });
    if (!q) {
      items.unshift({ ico:'＋', title:'新建文档', sub:'指令', action:newDoc });
      items.unshift({ ico:'🔗', title:'添加链接', sub:'指令', action:addLink });
    }
    return items;
  }
  let cmdItems = [], cmdSel = 0;
  function renderCmd() {
    const q = $('#cmdInput').value;
    cmdItems = buildCmdItems(q); cmdSel = Math.min(cmdSel, Math.max(0,cmdItems.length-1));
    $('#cmdResults').innerHTML = cmdItems.length ? cmdItems.map((it,i) => `
      <div class="cmd-item ${i===cmdSel?'selected':''}" data-cmd="${i}"><span class="cmd-ico">${it.ico}</span><div class="cmd-text"><strong>${esc(it.title)}</strong><span>${esc(it.sub)}</span></div></div>
    `).join('') : '<div class="cmd-empty">没有找到匹配的内容</div>';
  }
  function openCmd() { $('#searchBackdrop').hidden = false; $('#cmdInput').value=''; cmdSel=0; renderCmd(); setTimeout(()=>$('#cmdInput').focus(),30); }
  function closeCmd() { $('#searchBackdrop').hidden = true; }
  function runCmd(i) { const it = cmdItems[i]; closeCmd(); if (it) it.action(); }

  /* ---------------- 事件绑定 ---------------- */
  function bindEvents() {
    // 导航
    $$('.nav-item').forEach(b => b.onclick = () => goto(b.dataset.view));
    $$('[data-goto]').forEach(b => b.onclick = () => goto(b.dataset.goto));
    $('#sidebarToggle').onclick = () => { S.sidebarCollapsed = !S.sidebarCollapsed; renderChrome(); saveSoon(); };
    $('#sidebarClose').onclick = () => { S.sidebarCollapsed = true; renderChrome(); saveSoon(); };
    $('#sidebarSearch').onclick = openCmd;

    // 顶栏
    $('#themeToggle').onclick = () => { S.theme = S.theme==='light'?'dark':'light'; save(); renderChrome(); };
    $$('#themeSegmented button').forEach(b => b.onclick = () => { S.theme = b.dataset.themeVal; save(); renderChrome(); });
    $('#catFabToggle').onchange = e => { S.catFab = e.target.checked; save(); renderChrome(); };
    $('#quickAddBtn').onclick = () => {
      openModal({
        title:'快速添加', confirmText:null,
        body:`<div style="display:flex;flex-direction:column;gap:10px">
          <button class="btn btn-primary" id="qaDoc" style="justify-content:flex-start">📄 新建文档</button>
          <button class="btn btn-ghost" id="qaLink" style="justify-content:flex-start">🔗 添加链接</button>
          <button class="btn btn-ghost" id="qaTodo" style="justify-content:flex-start">✅ 添加待办</button>
          <button class="btn btn-ghost" id="qaCat" style="justify-content:flex-start">🐾 摸摸小猫咪</button>
        </div>`,
        onOpen:()=>{
          $('#qaDoc').onclick = ()=>{closeModal();newDoc();};
          $('#qaLink').onclick = ()=>{closeModal();addLink();};
          $('#qaTodo').onclick = ()=>{closeModal();goto('todo');$('#todoInput').focus();};
          $('#qaCat').onclick = ()=>{closeModal();goto('cat');catInteract('pet',$('#catBig'));};
        }
      });
    };

    // 总览
    const quickAddUrl = () => {
      let raw = ($('#quickUrlInput').value || '').trim();
      if (!raw) return toast('请先输入网址', true);
      if (!/^https?:\/\//i.test(raw)) raw = 'https://' + raw;
      let u;
      try { u = new URL(raw); } catch { return toast('网址格式不正确', true); }
      if (!/^https?:$/.test(u.protocol) || !u.hostname.includes('.')) return toast('请输入有效的网址', true);
      const name = u.hostname.replace(/^www\./, '').split('.')[0] || u.hostname;
      const color = SWATCHES[(S.links.length + 1) % SWATCHES.length];
      S.links.unshift({ id:uid(), name, url:u.href, cat:'常用网站', desc:u.hostname, icon:name.slice(0,2).toUpperCase(), color });
      $('#quickUrlInput').value = '';
      save(); renderAll(); toast(`已添加快捷方式「${name}」`);
    };
    $('#quickUrlAdd').onclick = quickAddUrl;
    $('#quickUrlInput').onkeydown = e => { if (e.key === 'Enter') quickAddUrl(); };
    $('#heroNewDoc').onclick = newDoc;
    $('#heroCat').onclick = e => { catInteract('pet', e.currentTarget); toast(`${S.cat.name}：${S.cat.speech}`); };
    $('#catMiniCard').onclick = e => { goto('cat'); catInteract('pet', e.currentTarget); };
    $('#dashRecentDocs').onclick = e => { const el = e.target.closest('[data-open-doc]'); if (el) { S.activeDocId = el.dataset.openDoc; goto('docs'); renderDocs(); } };
    $('#dashTodo').onclick = e => { const el = e.target.closest('[data-toggle-todo]'); if (el) toggleTodo(el.dataset.toggleTodo); };
    $('#quickNote').oninput = e => { S.quickNote = e.target.value; $('#noteCount').textContent = `${S.quickNote.length} 字`; $('#noteSaved').textContent='保存中…'; saveSoon(); setTimeout(()=>$('#noteSaved').textContent='已自动保存',420); };

    // 链接
    $('#addLinkBtn').onclick = addLink;
    $('#linkTabs').onclick = e => { const b = e.target.closest('[data-link-cat]'); if (b) { linkCat = b.dataset.linkCat; renderLinks(); } };
    $('#linkSearch').oninput = renderLinks;
    $('#linkGrid').onclick = e => {
      const ed = e.target.closest('[data-edit-link]'); if (ed) return editLink(ed.dataset.editLink);
      const dl = e.target.closest('[data-del-link]');
      if (dl) {
        const l = S.links.find(x=>x.id===dl.dataset.delLink);
        openModal({ title:'删除链接', body:`<p>确定要删除「${esc(l?.name||'')}」吗？</p>`, confirmText:'删除', onConfirm:()=>{ S.links = S.links.filter(x=>x.id!==dl.dataset.delLink); save(); renderAll(); toast('链接已删除'); } });
      }
    };

    // 文档
    $('#newDocBtn').onclick = newDoc;
    $('#newDocMini').onclick = newDoc;
    $('#exportDocBtn').onclick = exportActiveDoc;
    $('#docSearch').oninput = renderDocs;
    $('#docList').onclick = e => {
      const del = e.target.closest('[data-del-doc]');
      if (del) {
        e.stopPropagation();
        openModal({ title:'删除文档', body:'<p>删除后无法恢复，确定继续吗？</p>', confirmText:'删除', onConfirm:()=>{ S.docs = S.docs.filter(x=>x.id!==del.dataset.delDoc); if (S.activeDocId===del.dataset.delDoc) S.activeDocId = S.docs[0]?.id || null; save(); renderAll(); toast('文档已删除'); } });
        return;
      }
      const it = e.target.closest('[data-doc-id]');
      if (it) { S.activeDocId = it.dataset.docId; saveSoon(); renderDocs(); setSaveMeta('已保存'); }
    };
    $('#docTitle').oninput = persistActiveDoc;
    $('#docContent').oninput = persistActiveDoc;
    $$('.mode-btn').forEach(b => b.onclick = () => { S.docMode = b.dataset.mode; saveSoon(); renderDocs(); });
    $('#formatBar').onclick = e => {
      const b = e.target.closest('[data-fmt]'); if (b) insertFormat(b.dataset.fmt);
      if (e.target.closest('#deleteDocBtn')) {
        const d = currentDoc(); if (!d) return;
        openModal({ title:'删除文档', body:`<p>确定删除「${esc(d.title||'无标题文档')}」？</p>`, confirmText:'删除', onConfirm:()=>{ S.docs = S.docs.filter(x=>x.id!==d.id); S.activeDocId = S.docs[0]?.id || null; save(); renderAll(); toast('文档已删除'); } });
      }
    };

    // 待办
    const addTodo = () => {
      const v = $('#todoInput').value.trim(); if (!v) return toast('请输入待办内容', true);
      S.todos.unshift({ id:uid(), text:v, done:false, pri:$('#todoPriority').value, createdAt:Date.now() });
      $('#todoInput').value = ''; save(); renderAll(); toast('已添加待办');
    };
    $('#todoAddBtn').onclick = addTodo;
    $('#todoInput').onkeydown = e => { if (e.key==='Enter') addTodo(); };
    $('#todoTabs').onclick = e => { const b = e.target.closest('[data-todo-tab]'); if (b) { todoTab = b.dataset.todoTab; renderTodo(); } };
    $('#todoClearDone').onclick = () => { const n = S.todos.filter(t=>t.done).length; if (!n) return toast('没有已完成的待办'); S.todos = S.todos.filter(t=>!t.done); save(); renderAll(); toast(`已清除 ${n} 项`); };
    $('#todoList').onclick = e => {
      const chk = e.target.closest('[data-toggle-todo]'); if (chk) return toggleTodo(chk.dataset.toggleTodo);
      const del = e.target.closest('[data-del-todo]'); if (del) { S.todos = S.todos.filter(t=>t.id!==del.dataset.delTodo); save(); renderAll(); return; }
      const ed = e.target.closest('[data-edit-todo]');
      if (ed) {
        const t = S.todos.find(x=>x.id===ed.dataset.editTodo);
        openModal({ title:'编辑待办', body:`<div class="form-field"><label>内容</label><input id="etText" value="${esc(t.text)}" /></div><div class="form-field"><label>优先级</label><select id="etPri"><option value="normal" ${t.pri==='normal'?'selected':''}>普通</option><option value="high" ${t.pri==='high'?'selected':''}>重要</option><option value="low" ${t.pri==='low'?'selected':''}>稍后</option></select></div>`, onConfirm:b=>{ t.text = $('#etText',b).value.trim() || t.text; t.pri = $('#etPri',b).value; save(); renderAll(); } });
      }
    };

    // 番茄钟
    $('#focusModes').onclick = e => { const b = e.target.closest('[data-min]'); if (b) setTimerMode(Number(b.dataset.min)); };
    $('#timerStart').onclick = toggleTimer;
    $('#timerReset').onclick = () => { stopTimer(); timer.left = timer.total; renderFocus(); };

    // AI 对话
    $('#kimiConfigBtn').onclick = kimiConfigModal;
    $('#kimiSettingsBtn').onclick = kimiConfigModal;
    $('#kimiClearBtn').onclick = () => {
      if (!S.kimi.messages.length) return toast('对话已是空的');
      openModal({ title:'清空对话', body:'<p>确定清空全部对话记录吗？各服务商的 API Key 设置会保留。</p>', confirmText:'清空', onConfirm:()=>{ S.kimi.messages = []; save(); renderKimi(); toast('对话已清空'); } });
    };
    $('#kimiProviderSelect').onchange = e => {
      S.kimi.provider = e.target.value;
      S.kimi.apiKey = aiApiKey(); S.kimi.baseUrl = aiBaseUrl(); S.kimi.model = aiModel();
      save(); renderKimi();
      toast(aiApiKey() ? '已切换到 ' + AI_PROVIDERS[aiProv()].name : '已切换到 ' + AI_PROVIDERS[aiProv()].name + '，请点「API 设置」填 Key');
    };
    $('#kimiModelSelect').onchange = e => {
      S.kimi.models = S.kimi.models || {};
      S.kimi.models[aiProv()] = e.target.value;
      S.kimi.model = e.target.value;
      save(); renderKimi(); toast('已切换模型：' + e.target.value);
    };
    $('#kimiSendBtn').onclick = kimiSend;
    $('#kimiInput').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); kimiSend(); } };

    // 猫咪
    $('#catBig').onclick = e => catInteract('pet', e.currentTarget);
    $$('.cat-act').forEach(b => b.onclick = e => catInteract(b.dataset.act, e.currentTarget));
    $('#renameCatBtn').onclick = () => openModal({
      title:'给猫咪改名字', body:`<div class="form-field"><label>名字</label><input id="catName" value="${esc(S.cat.name)}" maxlength="12" /></div>`,
      onConfirm:b=>{ const n = $('#catName',b).value.trim(); if (!n) return false; S.cat.name = n; S.cat.speech = `喵～我叫${n}啦！`; save(); renderAll(); toast(`名字改成「${n}」啦`); }
    });
    $('#catFabBtn').onclick = e => {
      const acts = ['pet','pet','feed','play','nap'];
      const act = acts[Math.floor(Math.random()*acts.length)];
      catInteract(act, e.currentTarget);
      const bubble = $('#catFabBubble');
      bubble.textContent = `${S.cat.name}：${S.cat.speech}`;
      bubble.hidden = false;
      clearTimeout($('#catFabBtn')._t);
      $('#catFabBtn')._t = setTimeout(()=>bubble.hidden=true, 2800);
    };

    // 设置与备份
    $('#exportDataBtn').onclick = () => {
      const blob = new Blob([JSON.stringify({ version:1, exportedAt:new Date().toISOString(), data:S },null,2)], { type:'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = `neco*_备份_${todayKey()}.json`; a.click(); URL.revokeObjectURL(a.href);
      toast('已导出备份文件');
    };
    $('#importDataBtn').onclick = () => $('#importFile').click();
    $('#importFile').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const obj = JSON.parse(reader.result);
          const d = obj.data || obj;
          if (!d || !Array.isArray(d.links) || !Array.isArray(d.docs)) throw new Error('格式不正确');
          const base = defaultState();
          S = { ...base, ...d, cat:{...base.cat,...(d.cat||{})}, focus:{...base.focus,...(d.focus||{})} };
          save(); renderAll(); toast('数据导入成功');
        } catch (err) { toast('导入失败：文件格式不正确', true); }
      };
      reader.readAsText(f); e.target.value = '';
    };
    $('#resetDataBtn').onclick = () => openModal({
      title:'恢复默认数据', body:'<p style="color:var(--danger)">⚠️ 这将清空当前所有链接、文档、待办与猫咪成长记录，且不可撤销。建议先导出备份。</p>', confirmText:'确认恢复',
      onConfirm:()=>{ S = defaultState(); save(); renderAll(); toast('已恢复默认示例数据'); }
    });

    // 弹窗 / 搜索关闭
    $('#modalClose').onclick = closeModal;
    $('#modalBackdrop').onclick = e => { if (e.target === $('#modalBackdrop')) closeModal(); };
    $('#searchBackdrop').onclick = e => { if (e.target === $('#searchBackdrop')) closeCmd(); };
    $('#cmdInput').oninput = () => { cmdSel = 0; renderCmd(); };
    $('#cmdResults').onclick = e => { const it = e.target.closest('[data-cmd]'); if (it) runCmd(Number(it.dataset.cmd)); };
    $('#cmdInput').onkeydown = e => {
      if (e.key==='ArrowDown') { e.preventDefault(); cmdSel = Math.min(cmdItems.length-1, cmdSel+1); renderCmd(); }
      else if (e.key==='ArrowUp') { e.preventDefault(); cmdSel = Math.max(0, cmdSel-1); renderCmd(); }
      else if (e.key==='Enter') { e.preventDefault(); runCmd(cmdSel); }
    };

    // 快捷键
    document.addEventListener('keydown', e => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmd(); }
      else if (mod && e.key.toLowerCase() === 'n') { e.preventDefault(); newDoc(); }
      else if (mod && e.key.toLowerCase() === 's') { e.preventDefault(); if (S.view==='docs' && currentDoc()) { save(); setSaveMeta('已保存 '+new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})); toast('文档已保存 ✓'); } else { save(); toast('已保存 ✓'); } }
      else if (mod && e.key.toLowerCase() === 'b') { e.preventDefault(); S.sidebarCollapsed = !S.sidebarCollapsed; renderChrome(); saveSoon(); }
      else if (e.key === 'Escape') { closeModal(); closeCmd(); }
    });
  }

  /* ---------------- 启动 ---------------- */
  function init() {
    // 注入导航图标
    const NAV_ICONS = { dashboard:I.dashboard, links:I.links, docs:I.docs, todo:I.todo, focus:I.focus, kimi:I.kimi, cat:I.cat, settings:I.settings };
    $$('.nav-item').forEach(b => { b.querySelector('.nav-ico').innerHTML = NAV_ICONS[b.dataset.view] || ''; });
    $('#sidebarClose').textContent = '✕';
    bindEvents();
    renderAll();
    if (!S.activeDocId && S.docs.length) S.activeDocId = S.docs[0].id;
    renderDocs();
    setSaveMeta('已保存');
  }
  init();
})();

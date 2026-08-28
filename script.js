/* =========================================================================
   ⚙️  SITE CONFIG — edit everything below to update the live site.
   Nothing outside this object needs to change for routine content edits.
   ========================================================================= */
const SITE_CONFIG = {
  serverIp: "play.pixelcraftsmp.com",
  discordInvite: "https://discord.gg/your-invite-code",
  supportEmail: "amirfaysalakib@gmail.com",
  socials: {
    twitter: "https://twitter.com/your-handle",
    youtube: "https://youtube.com/@your-channel",
    tiktok: "https://tiktok.com/@your-handle"
  },

  stats: {
    playersOnline: 87,
    totalPlayers: 24500,
    discordMembers: 4300,
    uptimePercent: 99.8,
    version: "1.21.x"
  },

  liveFeed: {
    topHeartHolder: "ShadowReaper (18❤)",
    heartsStolenToday: 142,
    activeRaids: 6,
    maxHeartsDisplay: 10,
    currentHeartsDisplay: 7
  },

  features: [
    { icon: "heart-pulse", title: "LifeSteal SMP", desc: "Kill to gain hearts, lose them in defeat. Every fight has permanent stakes." },
    { icon: "swords", title: "PvP", desc: "Open-world combat with balanced gear progression and skill-based fights." },
    { icon: "trees", title: "Survival", desc: "Classic vanilla-plus survival across a huge, hand-tuned world." },
    { icon: "store", title: "Player Economy", desc: "Player-run shops, an in-game currency, and a fully driven marketplace." },
    { icon: "gift", title: "Crates & Rewards", desc: "Daily crates, vote rewards, and seasonal loot to keep every login worth it." },
    { icon: "shield-check", title: "Anti-Cheat", desc: "Enterprise-grade anti-cheat keeping fights fair and bases safe." },
    { icon: "users", title: "Active Community", desc: "Thousands of players online across Discord and in-game every week." },
    { icon: "flame", title: "Custom Events", desc: "Tournaments, raid nights, and limited-time modes with real prizes." }
  ],

  leaderboard: {
    kills:   [ ["ShadowReaper","842"], ["VortexKing","799"], ["PixelNinja","711"], ["IronWolf","688"], ["NightHawk","654"] ],
    hearts:  [ ["CraftMaster","18❤"], ["ShadowReaper","16❤"], ["FrostByte","15❤"], ["StormBreaker","14❤"], ["VortexKing","13❤"] ],
    balance: [ ["StormBreaker","$482,300"], ["FrostByte","$401,750"], ["IronWolf","$356,900"], ["PixelNinja","$298,400"], ["NightHawk","$251,100"] ]
  },

  ranks: [
    {
      name: "VIP", color: "cyan", featured: false, price: "$4.99", period: "/one-time",
      benefits: ["Colored name tag in chat", "Access to /kit vip", "2 extra homes (/sethome)", "Priority queue on join"]
    },
    {
      name: "MVP", color: "cyan", featured: true, price: "$9.99", period: "/one-time",
      benefits: ["Everything in VIP", "/fly inside your claims", "5 extra homes (/sethome)", "Custom particle trail", "MVP tag in chat & Discord"]
    },
    {
      name: "Elite", color: "heart", featured: false, price: "$19.99", period: "/one-time",
      benefits: ["Everything in MVP", "Access to /kit elite", "10 extra homes (/sethome)", "Exclusive elite cosmetics", "Early access to events"]
    },
    {
      name: "Legend", color: "heart", featured: false, price: "$39.99", period: "/one-time",
      benefits: ["Everything in Elite", "Unlimited homes", "Legendary crate key / week", "Custom in-game title", "Legend-only Discord channel"]
    }
  ],

  news: [
    { icon: "megaphone", cat: "Announcement", date: "Aug 24, 2026", title: "Season 4: Heart Wars Begins", desc: "A fresh world, new heart mechanics, and a bigger economy — Season 4 is live now." },
    { icon: "sparkles", cat: "Update", date: "Aug 12, 2026", title: "New Custom Enchants Added", desc: "Six new enchantments join the loot pool, including Vein Miner and Lifesteal Edge." },
    { icon: "trophy", cat: "Event", date: "Aug 5, 2026", title: "Weekend PvP Tournament — $50 Prize Pool", desc: "Solo bracket, best of three. Sign-ups open in #tournaments on Discord." }
  ],

  rules: [
    { title: "No Hacking / Cheating", desc: "X-ray, killaura, autoclickers and similar tools are permanent bans." },
    { title: "No Exploiting Bugs", desc: "Found a duplication or game-breaking bug? Report it, don't abuse it." },
    { title: "Respect Other Players", desc: "Harassment, hate speech and targeted bullying are not tolerated." },
    { title: "No Toxic Behavior", desc: "Keep chat and voice channels welcoming for players of all ages." },
    { title: "No Spam", desc: "Don't flood chat, advertise other servers, or ping staff unnecessarily." },
    { title: "Follow Staff Instructions", desc: "Staff decisions are final in-game. Appeals go through Discord tickets." }
  ]
};

/* ============================ RENDER ============================ */
function el(html){ const t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstElementChild; }

// Hero IP + status
document.getElementById('serverIpText').textContent = SITE_CONFIG.serverIp;
document.getElementById('footerIp').textContent = SITE_CONFIG.serverIp;
document.getElementById('playersOnlineLive').textContent = SITE_CONFIG.stats.playersOnline;
document.getElementById('versionLive').textContent = SITE_CONFIG.stats.version;
[document.getElementById('discordHeroBtn'), document.getElementById('discordCommunityBtn'), document.getElementById('discordFooterBtn')]
  .forEach(b => { if(b) b.href = SITE_CONFIG.discordInvite; });
document.getElementById('footerEmail').textContent = "Email: " + SITE_CONFIG.supportEmail;

// Copy IP
const copyBtn = document.getElementById('copyIpBtn');
copyBtn.addEventListener('click', async () => {
  try{ await navigator.clipboard.writeText(SITE_CONFIG.serverIp); }
  catch(e){
    const ta=document.createElement('textarea'); ta.value=SITE_CONFIG.serverIp; document.body.appendChild(ta);
    ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
  }
  copyBtn.classList.add('copied');
  setTimeout(()=>copyBtn.classList.remove('copied'), 1600);
});

// Features
const featureGrid = document.getElementById('featureGrid');
SITE_CONFIG.features.forEach(f=>{
  featureGrid.appendChild(el(`
    <div class="feature-card">
      <div class="feature-icon"><i data-lucide="${f.icon}"></i></div>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
    </div>
  `));
});

// Stats (animated counters)
const statDefs = [
  { label: "Players Online", value: SITE_CONFIG.stats.playersOnline, suffix: "" },
  { label: "Total Players", value: SITE_CONFIG.stats.totalPlayers, suffix: "+" },
  { label: "Discord Members", value: SITE_CONFIG.stats.discordMembers, suffix: "+" },
  { label: "Server Uptime", value: SITE_CONFIG.stats.uptimePercent, suffix: "%" },
  { label: "Version", value: null, display: SITE_CONFIG.stats.version }
];
const statsGrid = document.getElementById('statsGrid');
statDefs.forEach((s,i)=>{
  statsGrid.appendChild(el(`
    <div class="stat-item">
      <div class="stat-num" data-target="${s.value ?? ''}" data-suffix="${s.suffix ?? ''}" id="stat-${i}">${s.display ?? '0'}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `));
});

function animateCount(elm, target, suffix, decimals){
  const duration = 1400;
  const start = performance.now();
  function tick(now){
    const p = Math.min((now-start)/duration, 1);
    const eased = 1 - Math.pow(1-p, 3);
    const val = target * eased;
    elm.textContent = (decimals ? val.toFixed(1) : Math.floor(val).toLocaleString()) + suffix;
    if(p<1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// Heart meter
const heartRow = document.getElementById('heartRow');
const totalHearts = SITE_CONFIG.liveFeed.maxHeartsDisplay;
const filled = SITE_CONFIG.liveFeed.currentHeartsDisplay;
for(let i=0;i<totalHearts;i++){
  heartRow.appendChild(el(`<svg class="${i<filled?'':'empty'}" viewBox="0 0 24 24" fill="var(--heart)"><path d="M12 21s-7.5-4.7-10-9.3C.3 8 2 4.5 5.6 4A5.4 5.4 0 0 1 12 7a5.4 5.4 0 0 1 6.4-3C22 4.5 23.7 8 22 11.7 19.5 16.3 12 21 12 21z"/></svg>`));
}
document.getElementById('topHeartHolder').textContent = SITE_CONFIG.liveFeed.topHeartHolder;
document.getElementById('heartsStolenToday').textContent = SITE_CONFIG.liveFeed.heartsStolenToday;
document.getElementById('activeRaids').textContent = SITE_CONFIG.liveFeed.activeRaids;

// Leaderboard
const lbList = document.getElementById('lbList');
function renderLeaderboard(tab){
  lbList.innerHTML = '';
  SITE_CONFIG.leaderboard[tab].forEach((entry, i)=>{
    const [name, value] = entry;
    lbList.appendChild(el(`
      <div class="lb-row">
        <div class="lb-rank">#${i+1}</div>
        <div class="lb-player">
          <img src="https://minotar.net/avatar/${encodeURIComponent(name)}/64.png" alt="${name}'s avatar" loading="lazy">
          <span>${name}</span>
        </div>
        <div class="lb-value">${value}</div>
      </div>
    `));
  });
}
renderLeaderboard('kills');
document.getElementById('lbTabs').addEventListener('click', (e)=>{
  const btn = e.target.closest('.lb-tab');
  if(!btn) return;
  document.querySelectorAll('.lb-tab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderLeaderboard(btn.dataset.tab);
});

// Ranks
const rankIcons = { VIP:"star", MVP:"gem", Elite:"crown", Legend:"flame" };
const rankGrid = document.getElementById('rankGrid');
SITE_CONFIG.ranks.forEach(r=>{
  rankGrid.appendChild(el(`
    <div class="rank-card ${r.featured?'featured':''}">
      <div class="rank-icon"><i data-lucide="${rankIcons[r.name]||'star'}" style="width:100%;height:100%;color:var(--${r.color==='heart'?'heart':'cyan'});"></i></div>
      <h3>${r.name}</h3>
      <div class="rank-price">${r.price}<small> ${r.period}</small></div>
      <ul class="rank-benefits">
        ${r.benefits.map(b=>`<li><i data-lucide="check"></i>${b}</li>`).join('')}
      </ul>
      <a href="#contact" class="btn ${r.featured?'btn-primary':'btn-ghost'} btn-block">Purchase</a>
    </div>
  `));
});

// News
const newsGrid = document.getElementById('newsGrid');
SITE_CONFIG.news.forEach(n=>{
  newsGrid.appendChild(el(`
    <div class="news-card">
      <div class="news-card-top"><span class="news-cat">${n.cat}</span><i data-lucide="${n.icon}"></i></div>
      <div class="news-card-body">
        <div class="news-date">${n.date}</div>
        <h3>${n.title}</h3>
        <p>${n.desc}</p>
      </div>
    </div>
  `));
});

// Rules
const rulesList = document.getElementById('rulesList');
SITE_CONFIG.rules.forEach((r,i)=>{
  rulesList.appendChild(el(`
    <div class="rule-row">
      <div class="rule-num">0${i+1}</div>
      <div><h4>${r.title}</h4><p>${r.desc}</p></div>
    </div>
  `));
});

// Contact
const contactGrid = document.getElementById('contactGrid');
const contactItems = [
  { icon:"message-circle", title:"Discord", value:"Join our server", href: SITE_CONFIG.discordInvite },
  { icon:"mail", title:"Email", value: SITE_CONFIG.supportEmail, href:"mailto:"+SITE_CONFIG.supportEmail },
  { icon:"life-buoy", title:"Staff Support", value:"Open a ticket in Discord", href: SITE_CONFIG.discordInvite },
  { icon:"share-2", title:"Social Media", value:"@pixelcraftsmp", href: SITE_CONFIG.socials.twitter }
];
contactItems.forEach(c=>{
  contactGrid.appendChild(el(`
    <a class="contact-card" href="${c.href}" target="_blank" rel="noopener">
      <i data-lucide="${c.icon}"></i>
      <h4>${c.title}</h4>
      <p>${c.value}</p>
    </a>
  `));
});

lucide.createIcons();

/* ============================ INTERACTIONS ============================ */

// Navbar scroll state
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', ()=>{
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive:true });

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', ()=> navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> navLinks.classList.remove('open')));

// Scroll reveal (features + generic .reveal)
const revealTargets = document.querySelectorAll('.reveal, .feature-card');
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealTargets.forEach(t=>revealObserver.observe(t));

// Animated stat counters on view
const statsSection = document.getElementById('stats');
let statsAnimated = false;
const statsObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting && !statsAnimated){
      statsAnimated = true;
      statDefs.forEach((s,i)=>{
        const elm = document.getElementById('stat-'+i);
        if(s.value !== null) animateCount(elm, s.value, s.suffix, s.label==="Server Uptime");
      });
    }
  });
}, { threshold: 0.4 });
statsObserver.observe(statsSection);

// Hero particle canvas (lightweight pixel-dust field)
(function(){
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let w,h;

  function resize(){
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }

  function makeParticles(){
    const count = Math.min(70, Math.floor(w/18));
    particles = Array.from({length:count}, ()=>({
      x: Math.random()*w,
      y: Math.random()*h,
      s: Math.random()*2.4+1,
      speed: Math.random()*0.35+0.08,
      drift: (Math.random()-0.5)*0.25,
      hue: Math.random() > 0.82 ? 'heart' : 'cyan',
      alpha: Math.random()*0.5+0.15
    }));
  }

  function draw(){
    ctx.clearRect(0,0,w,h);
    particles.forEach(p=>{
      ctx.fillStyle = p.hue === 'heart' ? `rgba(255,56,100,${p.alpha})` : `rgba(47,227,255,${p.alpha})`;
      ctx.fillRect(p.x, p.y, p.s, p.s);
      p.y -= p.speed;
      p.x += p.drift;
      if(p.y < -4){ p.y = h+4; p.x = Math.random()*w; }
      if(p.x < -4) p.x = w+4;
      if(p.x > w+4) p.x = -4;
    });
    requestAnimationFrame(draw);
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  resize();
  makeParticles();
  if(!prefersReduced) draw(); else draw(); // static single frame ok either way, animation is subtle
  window.addEventListener('resize', ()=>{ resize(); makeParticles(); });
})();

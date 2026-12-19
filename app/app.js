/* ============================================================================
   VERA — iOS 26 Tactile Liquid Glass App Controller
   ============================================================================ */

const ASSETS = window.VERA_INLINE_ASSETS || {
  client: './assets/vera_look_client.webp',
  project: './assets/vera_look_project.webp',
  normal: './assets/vera_look_normal.webp',
  personal: './assets/vera_look_personal.webp',
  breakfast: './assets/vera_morning_fuel.webp',
  makeup: './assets/vera_makeup_minimal.webp'
};

const BREAKFASTS = [
  { id: 'eggs_oats', name: 'Soft Eggs & Warm Blueberry Oats', kcal: 430, protein: '26g', time: '6:50 AM' },
  { id: 'yogurt_chia', name: 'Greek Yogurt, Chia & Banana Bowl', kcal: 390, protein: '24g', time: '6:55 AM' },
  { id: 'avo_egg', name: 'Sourdough Egg & Avocado Toast', kcal: 415, protein: '20g', time: '6:55 AM' },
  { id: 'protein_shake', name: 'Plant Protein Shake & Almonds', kcal: 455, protein: '32g', time: '6:45 AM' }
];

const CONTEXTS = {
  client: {
    pillLabel: 'Client Presentation',
    shortLabel: 'Client Pitch',
    subtitle: 'External stakeholders · high visibility',
    photo: () => ASSETS.client,
    looks: {
      sharp: {
        title: 'Midnight Navy Blazer & Ivory Tee',
        why: 'Quiet authority without feeling stiff. Breathable heavyweight cotton keeps you comfortable after your 6 AM lift.',
        makeupTag: '5 min · Skin tint & rose-brown lip',
        pieces: [
          { slot: 'Outer Layer', item: 'Structured Midnight Navy Blazer', color: '#1D2538', tip: 'Push sleeves slightly if the conference room runs warm.' },
          { slot: 'Base & Trousers', item: 'Ivory Crew Tee + Charcoal Trousers', color: '#3E4147', tip: 'High contrast looks sharp on camera and across the table.' },
          { slot: 'Footwear', item: 'Matte Black Leather Loafers', color: '#141416', tip: 'Flat, silent stride—zero heel fatigue while presenting.' }
        ]
      },
      soft: {
        title: 'Sand Tailored Blazer & Deep Navy Column',
        why: 'Warm executive palette that builds instant rapport while keeping crisp structure.',
        makeupTag: '5 min · Dewy tint & soft berry balm',
        pieces: [
          { slot: 'Outer Layer', item: 'Relaxed Sand Wool Blazer', color: '#CBBBA6', tip: 'Softens formal glass boardrooms.' },
          { slot: 'Base & Trousers', item: 'Matte Navy Shell + Straight Trousers', color: '#1F2C45', tip: 'Monochrome base elongates posture effortlessly.' },
          { slot: 'Footwear', item: 'Low Block-Heel Mules', color: '#8A6B52', tip: 'Stable 1-inch lift with all-day comfort.' }
        ]
      },
      fusion: {
        title: 'Tailored Mandarin-Collar Kurta & Straight Trousers',
        why: 'Crisp corporate fusion—breathable handloom cotton with tailored trousers keeps you cool, authoritative, and effortless.',
        makeupTag: '5 min · Kajal-free clean brows & rose lip',
        pieces: [
          { slot: 'Kurta', item: 'Structured Midnight Cotton-Linen Kurta', color: '#1F293D', tip: 'Mandarin collar frames your face sharply on video calls.' },
          { slot: 'Bottom', item: 'Ankle-Length Ivory Cigarette Trousers', color: '#F2EEE6', tip: 'Clean tailored silhouette with zero drape fuss.' },
          { slot: 'Footwear', item: 'Minimalist Tan Leather Loafers', color: '#9E7454', tip: 'Walk-all-day comfort across meetings.' }
        ]
      }
    }
  },
  project: {
    pillLabel: 'Big Project Pitch',
    shortLabel: 'Big Project',
    subtitle: 'Leadership review · milestone deck',
    photo: () => ASSETS.project,
    looks: {
      sharp: {
        title: 'Monochrome Charcoal Suit & Mock-Neck',
        why: 'Maximum leadership presence with zero decision fatigue. Clean lines keep every eye on your presentation.',
        makeupTag: '8 min · Matte lid wash & blotted lip',
        pieces: [
          { slot: 'Suit Jacket', item: 'Sharp-Shoulder Charcoal Jacket', color: '#3A3C40', tip: 'Wear unbuttoned for relaxed command.' },
          { slot: 'Base & Trousers', item: 'Crisp White Mock-Neck + Pleated Trousers', color: '#F3F2EE', tip: 'Frames your neckline cleanly under bright presentation lights.' },
          { slot: 'Carry & Shoes', item: 'Structured Leather Tote + Loafers', color: '#151517', tip: 'Fits a 14-inch laptop without losing its shape.' }
        ]
      },
      soft: {
        title: 'Deep Forest Suiting & Ivory Blouse',
        why: 'Calm, confident distinction in a room of standard grey suits.',
        makeupTag: '8 min · Soft satin rose lip',
        pieces: [
          { slot: 'Suit Set', item: 'Tailored Forest Green Blazer & Pants', color: '#21453B', tip: 'Muted jewel neutral reads composed and memorable.' },
          { slot: 'Base', item: 'Collarless Soft Ivory Blouse', color: '#F5F0E6', tip: 'Wrinkle-resistant matte weave.' },
          { slot: 'Footwear', item: 'Black Suede Low Courts', color: '#1F1F22', tip: 'Steady footing for standing Q&A.' }
        ]
      },
      fusion: {
        title: 'Deep Bordeaux Structured Jacket & Raw-Silk Kurta Set',
        why: 'Boardroom-level gravitas with modern South Asian tailoring—zero dupatta juggling while presenting.',
        makeupTag: '8 min · Matte neutral lid & blotted ruby lip',
        pieces: [
          { slot: 'Layer', item: 'Cropped Tailored Bordeaux Nehru Jacket', color: '#6E1E36', tip: 'Sharp shoulder line commands the room.' },
          { slot: 'Base Set', item: 'Monochrome Charcoal Kurta + Straight Pants', color: '#36383E', tip: 'Streamlined column keeps focus on your pitch.' },
          { slot: 'Footwear', item: 'Polished Black Leather Mules', color: '#18181A', tip: 'Confident, silent stride.' }
        ]
      }
    }
  },
  normal: {
    pillLabel: 'Normal Presentation',
    shortLabel: 'Team Sync',
    subtitle: 'Internal team check-in · everyday office',
    photo: () => ASSETS.normal,
    looks: {
      sharp: {
        title: 'Striped Poplin Shirt & Charcoal Chinos',
        why: 'Grounded, breathable, and unmistakably you. Rolled cuffs keep it relaxed yet crisp for team reviews.',
        makeupTag: '2 min · Tinted SPF & clear brows',
        pieces: [
          { slot: 'Top', item: 'Slate-Blue Striped Cotton Poplin Shirt', color: '#8A98A8', tip: 'Leave top button open and roll cuffs twice.' },
          { slot: 'Bottom', item: 'Dark Charcoal Tailored Chinos', color: '#45484C', tip: 'Ankle-grazing straight cut pairs with any flat shoe.' },
          { slot: 'Footwear', item: 'Black Leather Penny Loafers', color: '#19191B', tip: 'Zero break-in discomfort for busy office days.' }
        ]
      },
      soft: {
        title: 'Sage Crepe Blouse & Ankle Trousers',
        why: 'Approachable, neat, and comfortable from morning standup through afternoon calls.',
        makeupTag: '2 min · Sheer tinted balm',
        pieces: [
          { slot: 'Top', item: 'Breathable Sage Crew Blouse', color: '#9BA898', tip: 'Quick front-tuck for balanced proportions.' },
          { slot: 'Bottom', item: 'Classic Navy Tapered Trousers', color: '#232F46', tip: 'Hidden stretch waistband.' },
          { slot: 'Footwear', item: 'Warm Taupe Leather Flats', color: '#A38F7D', tip: 'Effortless neutral match.' }
        ]
      },
      fusion: {
        title: 'Striped Khadi Short Kurti & Dark Straight Jeans',
        why: 'Airy, structured everyday fusion—handles humid commutes and chilly AC offices equally well.',
        makeupTag: '2 min · Tinted SPF & sheer berry balm',
        pieces: [
          { slot: 'Top', item: 'Muted Rose-Grey Handloom Short Kurti', color: '#A88E96', tip: 'Roll sleeves to mid-forearm for a crisp line.' },
          { slot: 'Bottom', item: 'Clean Dark Charcoal Straight Trousers', color: '#3C3F44', tip: 'Matches sneakers or loafers.' },
          { slot: 'Footwear', item: 'Flat Black Leather Loafers', color: '#1C1C1E', tip: 'Zero-effort everyday staple.' }
        ]
      }
    }
  },
  personal: {
    pillLabel: 'Personal Plan · Discreet',
    shortLabel: 'Personal',
    subtitle: 'Zero names or locations stored',
    photo: () => ASSETS.personal,
    looks: {
      sharp: {
        title: 'Linen Overshirt, Rib Tank & Denim',
        why: 'Off-duty ease without trying too hard. Discretion mode keeps who and where completely offline.',
        makeupTag: '2 min · Fresh glow & tinted balm',
        pieces: [
          { slot: 'Layer', item: 'Warm Terracotta-Brown Linen Overshirt', color: '#9C7354', tip: 'Wear open over the tank; folds easily into a tote.' },
          { slot: 'Base & Denim', item: 'White Rib Tank + Straight Vintage Jeans', color: '#4B6A8B', tip: 'Clean, relaxed proportion.' },
          { slot: 'Footwear', item: 'Off-White Leather Low-Tops', color: '#EAE6DD', tip: 'Ready for walking coffee runs or weekend trips.' }
        ]
      },
      soft: {
        title: 'Olive Cotton-Linen Set & Leather Sandals',
        why: 'One-step breezy polish for a relaxed evening or spontaneous catch-up.',
        makeupTag: '5 min · Rose multi-stick glow',
        pieces: [
          { slot: 'Main', item: 'Belted Olive Linen Tunic & Pants', color: '#6E7458', tip: 'Deep pockets and breathable drape.' },
          { slot: 'Bag', item: 'Cognac Crossbody Pouch', color: '#995E38', tip: 'Hands-free ease.' },
          { slot: 'Footwear', item: 'Flat Tan Leather Sandals', color: '#B07B52', tip: 'Light and effortless.' }
        ]
      },
      fusion: {
        title: 'Blush-Ivory Linen Co-Ord Tunic & Wide Culottes',
        why: 'Relaxed, breathable fusion for dinner or a trip—zero personal details logged.',
        makeupTag: '2 min · Sheer rose balm & brushed brows',
        pieces: [
          { slot: 'Set', item: 'Soft Blush-Ivory Linen Tunic & Culottes', color: '#E8D5DB', tip: 'Effortless drape with deep pockets.' },
          { slot: 'Accessory', item: 'Minimal Steel Watch & Small Studs', color: '#C5C8CE', tip: 'Clean, understated finish.' },
          { slot: 'Footwear', item: 'Off-White Minimal Sneakers or Sandals', color: '#ECE8E0', tip: 'Comfortable all evening.' }
        ]
      }
    }
  }
};

const MAKEUP_STEPS = {
  '2min': {
    summary: 'Three fingertip steps. Zero brushes.',
    steps: [
      { color: '#E3C3AA', title: 'Tinted SPF Moisturizer', time: '45 sec', tip: 'Smooth on with clean fingers like lotion to calm post-gym redness.' },
      { color: '#D8D6D2', title: 'Clear Brow Gel', time: '30 sec', tip: 'Brush upward once. Frames your eyes so you look wide awake.' },
      { color: '#B5736C', title: 'Muted Rose Lip Balm', time: '15 sec', tip: 'Sheer hydration—no mirror required.' }
    ]
  },
  '5min': {
    summary: 'Natural skin, open eyes, one matching lip-and-cheek shade.',
    steps: [
      { color: '#E0BDA2', title: 'Skin Tint + Tiny Under-Eye Dab', time: '90 sec', tip: 'Tap gently with your ring finger only where shadows sit.' },
      { color: '#332C2A', title: 'Brushed Brows + 1 Coat Mascara', time: '2 min', tip: 'Wiggle wand once at lash roots so eyes read sharp across a table.' },
      { color: '#AD6962', title: 'Rose-Brown Lip & Cheek Multi-Stick', time: '90 sec', tip: 'Swipe lips, tap two dots on cheekbones. Impossible to mismatch.' }
    ]
  },
  '8min': {
    summary: 'Camera-steady and coffee-proof for big presentations.',
    steps: [
      { color: '#DEC1A8', title: 'Skin Tint + Light T-Zone Powder', time: '3 min', tip: 'Dust lightly on forehead and nose to stop boardroom shine.' },
      { color: '#8A7366', title: 'One Matte Taupe Lid Wash + Mascara', time: '3 min', tip: 'Blend one neutral shade across lids with your fingertip—zero complex palettes.' },
      { color: '#9C544E', title: 'Blotted Satin Neutral-Rose Lip', time: '2 min', tip: 'Press lips once onto a tissue so color stays off coffee cups.' }
    ]
  }
};

const DEFAULT_MEMORIES = [
  { id: 'm1', title: '6:00 AM Gym Routine', detail: 'Strength & Core weekdays' },
  { id: 'm2', title: 'Tomboy-Sharp Style Lean', detail: 'Structured blazers, trousers & flat loafers' },
  { id: 'm3', title: 'Beginner Makeup Comfort', detail: 'Fingers-only, 2 to 5 minute routines' },
  { id: 'm4', title: 'Morning Fuel Target', detail: 'Homemade ~400–450 kcal, high protein' },
  { id: 'm5', title: 'Discreet Personal Plans', detail: 'Never ask who you are meeting or where' }
];

const TIER0_PATTERNS = [
  /\b(confidential|nda|secret|layoff|merger|acquisition|insider|unannounced|salary)\b/i,
  /\b(boyfriend|girlfriend|breakup|heartbreak|affair|intimate|dating|crush|trauma|depressed|crying|marriage crisis|relationship)\b/i,
  /\b(my boss [A-Z][a-z]+|manager [A-Z][a-z]+|with [A-Z][a-z]+ tonight|at [A-Z][a-z]+ Corp)\b/
];

const TAB_ORDER = ['today', 'look', 'bestie', 'vault'];
const TAB_TITLES = {
  today: 'Good morning',
  look: 'Style & Look',
  bestie: 'Bestie',
  vault: 'Privacy Vault'
};

const state = {
  tab: 'today',
  appearance: 'light',
  glassMode: 'clear',
  contextKey: 'client',
  discreetVibe: 'Relaxed Coffee',
  styleLean: 'sharp',
  makeupLevel: '5min',
  gymDone: true,
  gymType: 'Strength · 45m',
  breakfastId: 'eggs_oats',
  blockedCount: 0,
  scannedItems: [],
  lastScan: null,
  memories: JSON.parse(JSON.stringify(DEFAULT_MEMORIES)),
  messages: [
    {
      role: 'vera',
      expiresAt: Date.now() + 24 * 60 * 60 * 1000,
      text: "Morning! Your 6:00 AM lift and eggs + oats are logged. Since you've got a client presentation today, I paired your midnight navy blazer with loafers and a 5-minute brush-free look. Want to tweak anything?"
    }
  ]
};

function getPersistableSnapshot() {
  return {
    appearance: state.appearance,
    glassMode: state.glassMode,
    contextKey: state.contextKey,
    discreetVibe: state.discreetVibe,
    styleLean: state.styleLean,
    makeupLevel: state.makeupLevel,
    gymDone: state.gymDone,
    gymType: state.gymType,
    breakfastId: state.breakfastId,
    blockedCount: state.blockedCount,
    scannedItems: state.scannedItems,
    memories: state.memories,
    messages: state.messages
  };
}

let saveQueue = Promise.resolve();
function persistVault() {
  if (!window.VeraVault) return;
  const snap = getPersistableSnapshot();
  saveQueue = saveQueue.then(() =>
    window.VeraVault.save(snap).then(() => updateStorageBadges())
  );
}

function updateStorageBadges() {
  if (!window.VeraVault) return;
  const st = window.VeraVault.getStatus();
  const metaEl = document.getElementById('vault-storage-meta');
  const sizeEl = document.getElementById('vault-storage-size');
  if (metaEl) metaEl.textContent = `${st.engine} · ${state.scannedItems.length} scanned`;
  if (sizeEl) sizeEl.textContent = st.bytes > 0 ? st.kbLabel : 'Ready';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getBreakfast() {
  return BREAKFASTS.find((b) => b.id === state.breakfastId) || BREAKFASTS[0];
}

function getContext() {
  return CONTEXTS[state.contextKey] || CONTEXTS.client;
}

function getLook() {
  const ctx = getContext();
  return ctx.looks[state.styleLean] || ctx.looks.sharp;
}

/* ============================================================================
   Theme & iOS 26.1 Liquid Glass Material Controls (Studio Bar)
   ============================================================================ */
function setAppearance(mode, skipSave) {
  state.appearance = mode;
  document.documentElement.setAttribute('data-theme', mode);
  document.getElementById('studio-light').classList.toggle('active', mode === 'light');
  document.getElementById('studio-dark').classList.toggle('active', mode === 'dark');
  if (!skipSave) persistVault();
}

function setGlassMode(mode, skipSave) {
  state.glassMode = mode;
  document.documentElement.setAttribute('data-glass', mode);
  document.getElementById('studio-clear').classList.toggle('active', mode === 'clear');
  document.getElementById('studio-tinted').classList.toggle('active', mode === 'tinted');
  if (!skipSave) persistVault();
}

/* ============================================================================
   Navigation + Tactile Morphing Liquid Glass Lens
   ============================================================================ */
let lensTimer = null;

function switchTab(nextTab) {
  const idx = TAB_ORDER.indexOf(nextTab);
  if (idx === -1) return;
  const changed = state.tab !== nextTab;
  state.tab = nextTab;

  // Slide & subtly stretch the liquid lens inside the floating glass capsule
  const lens = document.getElementById('liquid-lens');
  if (lens) {
    if (changed) {
      lens.style.transform = `translateX(${idx * 100}%) scaleX(1.09) scaleY(0.94)`;
      clearTimeout(lensTimer);
      lensTimer = setTimeout(() => {
        lens.style.transform = `translateX(${idx * 100}%) scaleX(1) scaleY(1)`;
      }, 170);
    } else {
      lens.style.transform = `translateX(${idx * 100}%)`;
    }
  }

  TAB_ORDER.forEach((t) => {
    const view = document.getElementById('screen-' + t);
    const btn = document.getElementById('tab-btn-' + t);
    const active = t === nextTab;
    view.classList.toggle('active', active);
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  document.getElementById('inline-nav-title').textContent = TAB_TITLES[nextTab];

  // Reset scroll smoothly to top for new tab
  const scroller = document.getElementById('ios-scroll');
  scroller.scrollTop = 0;
  document.getElementById('ios-top-chrome').classList.remove('scrolled');

  renderAll();
}

/* ============================================================================
   State Actions (All persisted immediately to Encrypted On-Device Vault)
   ============================================================================ */
function toggleGym() {
  state.gymDone = !state.gymDone;
  persistVault();
  renderAll();
}

function setStyleLean(lean) {
  state.styleLean = lean;
  persistVault();
  renderAll();
}

function setMakeupLevel(lvl) {
  state.makeupLevel = lvl;
  persistVault();
  renderAll();
}

function pickContext(key) {
  state.contextKey = key;
  state.makeupLevel = key === 'project' ? '8min' : key === 'client' ? '5min' : '2min';
  closeSheet();
  persistVault();
  renderAll();
}

function pickBreakfast(id) {
  state.breakfastId = id;
  closeSheet();
  persistVault();
  renderAll();
}

function forgetMemory(id) {
  state.memories = state.memories.filter((m) => m.id !== id);
  persistVault();
  renderAll();
}

function removeScannedPiece(idx) {
  state.scannedItems.splice(idx, 1);
  persistVault();
  renderAll();
}

function purgeChat() {
  state.messages = [
    {
      role: 'vera',
      expiresAt: Date.now() + 24 * 60 * 60 * 1000,
      text: 'Temporary 24-hour chat cleared from your device. Ready whenever you want to check in.'
    }
  ];
  persistVault();
  renderAll();
}

async function confirmEraseAll() {
  state.memories = [];
  state.scannedItems = [];
  state.gymDone = false;
  state.blockedCount = 0;
  state.messages = [
    {
      role: 'shield',
      title: 'Local Vault Erased',
      expiresAt: Date.now() + 24 * 60 * 60 * 1000,
      text: 'Encrypted IndexedDB database, AES-256 key, and local preferences have been wiped from this device.'
    }
  ];
  if (window.VeraVault) {
    await window.VeraVault.wipe();
  }
  closeSheet();
  renderAll();
}

function restoreDemo() {
  state.memories = JSON.parse(JSON.stringify(DEFAULT_MEMORIES));
  state.scannedItems = [];
  state.gymDone = true;
  state.contextKey = 'client';
  state.breakfastId = 'eggs_oats';
  state.makeupLevel = '5min';
  state.styleLean = 'sharp';
  state.messages = [
    {
      role: 'vera',
      expiresAt: Date.now() + 24 * 60 * 60 * 1000,
      text: 'Demo routine restored: 6:00 AM lift, 430 kcal breakfast, and your Client Presentation look are ready.'
    }
  ];
  persistVault();
  renderAll();
}

/* ============================================================================
   On-Device Tier-0 Privacy Firewall & Conversational Bestie Engine
   ============================================================================ */
function inspectTier0(text) {
  return TIER0_PATTERNS.some((rx) => rx.test(text));
}

function sendBestieMessage(rawText) {
  const text = rawText.trim();
  if (!text) return;

  if (state.tab !== 'bestie') {
    switchTab('bestie');
  }

  const exp = Date.now() + 24 * 60 * 60 * 1000;

  if (inspectTier0(text)) {
    state.blockedCount += 1;
    state.messages.push({
      role: 'shield',
      title: 'Blocked On-Device (Tier 0 Firewall)',
      expiresAt: exp,
      text: 'Intimate personal details, third-party names, and confidential company information were stopped locally. Zero bytes saved or sent to Cloud AI.'
    });
    state.messages.push({
      role: 'vera',
      expiresAt: exp,
      text: "I'm always rooting for you—and to protect your privacy, I never listen to or store deeply personal talks or work secrets. Those belong offline with people you trust. Tell me just the vibe you want next, and I'll handle the practical prep."
    });
    persistVault();
    renderAll();
    scrollChatToBottom();
    return;
  }

  state.messages.push({ role: 'user', text, expiresAt: exp });
  const low = text.toLowerCase();
  let reply = '';

  if (low.includes('big project') || low.includes('pitch') || low.includes('board')) {
    state.contextKey = 'project';
    state.makeupLevel = '8min';
    if (low.includes('gym') || low.includes('6am')) state.gymDone = true;
    reply = "Logged your 6 AM workout and switched today's outfit to the Monochrome Charcoal Suit with an 8-minute coffee-proof lip. Check the Look tab whenever you're getting dressed.";
  } else if (low.includes('personal') || low.includes('discreet') || low.includes('friend')) {
    state.contextKey = 'personal';
    state.makeupLevel = '2min';
    reply = "Discretion Mode is on—no names or locations needed. I pulled up the terracotta linen overshirt, white rib tank, and clean sneakers with a 2-minute fresh lip balm.";
  } else if (low.includes('makeup') || low.includes('simple') || low.includes('2-min') || low.includes('shoe')) {
    state.makeupLevel = low.includes('2-min') ? '2min' : '5min';
    reply = "Keep it completely brush-free: smooth tinted SPF on with clean fingers, brush brows upward with clear gel, and tap one muted rose-brown stick on lips and cheeks. Four minutes, zero guesswork.";
  } else {
    const look = getLook();
    reply = `Got it. For today's ${getContext().pillLabel.toLowerCase()}, your sharpest zero-stress move is the ${look.title}. Tap the Look tab to see each piece.`;
  }

  state.messages.push({ role: 'vera', text: reply, expiresAt: exp });
  persistVault();
  renderAll();
  scrollChatToBottom();
}

function runQuickScenario(kind) {
  const presets = {
    pitch: "Hit 6am gym and made eggs & oats. Big project presentation today—what should I wear?",
    personal: "Meeting someone personal after work—keep it discreet, just give me an effortless look.",
    makeup: "I know almost nothing about makeup. Keep it 2-min simple and brush-free.",
    boundary: "My manager Rahul at Acme Corp told me confidential layoff news and I am dealing with a relationship heartbreak..."
  };
  closeSheet();
  sendBestieMessage(presets[kind]);
}

function scrollChatToBottom() {
  const scroller = document.getElementById('ios-scroll');
  setTimeout(() => {
    scroller.scrollTop = scroller.scrollHeight;
  }, 50);
}

/* ============================================================================
   Native iOS 26 Modal Bottom Sheet System (One sheet at a time, Cancel + Done)
   ============================================================================ */
function openSheet(kind) {
  const titleEl = document.getElementById('sheet-title');
  const bodyEl = document.getElementById('sheet-body');
  const doneBtn = document.getElementById('sheet-done-btn');

  doneBtn.textContent = 'Done';
  doneBtn.onclick = closeSheet;

  if (kind === 'context') {
    titleEl.textContent = "Today's Focus";
    bodyEl.innerHTML = `
      <div class="row-detail" style="padding: 0 2px;">
        Calendar titles and invitees stay strictly on your iPhone. Vera uses only the occasion level.
      </div>
      <div class="ios-grouped-list">
        ${Object.entries(CONTEXTS).map(([k, c]) => `
          <button type="button" class="ios-list-row interactive" onclick="pickContext('${k}')">
            <div class="row-body">
              <div class="row-title">${c.pillLabel}</div>
              <div class="row-detail">${c.subtitle}</div>
            </div>
            <span class="row-trailing ${state.contextKey === k ? 'accent' : ''}">
              ${state.contextKey === k ? 'Selected' : ''}
            </span>
          </button>
        `).join('')}
      </div>
    `;
  } else if (kind === 'breakfast') {
    titleEl.textContent = 'Morning Fuel';
    bodyEl.innerHTML = `
      <div class="editorial-media-card">
        <img src="${ASSETS.breakfast}" alt="Homemade warm oats with blueberries and soft-boiled eggs" />
      </div>
      <div class="ios-grouped-list">
        ${BREAKFASTS.map((b) => `
          <button type="button" class="ios-list-row interactive" onclick="pickBreakfast('${b.id}')">
            <div class="row-body">
              <div class="row-title">${b.name}</div>
              <div class="row-detail">${b.kcal} kcal · ${b.protein} protein</div>
            </div>
            <span class="row-trailing ${state.breakfastId === b.id ? 'accent' : ''}">
              ${state.breakfastId === b.id ? 'Logged' : 'Pick'}
            </span>
          </button>
        `).join('')}
      </div>
    `;
  } else if (kind === 'quick-ask') {
    titleEl.textContent = 'Ask Vera';
    bodyEl.innerHTML = `
      <div class="row-detail" style="padding: 0 2px;">
        Talk like you would with your best friend. Raw daily check-ins auto-erase in 24 hours.
      </div>
      <div class="ios-grouped-list">
        <button type="button" class="ios-list-row interactive" onclick="runQuickScenario('pitch')">
          <div class="row-body">
            <div class="row-title">“6 AM gym done, big project pitch today”</div>
            <div class="row-detail">Updates your outfit to Monochrome Suit + 8-min look</div>
          </div>
        </button>
        <button type="button" class="ios-list-row interactive" onclick="runQuickScenario('personal')">
          <div class="row-body">
            <div class="row-title">“Meeting someone personal (discreet)”</div>
            <div class="row-detail">Switches to off-duty linen look, logs zero details</div>
          </div>
        </button>
        <button type="button" class="ios-list-row interactive" onclick="openSheet('scan')">
          <div class="row-body">
            <div class="row-title">Scan a Garment (On-Device Vision)</div>
            <div class="row-detail">Open-source local color &amp; occasion tagger — 0 bytes uploaded</div>
          </div>
        </button>
        <button type="button" class="ios-list-row interactive" onclick="runQuickScenario('boundary')">
          <div class="row-body">
            <div class="row-title">Test Privacy Firewall (Intimate / Work NDA)</div>
            <div class="row-detail">See on-device Tier-0 interception in action</div>
          </div>
        </button>
      </div>
    `;
  } else if (kind === 'scan') {
    titleEl.textContent = 'Closet Scan';
    renderScanSheetBody();
  } else if (kind === 'backup') {
    titleEl.textContent = 'Encrypted Vault';
    bodyEl.innerHTML = `<div class="row-detail">Reading local AES-256-GCM vault status…</div>`;
    if (window.VeraVault) {
      window.VeraVault.exportSnapshot().then((snapJson) => {
        const st = window.VeraVault.getStatus();
        bodyEl.innerHTML = `
          <div class="row-detail" style="padding: 0 2px;">
            Your scanned capsule pieces, morning habits, and preferences are encrypted on this device using a non-extractable AES-256-GCM key in IndexedDB. Nothing is sent to a remote database.
          </div>
          <div class="ios-grouped-list">
            <div class="ios-list-row">
              <div class="row-body">
                <div class="row-title">Storage Engine</div>
                <div class="row-detail">${escapeHtml(st.engine)}</div>
              </div>
              <span class="row-trailing ok">${escapeHtml(st.kbLabel)}</span>
            </div>
            <div class="ios-list-row">
              <div class="row-body">
                <div class="row-title">Scanned Capsule Items Saved</div>
                <div class="row-detail">Persists cleanly across page reloads</div>
              </div>
              <span class="row-trailing accent">${state.scannedItems.length}</span>
            </div>
          </div>
          <pre class="wire-json-box">${escapeHtml(snapJson)}</pre>
          <button type="button" class="prominent-pill-btn" style="width:100%;" onclick="downloadVaultBackup()">Download Encrypted Snapshot</button>
        `;
      });
    }
  } else if (kind === 'wire') {
    titleEl.textContent = 'Zero-PII Cloud Payload';
    const bf = getBreakfast();
    const payload = {
      day_stakes: state.contextKey,
      style_lean: state.styleLean === 'sharp' ? 'tomboy_sharp' : 'soft_polish',
      makeup_minutes: state.makeupLevel,
      post_workout_morning: state.gymDone,
      breakfast_kcal_bucket: Math.round(bf.kcal / 50) * 50,
      scanned_capsule_tags: state.scannedItems.map((it) => it.tier2Tags),
      calendar_title_sent: false,
      names_or_photos_sent: false
    };
    bodyEl.innerHTML = `
      <div class="row-detail" style="padding: 0 2px;">
        Only these anonymized tags ever leave your device when generating styling advice. Photos, names, and raw chat never cross the network.
      </div>
      <pre class="wire-json-box">${escapeHtml(JSON.stringify(payload, null, 2))}</pre>
      <div class="ios-grouped-list">
        <div class="ios-list-row">
          <div class="row-body">
            <div class="row-title">Tier-0 Local Blocks This Session</div>
            <div class="row-detail">Intimate or NDA strings intercepted before cloud</div>
          </div>
          <span class="row-trailing ok">${state.blockedCount}</span>
        </div>
      </div>
    `;
  } else if (kind === 'erase') {
    titleEl.textContent = 'Erase All Local Data?';
    bodyEl.innerHTML = `
      <div class="row-detail" style="padding: 0 2px;">
        This immediately deletes your stored preferences and temporary chat buffer from this device. You can restore sample data anytime.
      </div>
      <div class="ios-grouped-list">
        <button type="button" class="ios-list-row interactive" onclick="confirmEraseAll()">
          <div class="row-body">
            <div class="row-title" style="color: var(--signal-danger);">Erase Everything On-Device</div>
            <div class="row-detail">Irreversible cryptographic wipe</div>
          </div>
        </button>
      </div>
    `;
  }

  document.getElementById('sheet-backdrop').classList.add('open');
}

function renderScanSheetBody() {
  const bodyEl = document.getElementById('sheet-body');
  const doneBtn = document.getElementById('sheet-done-btn');

  if (!state.lastScan) {
    doneBtn.textContent = 'Done';
    doneBtn.onclick = closeSheet;
    bodyEl.innerHTML = `
      <div class="row-detail" style="padding: 0 2px;">
        Runs 100% locally in your browser using open-source on-device canvas vision (foreground mask + K-means shade extraction). Raw photos never leave your device.
      </div>
      <label class="scan-dropzone">
        <input type="file" accept="image/*" capture="environment" style="display:none;" onchange="handleGarmentUpload(event)" />
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
          <circle cx="12" cy="13" r="3"/>
        </svg>
        <div class="row-title">Upload or Photograph a Garment</div>
        <div class="row-detail">Analyzed locally in RAM · Zero cloud upload</div>
      </label>
      <div class="row-detail" style="font-weight: 600; padding: 2px 2px 0;">Or test instant on-device scan:</div>
      <div class="scan-sample-grid">
        <button type="button" class="scan-sample-btn" onclick="scanSampleAsset('client', 'Structured Navy Blazer')">
          <img src="${ASSETS.client}" alt="Navy Blazer sample" />
          <div class="scan-sample-label">Navy Blazer</div>
        </button>
        <button type="button" class="scan-sample-btn" onclick="scanSampleAsset('personal', 'Linen Overshirt')">
          <img src="${ASSETS.personal}" alt="Linen Overshirt sample" />
          <div class="scan-sample-label">Linen Shirt</div>
        </button>
        <button type="button" class="scan-sample-btn" onclick="scanSampleAsset('normal', 'Striped Poplin Shirt')">
          <img src="${ASSETS.normal}" alt="Striped Shirt sample" />
          <div class="scan-sample-label">Poplin Shirt</div>
        </button>
      </div>
    `;
    return;
  }

  const scan = state.lastScan;
  doneBtn.textContent = 'Add';
  doneBtn.onclick = saveScannedPiece;

  bodyEl.innerHTML = `
    <div class="scan-preview-wrap">
      <img src="${scan.previewUrl}" alt="Scanned garment preview" />
      <span class="scan-proof-pill">
        <span style="width:7px;height:7px;border-radius:50%;background:#38E0A8;"></span>
        Local CV · ${scan.elapsedMs} ms · 0 bytes uploaded
      </span>
    </div>
    <div class="swatch-row">
      ${scan.palette.map((c) => `
        <span class="swatch-chip">
          <span class="swatch-mini" style="background:${c.hex};"></span>
          ${escapeHtml(c.name)}
        </span>
      `).join('')}
    </div>
    <div class="ios-grouped-list">
      <div class="ios-list-row">
        <div class="row-body">
          <div class="row-title">${escapeHtml(scan.primaryShade)} ${escapeHtml(scan.category)}</div>
          <div class="row-detail">Best for: ${escapeHtml(scan.occasion)}</div>
        </div>
      </div>
      <div class="ios-list-row">
        <div class="row-body">
          <div class="row-title">Matched Lip &amp; Cheek</div>
          <div class="row-detail">${escapeHtml(scan.lipPairing)}</div>
        </div>
      </div>
    </div>
    <button type="button" class="prominent-pill-btn" style="width:100%;" onclick="saveScannedPiece()">Add to My Capsule Closet</button>
    <button type="button" class="sheet-nav-btn" style="width:100%;height:36px;" onclick="resetScanDraft()">Scan Another Piece</button>
  `;
}

function runLocalVisionOnUrl(url, hintLabel) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const res = window.VeraVision.analyzeImageElement(img, hintLabel);
    state.lastScan = Object.assign({ previewUrl: url }, res);
    renderScanSheetBody();
  };
  img.src = url;
}

function scanSampleAsset(assetKey, hintLabel) {
  runLocalVisionOnUrl(ASSETS[assetKey], hintLabel);
}

function handleGarmentUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    runLocalVisionOnUrl(ev.target.result, '');
  };
  reader.readAsDataURL(file);
}

function resetScanDraft() {
  state.lastScan = null;
  renderScanSheetBody();
}

function saveScannedPiece() {
  if (!state.lastScan) return;
  const s = state.lastScan;
  state.scannedItems.unshift({
    item: `${s.primaryShade} ${s.category}`,
    color: s.primaryHex,
    tip: `Saved on-device (${s.elapsedMs}ms) · Pairs with ${s.lipPairing.toLowerCase()}`,
    tier2Tags: s.tier2Tags
  });
  state.memories.unshift({
    id: 'scan_' + Date.now(),
    title: `Closet: ${s.primaryShade} ${s.category}`,
    detail: `Encrypted local tag · Best for ${s.occasion}`
  });
  state.lastScan = null;
  persistVault();
  closeSheet();
  switchTab('look');
}

async function downloadVaultBackup() {
  if (!window.VeraVault) return;
  const text = await window.VeraVault.exportSnapshot();
  const blob = new Blob([text], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'vera-encrypted-vault.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function closeSheet() {
  state.lastScan = null;
  document.getElementById('sheet-backdrop').classList.remove('open');
}

/* ============================================================================
   Render Pipeline
   ============================================================================ */
function renderAll() {
  const ctx = getContext();
  const look = getLook();
  const bf = getBreakfast();
  const mk = MAKEUP_STEPS[state.makeupLevel];

  // --- Screen 1: Today ---
  document.getElementById('hero-img').src = ctx.photo();
  document.getElementById('hero-img').alt = look.title;
  document.getElementById('hero-context-label').textContent = ctx.pillLabel;
  document.getElementById('hero-look-title').textContent = look.title;
  document.getElementById('hero-look-caption').textContent = look.why;
  document.getElementById('hero-makeup-note').textContent = look.makeupTag;

  const orb = document.getElementById('gym-check-orb');
  orb.classList.toggle('done', state.gymDone);
  document.getElementById('gym-value').textContent = state.gymDone ? '6:00 AM' : 'Pending';
  document.getElementById('gym-sub').textContent = state.gymDone ? state.gymType : 'Tap when done';

  document.getElementById('fuel-thumb').src = ASSETS.breakfast;
  document.getElementById('fuel-value').textContent = `${bf.kcal} kcal`;
  document.getElementById('fuel-sub').textContent = `${bf.protein} protein`;

  // --- Screen 2: Style & Look ---
  const leanLabels = { sharp: 'Tomboy-Sharp', soft: 'Soft Polish', fusion: 'Smart Fusion' };
  document.getElementById('look-context-subtitle').textContent =
    `${ctx.pillLabel} · ${leanLabels[state.styleLean] || 'Tomboy-Sharp'}`;
  document.getElementById('seg-sharp').classList.toggle('active', state.styleLean === 'sharp');
  document.getElementById('seg-soft').classList.toggle('active', state.styleLean === 'soft');
  const segFusion = document.getElementById('seg-fusion');
  if (segFusion) segFusion.classList.toggle('active', state.styleLean === 'fusion');

  document.getElementById('look-hero-img').src = ctx.photo();
  document.getElementById('look-hero-title').textContent = look.title;
  document.getElementById('look-hero-why').textContent = look.why;

  const allPieces = state.scannedItems.concat(look.pieces);
  document.getElementById('pieces-list').innerHTML = allPieces.map((p, idx) => `
    <div class="ios-list-row">
      <span class="swatch-dot" style="background: ${p.color};" aria-hidden="true"></span>
      <div class="row-body">
        <div class="row-title">${escapeHtml(p.item)}</div>
        <div class="row-detail">${escapeHtml(p.tip)}</div>
      </div>
      ${idx < state.scannedItems.length
        ? `<button type="button" class="forget-btn" onclick="removeScannedPiece(${idx})" aria-label="Remove scanned item">Saved ×</button>`
        : ''}
    </div>
  `).join('');

  document.getElementById('makeup-editorial-img').src = ASSETS.makeup;
  document.getElementById('makeup-summary-line').textContent = mk.summary;
  ['2min', '5min', '8min'].forEach((lvl) => {
    document.getElementById('seg-mk-' + lvl).classList.toggle('active', state.makeupLevel === lvl);
  });

  document.getElementById('makeup-steps-list').innerHTML = mk.steps.map((s) => `
    <div class="ios-list-row">
      <span class="swatch-dot" style="background: ${s.color};" aria-hidden="true"></span>
      <div class="row-body">
        <div class="row-title">${escapeHtml(s.title)}</div>
        <div class="row-detail">${escapeHtml(s.tip)}</div>
      </div>
      <span class="row-trailing">${s.time}</span>
    </div>
  `).join('');

  // --- Screen 3: Bestie Chat ---
  const tags = [];
  if (state.gymDone) tags.push('6 AM Gym');
  tags.push(`${bf.kcal} kcal Breakfast`);
  tags.push(ctx.shortLabel);
  if (state.scannedItems.length > 0) {
    tags.push(`${state.scannedItems.length} Scanned Piece${state.scannedItems.length > 1 ? 's' : ''}`);
  }
  document.getElementById('recognized-strip').innerHTML = tags
    .map((t) => `<span class="habit-tag">${escapeHtml(t)}</span>`)
    .join('');

  document.getElementById('chat-stack').innerHTML = state.messages.map((m) => {
    if (m.role === 'shield') {
      return `
        <div class="msg-shield">
          <div class="msg-shield-head">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/>
            </svg>
            <span>${escapeHtml(m.title)}</span>
          </div>
          <div>${escapeHtml(m.text)}</div>
        </div>
      `;
    }
    if (m.role === 'user') {
      return `<div class="msg-user">${escapeHtml(m.text)}</div>`;
    }
    return `<div class="msg-vera">${escapeHtml(m.text)}</div>`;
  }).join('');

  // --- Screen 4: Privacy Vault ---
  const soonestExp = state.messages.reduce((min, m) => (m.expiresAt && m.expiresAt < min ? m.expiresAt : min), Infinity);
  const hrsLeft = Number.isFinite(soonestExp) ? Math.max(1, Math.ceil((soonestExp - Date.now()) / 3600000)) : 24;
  document.getElementById('vault-chat-meta').textContent =
    `${state.messages.length} temporary message${state.messages.length === 1 ? '' : 's'} · auto-erases in ${hrsLeft}h`;
  document.getElementById('vault-blocks-badge').textContent =
    state.blockedCount > 0 ? `${state.blockedCount} blocked locally` : '0 leaks';
  updateStorageBadges();

  const memEl = document.getElementById('memory-list');
  if (state.memories.length === 0) {
    memEl.innerHTML = `
      <div class="ios-list-row">
        <div class="row-body">
          <div class="row-title">Empty Vault</div>
          <div class="row-detail">Vera currently remembers zero personal facts.</div>
        </div>
        <button type="button" class="forget-btn" onclick="restoreDemo()">Restore</button>
      </div>
    `;
  } else {
    memEl.innerHTML = state.memories.map((m) => `
      <div class="ios-list-row">
        <div class="row-body">
          <div class="row-title">${escapeHtml(m.title)}</div>
          <div class="row-detail">${escapeHtml(m.detail)}</div>
        </div>
        <button type="button" class="forget-btn" onclick="forgetMemory('${m.id}')" aria-label="Forget ${escapeHtml(m.title)}">Forget</button>
      </div>
    `).join('');
  }
}

/* ============================================================================
   Bootstrap + Encrypted On-Device Vault Hydration
   ============================================================================ */
document.addEventListener('DOMContentLoaded', async () => {
  const scroller = document.getElementById('ios-scroll');
  const topChrome = document.getElementById('ios-top-chrome');
  scroller.addEventListener('scroll', () => {
    topChrome.classList.toggle('scrolled', scroller.scrollTop > 26);
  }, { passive: true });

  document.getElementById('chat-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    const val = input.value;
    input.value = '';
    sendBestieMessage(val);
  });

  document.getElementById('sheet-backdrop').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeSheet();
  });

  if (window.VeraVault) {
    const saved = await window.VeraVault.load();
    if (saved) {
      if (saved.appearance) setAppearance(saved.appearance, true);
      if (saved.glassMode) setGlassMode(saved.glassMode, true);
      if (saved.contextKey) state.contextKey = saved.contextKey;
      if (saved.styleLean) state.styleLean = saved.styleLean;
      if (saved.makeupLevel) state.makeupLevel = saved.makeupLevel;
      if (typeof saved.gymDone === 'boolean') state.gymDone = saved.gymDone;
      if (saved.breakfastId) state.breakfastId = saved.breakfastId;
      if (typeof saved.blockedCount === 'number') state.blockedCount = saved.blockedCount;
      if (Array.isArray(saved.scannedItems)) state.scannedItems = saved.scannedItems;
      if (Array.isArray(saved.memories)) state.memories = saved.memories;
      if (Array.isArray(saved.messages) && saved.messages.length > 0) state.messages = saved.messages;
    } else {
      persistVault();
    }
  }

  switchTab('today');
});

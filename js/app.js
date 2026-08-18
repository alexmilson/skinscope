// ===== DATA =====
const ingredientsDB = {
  acne: {
    name: "Salicylic Acid (BHA)",
    icon: "💧",
    desc: "Unclogs pores, reduces acne & prevents breakouts.",
    how: "Use 2-3 times a week at night. Start slow.",
    brands: [
      { name: "The Ordinary Salicylic Acid 2%", url: "https://theordinary.com/en-us/salicylic-acid-2-solution-100436.html" },
      { name: "Paula's Choice 2% BHA", url: "https://www.paulaschoice.com/skin-perfecting-2pct-bha-liquid-exfoliant/201.html" },
      { name: "Minimalist 2% Salicylic Acid", url: "https://www.minimalist.co.in/products/salicylic-acid-2" }
    ]
  },
  darkspots: {
    name: "Niacinamide + Vitamin C",
    icon: "✨",
    desc: "Brightens skin, fades dark spots & evens tone.",
    how: "Niacinamide AM/PM. Vitamin C in morning only.",
    brands: [
      { name: "The Ordinary Niacinamide 10%", url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-100436.html" },
      { name: "Minimalist 10% Niacinamide", url: "https://www.minimalist.co.in/products/niacinamide-10-vitamin-b5" },
      { name: "Dot & Key Vitamin C Serum", url: "https://www.dotandkey.com/products/vitamin-c-serum" }
    ]
  },
  redness: {
    name: "Centella Asiatica / Azelaic Acid",
    icon: "🌿",
    desc: "Calms redness, soothes inflammation & strengthens barrier.",
    how: "Use daily morning & night. Great for sensitive skin.",
    brands: [
      { name: "The Ordinary Azelaic Acid 10%", url: "https://theordinary.com/en-us/azelaic-acid-suspension-10-100436.html" },
      { name: "COSRX Centella Blemish Cream", url: "https://www.cosrx.com/products/centella-blemish-cream" },
      { name: "Minimalist 10% Azelaic Acid", url: "https://www.minimalist.co.in/products/azelaic-acid-10" }
    ]
  },
  oiliness: {
    name: "Niacinamide",
    icon: "🧪",
    desc: "Regulates sebum, minimizes pores & controls oil.",
    how: "Use morning and night after cleansing.",
    brands: [
      { name: "The Ordinary Niacinamide 10%", url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-100436.html" },
      { name: "Good Molecules Niacinamide", url: "https://goodmolecules.com/products/niacinamide-serum" },
      { name: "Minimalist 5% Niacinamide", url: "https://www.minimalist.co.in/products/niacinamide-5-hyaluronic-acid" }
    ]
  },
  texture: {
    name: "AHAs (Glycolic / Lactic Acid)",
    icon: "🔮",
    desc: "Exfoliates dead cells, smooths texture & boosts glow.",
    how: "1-2 times a week at night. Always use sunscreen next day.",
    brands: [
      { name: "The Ordinary Glycolic Acid 7%", url: "https://theordinary.com/en-us/glycolic-acid-7-toning-solution-100436.html" },
      { name: "The Ordinary Lactic Acid 5%", url: "https://theordinary.com/en-us/lactic-acid-5-ha-100436.html" },
      { name: "Paula's Choice 8% AHA", url: "https://www.paulaschoice.com/skin-perfecting-8pct-aha-gel-exfoliant/206.html" }
    ]
  },
  dryness: {
    name: "Hyaluronic Acid + Ceramides",
    icon: "💦",
    desc: "Deeply hydrates, plumps skin & repairs barrier.",
    how: "Apply on damp skin morning & night, seal with moisturizer.",
    brands: [
      { name: "The Ordinary Hyaluronic Acid 2%", url: "https://theordinary.com/en-us/hyaluronic-acid-2-b5-100436.html" },
      { name: "CeraVe Moisturizing Cream", url: "https://www.cerave.com/skincare/moisturizers/moisturizing-cream" },
      { name: "Minimalist 2% HA", url: "https://www.minimalist.co.in/products/hyaluronic-acid-2" }
    ]
  },
  aging: {
    name: "Retinol / Bakuchiol",
    icon: "⏳",
    desc: "Boosts collagen, reduces fine lines & improves firmness.",
    how: "Start 1-2x/week at night. Buffer with moisturizer if sensitive.",
    brands: [
      { name: "The Ordinary Retinol 0.2%", url: "https://theordinary.com/en-us/retinol-0-2-in-squalane-100436.html" },
      { name: "Minimalist 0.3% Retinol", url: "https://www.minimalist.co.in/products/retinol-0-3" },
      { name: "The Inkey List Bakuchiol", url: "https://www.theinkeylist.com/products/bakuchiol" }
    ]
  }
};

const baseRoutine = {
  morning: [
    { time: "07:00", step: "Cleanser", note: "Gentle cleanser" },
    { time: "07:10", step: "Treatment", note: "Serum / Active" },
    { time: "07:15", step: "Moisturizer", note: "Hydrate your skin" },
    { time: "07:20", step: "Sunscreen", note: "SPF 30 or higher – non-negotiable" }
  ],
  night: [
    { time: "21:00", step: "Cleanser", note: "Double cleanse if makeup" },
    { time: "21:10", step: "Treatment", note: "Acid / Retinoid (alternate nights)" },
    { time: "21:20", step: "Moisturizer", note: "Lock in hydration" }
  ]
};

// ===== STATE =====
let currentQ = 1;
const totalQ = 4;

// ===== NAVIGATION =====
function showSection(id) {
  document.querySelectorAll('.section, .hero').forEach(el => el.classList.add('hidden'));
  const target = document.getElementById(id);
  if (target) target.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + id);
  });
}

// ===== QUESTIONNAIRE =====
function updateProgress() {
  document.querySelectorAll('.step').forEach(s => {
    const n = +s.dataset.step;
    s.classList.toggle('active', n === currentQ);
    s.classList.toggle('done', n < currentQ);
  });
  document.querySelectorAll('.question-card').forEach(c => {
    c.classList.toggle('active', +c.dataset.q === currentQ);
  });
  document.getElementById('prevBtn').disabled = currentQ === 1;
  document.getElementById('nextBtn').classList.toggle('hidden', currentQ === totalQ);
  document.getElementById('submitBtn').classList.toggle('hidden', currentQ !== totalQ);
}

function nextQuestion() {
  const card = document.querySelector(`.question-card[data-q="${currentQ}"]`);
  const inputs = card.querySelectorAll('input');
  let valid = false;
  if (inputs[0].type === 'radio') {
    valid = [...inputs].some(i => i.checked);
  } else {
    valid = [...inputs].some(i => i.checked);
  }
  if (!valid) {
    alert('Please select at least one option.');
    return;
  }
  if (currentQ < totalQ) {
    currentQ++;
    updateProgress();
  }
}

function prevQuestion() {
  if (currentQ > 1) {
    currentQ--;
    updateProgress();
  }
}

// ===== FORM SUBMIT =====
document.getElementById('skinForm').addEventListener('submit', e => {
  e.preventDefault();
  const form = new FormData(e.target);
  const skinType = form.get('skinType');
  const concerns = form.getAll('concerns');
  const sensitivity = form.get('sensitivity');
  const routineLevel = form.get('routine');

  if (concerns.length === 0) {
    alert('Please select at least one concern.');
    return;
  }

  generateReport({ skinType, concerns, sensitivity, routineLevel });
  showSection('report');
});

// ===== REPORT GENERATION =====
function generateReport(data) {
  const { skinType, concerns, sensitivity, routineLevel } = data;

  // Score logic (simple)
  let score = 70;
  if (concerns.includes('acne')) score -= 8;
  if (concerns.includes('oiliness')) score -= 5;
  if (concerns.includes('darkspots')) score -= 6;
  if (sensitivity === 'high') score -= 7;
  if (routineLevel === 'beginner') score -= 4;
  score = Math.max(35, Math.min(90, score));

  document.getElementById('scoreValue').textContent = score;
  const assessment = score >= 70 ? 'Mild' : score >= 50 ? 'Moderate' : 'Needs Attention';
  document.getElementById('assessmentText').textContent = assessment;
  document.getElementById('assessmentText').style.color =
    score >= 70 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';

  // Concern bars
  const levels = { mild: 30, moderate: 55, high: 80 };
  const bars = document.getElementById('concernBars');
  bars.innerHTML = '';
  concerns.forEach(c => {
    const label = c.charAt(0).toUpperCase() + c.slice(1).replace('darkspots', 'Dark Spots');
    const pct = c === 'oiliness' || c === 'acne' ? levels.high :
                c === 'darkspots' || c === 'texture' ? levels.moderate : levels.mild;
    const color = pct >= 70 ? '#ef4444' : pct >= 50 ? '#f59e0b' : '#8b5cf6';
    bars.innerHTML += `
      <div class="concern-bar">
        <div class="label"><span>${label}</span><span>${pct}%</span></div>
        <div class="bar-bg"><div class="bar-fill" style="width:${pct}%;background:${color}"></div></div>
      </div>`;
  });

  // AI Summary
  const concernText = concerns.map(c => c.replace('darkspots', 'dark spots')).join(', ');
  document.getElementById('aiSummary').textContent =
    `Your ${skinType} skin shows concerns around ${concernText}. ` +
    `With consistent use of the right acids and a gentle routine suited to your ${sensitivity} sensitivity level, noticeable improvement is expected in 4–8 weeks.`;

  // Products
  renderProducts(concerns, sensitivity);
  renderRoutine(concerns, sensitivity);
}

// ===== PRODUCTS =====
function renderProducts(concerns, sensitivity) {
  const list = document.getElementById('productList');
  list.innerHTML = '';
  const shown = new Set();

  concerns.forEach(c => {
    if (ingredientsDB[c] && !shown.has(c)) {
      shown.add(c);
      const item = ingredientsDB[c];
      // Filter stronger actives for high sensitivity
      if (sensitivity === 'high' && (c === 'aging' || c === 'texture')) return;

      list.innerHTML += `
        <div class="product-card">
          <div class="icon">${item.icon}</div>
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
          <p class="how"><strong>How to use:</strong> ${item.how}</p>
          <div class="brands">
            <strong>Where to buy:</strong><br>
            ${item.brands.map(b => `<a href="${b.url}" target="_blank" rel="noopener">${b.name}</a>`).join('<br>')}
          </div>
        </div>`;
    }
  });

  // Always add basic hydration if missing
  if (!concerns.includes('dryness') && !shown.has('dryness')) {
    const item = ingredientsDB.dryness;
    list.innerHTML += `
      <div class="product-card">
        <div class="icon">${item.icon}</div>
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        <p class="how"><strong>How to use:</strong> ${item.how}</p>
        <div class="brands">
          <strong>Where to buy:</strong><br>
          ${item.brands.map(b => `<a href="${b.url}" target="_blank" rel="noopener">${b.name}</a>`).join('<br>')}
        </div>
      </div>`;
  }
}

// ===== ROUTINE =====
function renderRoutine(concerns, sensitivity) {
  const morning = document.getElementById('morningRoutine');
  const night = document.getElementById('nightRoutine');

  const amSteps = [
    { time: '07:00', step: 'Cleanser', note: 'Gentle, non-foaming cleanser' },
    { time: '07:08', step: 'Treatment', note: concerns.includes('darkspots') || concerns.includes('oiliness') ? 'Niacinamide serum' : 'Hydrating serum' },
    { time: '07:12', step: 'Moisturizer', note: 'Lightweight if oily, richer if dry' },
    { time: '07:15', step: 'Sunscreen', note: 'SPF 30+ broad spectrum – every day' }
  ];

  let pmNote = 'Moisturizer';
  if (concerns.includes('acne')) pmNote = 'Salicylic acid (2-3x/week)';
  else if (concerns.includes('texture') || concerns.includes('aging')) pmNote = sensitivity === 'high' ? 'Gentle AHA or Bakuchiol' : 'Retinol / AHA (alternate nights)';
  else if (concerns.includes('darkspots')) pmNote = 'Niacinamide or Azelaic acid';

  const pmSteps = [
    { time: '21:00', step: 'Cleanser', note: 'Double cleanse if wearing SPF/makeup' },
    { time: '21:10', step: 'Treatment', note: pmNote },
    { time: '21:20', step: 'Moisturizer', note: 'Ceramide-rich for barrier support' }
  ];

  morning.innerHTML = amSteps.map(s => `
    <div class="routine-item">
      <span class="time">${s.time}</span>
      <div><strong>${s.step}</strong><br><small>${s.note}</small></div>
      <span class="check">○</span>
    </div>`).join('');

  night.innerHTML = pmSteps.map(s => `
    <div class="routine-item">
      <span class="time">${s.time}</span>
      <div><strong>${s.step}</strong><br><small>${s.note}</small></div>
      <span class="check">○</span>
    </div>`).join('');
}

function switchTab(tab) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
  document.getElementById('morningRoutine').classList.toggle('hidden', tab !== 'morning');
  document.getElementById('nightRoutine').classList.toggle('hidden', tab !== 'night');
}

// Init
updateProgress();

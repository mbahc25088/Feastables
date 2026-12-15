/* ==========================================================================
   FEAST EDIBLES · V4 16-SLIDE DECK (ALL 35 ORIGINAL SLIDES PRESERVED)
   HBR & Academic Artifacts Integrated · Clean Clicker Beats · Zero Fluff
   ========================================================================== */

window.FEAST_SLIDES = [
  // 1 (Orig 01–02)
  {
    mood: 0,
    ch: '01 · COMPANY (ORIG 01–02)',
    tags: 'topnotch cones anand 2011 rationale portfolio 12 skus moon breakaway',
    beats: 3,
    title: 'TOPNOTCH → FEAST EDIBLES: CONES TO FLAT VESSELS',
    sub: 'Topnotch Foods LLP (est. 2011, Anand, GJ) · IIM Jammu Group 9 (Ahana, Aleena, Ankush, Varchaswa, Vikas)',
    render() {
      return `
        <div class="beat g-split">
          <div class="card-dark">
            <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:8px;">
              <img src="${window.feastImg(0)}" alt="Topnotch" style="height:56px;background:#fff;padding:6px 10px;border-radius:10px;" />
              <img src="${window.feastImg(5)}" alt="Feast" style="height:56px;background:#fff;padding:6px 10px;border-radius:10px;" />
            </div>
            <h3>Heritage &amp; Breakaway Serving Angle (Moon, HBR 2005)</h3>
            <ul>
              <li><strong>Core heritage:</strong> Rolled sugar cones &amp; foil sleeves (Anand, 2011); moves into flat cups/bowls for desserts, snacks &amp; tea.</li>
              <li><strong>12-SKU structure:</strong> 3 lines (Frost 100ml, Crunch 150ml, Sip 60ml) × 1 core item × 4 packs (6, 30, 100, 500).</li>
              <li><strong>No assumed capacity:</strong> Treats production as a new platform; tracks cone substitution &amp; incremental margin.</li>
            </ul>
          </div>
          <div class="g-2">
            <div class="kpi-box"><div class="kpi-val" data-count="2011" data-decimals="0">2011</div><div class="kpi-cap">Anand Origin</div></div>
            <div class="kpi-box"><div class="kpi-val" data-count="12" data-decimals="0">12</div><div class="kpi-cap">Planned SKUs</div></div>
            <div class="kpi-box"><div class="kpi-val" data-count="2.10" data-prefix="₹" data-suffix="L" data-decimals="2">₹0</div><div class="kpi-cap">Pilot Start Outflow</div></div>
            <div class="kpi-box"><div class="kpi-val" data-count="31.24" data-suffix="%" data-decimals="2">0%</div><div class="kpi-cap">7-Yr Base IRR</div></div>
          </div>
        </div>
        <div class="beat guardrail-strip">
          <strong>Pilot Focus:</strong> Frost &amp; Crunch B2B packs (Party 30, Pro 100, Catering 500) lead Year 1; Home (6) &amp; Sip stay gated.
        </div>
      `;
    }
  },

  // 2 (Orig 03–05)
  {
    mood: 1,
    ch: '02 · MARKET & RIVALS (ORIG 03–05)',
    tags: 'plastic ban edco ecosphere spell friofrenzy porter five forces lca anand',
    beats: 3,
    title: 'PLASTIC BAN TAILWIND · RIVAL PRICES · 5 FORCES',
    sub: 'July 2022 single-use plastic ban helps — but buyers compare total serving cost, reusables & real hold.',
    render() {
      return `
        <div class="beat g-split">
          <div class="card-dark">
            <h3>Published Rival Listings (Checked 15 Dec 2026)</h3>
            <table class="tbl">
              <thead><tr><th>Offer</th><th>Pack / Units</th><th>₹/Pc</th><th>Implication</th></tr></thead>
              <tbody>
                <tr><td>Edco small / med / lg wafer</td><td>1485 / 1000 / 560</td><td>₹2.00–2.75</td><td>Cheap wafer floor; Frost needs taste edge</td></tr>
                <tr><td>Edco med retail</td><td>420 / 90</td><td>₹4.67</td><td>Small-pack convenience cue</td></tr>
                <tr><td>Ecosphere 65 / 90 / 110ml</td><td>600 / 360 / 288</td><td>₹6.73–10.35</td><td>65ml cites 10–15m @ 80°C</td></tr>
                <tr><td>Spell 60ml std / coated</td><td>MOQ 500</td><td>₹4 / ₹9</td><td>Matches Sip ₹4 std target</td></tr>
                <tr class="warn"><td>Friofrenzy / Nilamwars / Guru Kirpa</td><td>80ml / tea / 100cc</td><td>₹4 / ₹5 / ₹16.50</td><td>Reusables can beat edibles on LCA</td></tr>
              </tbody>
            </table>
          </div>
          <div class="chart-box">
            <svg viewBox="0 0 760 350" xmlns="http://www.w3.org/2000/svg">
              <rect x="255" y="130" width="250" height="90" rx="14" fill="rgba(230,57,70,0.22)" stroke="#e63946" stroke-width="3"/>
              <text x="380" y="168" text-anchor="middle" fill="#e9c46a" font-family="Chakra Petch" font-size="16" font-weight="700">RIVALRY: EDCO · SPELL · ECOSPHERE</text>
              <text x="380" y="194" text-anchor="middle" fill="#fff" font-family="Space Grotesk" font-size="12.5">Unit price vs. taste, hold &amp; MOQ</text>

              <rect x="220" y="12" width="320" height="72" rx="10" fill="rgba(233,196,106,0.14)" stroke="#e9c46a" stroke-width="2"/>
              <text x="380" y="42" text-anchor="middle" fill="#e9c46a" font-family="Chakra Petch" font-size="14" font-weight="700">NEW ENTRANTS: FSSAI &amp; TOOLING</text>
              <text x="380" y="64" text-anchor="middle" fill="#f8f7ff" font-size="12">KAP waffle cups · existing cup makers</text>

              <rect x="220" y="266" width="320" height="72" rx="10" fill="rgba(168,218,220,0.14)" stroke="#a8dadc" stroke-width="2"/>
              <text x="380" y="296" text-anchor="middle" fill="#a8dadc" font-family="Chakra Petch" font-size="14" font-weight="700">SUBSTITUTES: REUSABLES &amp; PAPER</text>
              <text x="380" y="318" text-anchor="middle" fill="#f8f7ff" font-size="12">Paper · bagasse · kulhad · reusables</text>

              <rect x="14" y="130" width="215" height="90" rx="10" fill="rgba(244,162,97,0.14)" stroke="#f4a261" stroke-width="2"/>
              <text x="121" y="166" text-anchor="middle" fill="#f4a261" font-family="Chakra Petch" font-size="14" font-weight="700">SUPPLIERS</text>
              <text x="121" y="190" text-anchor="middle" fill="#f8f7ff" font-size="12">Flour, sugar, oil &amp; pack inputs</text>

              <rect x="531" y="130" width="215" height="90" rx="10" fill="rgba(230,57,70,0.16)" stroke="#e63946" stroke-width="2"/>
              <text x="638" y="166" text-anchor="middle" fill="#ff8a8e" font-family="Chakra Petch" font-size="14" font-weight="700">BUYERS</text>
              <text x="638" y="190" text-anchor="middle" fill="#f8f7ff" font-size="12">Switch only on proof &amp; fit</text>
            </svg>
          </div>
        </div>
        <div class="beat guardrail-strip">
          <strong>Evidence Boundary:</strong> PIB (Jul 2023) plastic ban tailwind; Anand et al. LCA shows baking &amp; outer packs add footprint — measure actual vessel displacement.
        </div>
      `;
    }
  },

  // 3 (Orig 06 — TAM/SAM/SOM sweeps on clicker →)
  {
    mood: 5,
    ch: '03 · TAM SAM SOM (ORIG 06)',
    tags: 'tam sam som 3700510 mospi asuse gujarat 120000',
    beats: 3,
    title: 'TAM · SAM · SOM: SCENARIO SWEEP',
    sub: 'Press → to sweep Conservative (0.10%) → Base (0.25%) → Optimistic (0.50%) across India &amp; Gujarat.',
    render() {
      return `
        <div class="beat g-4">
          <div class="kpi-box"><div class="kpi-val" data-count="3700510" data-decimals="0">0</div><div class="kpi-cap">India Unincorp. Units</div></div>
          <div class="kpi-box"><div class="kpi-val" id="t-tam">₹6.08 Cr</div><div class="kpi-cap" id="t-tam-l">Base National TAM</div></div>
          <div class="kpi-box"><div class="kpi-val" id="t-sam">₹35.47 L</div><div class="kpi-cap" id="t-sam-l">Base Gujarat SAM</div></div>
          <div class="kpi-box"><div class="kpi-val" id="t-som">₹5.25 L</div><div class="kpi-cap" id="t-som-l">Base Yr-1 SOM (120k)</div></div>
        </div>
        <div class="beat card-dark">
          <table class="tbl" id="t-tbl">
            <thead><tr><th>Scenario</th><th>Share</th><th>Pcs/Day</th><th>Accts</th><th>TAM</th><th>SAM</th><th>SOM</th><th>Capture</th></tr></thead>
            <tbody>
              <tr data-i="0"><td>Conservative</td><td>0.10%</td><td>3</td><td>200</td><td>₹1.46 Cr</td><td>₹7.88 L</td><td>₹1.58 L (36k)</td><td>20.0%</td></tr>
              <tr data-i="1" class="sel"><td>Base</td><td>0.25%</td><td>5</td><td>540</td><td>₹6.08 Cr</td><td>₹35.47 L</td><td>₹5.25 L (120k)</td><td>14.8%</td></tr>
              <tr data-i="2"><td>Optimistic</td><td>0.50%</td><td>8</td><td>750</td><td>₹19.44 Cr</td><td>₹78.81 L</td><td>₹6.30 L (144k)</td><td>8.0%</td></tr>
            </tbody>
          </table>
        </div>
        <div class="beat guardrail-strip">
          <strong>Basis:</strong> MoSPI ASUSE 2023–24 Div. 56 (3,700,510 units) × 300 days × ₹4.3785 net price; Anand–Vadodara–Ahmedabad 540 base accounts (B2B only).
        </div>
      `;
    },
    onBeat(b, root) {
      const m = [
        { tam: '₹1.46 Cr', tl: 'Cons. TAM (0.10%)', sam: '₹7.88 L', sl: 'Cons. SAM (200)', som: '₹1.58 L', sol: 'Cons. SOM (36k)', idx: 0, fx: 'whoosh' },
        { tam: '₹6.08 Cr', tl: 'Base National TAM', sam: '₹35.47 L', sl: 'Base Gujarat SAM', som: '₹5.25 L', sol: 'Base Yr-1 SOM (120k)', idx: 1, fx: 'kaching' },
        { tam: '₹19.44 Cr', tl: 'Opt. TAM (0.50%)', sam: '₹78.81 L', sl: 'Opt. SAM (750)', som: '₹6.30 L', sol: 'Opt. SOM (144k)', idx: 2, fx: 'kaching' }
      ][Math.min(b, 2)];
      root.querySelector('#t-tam').textContent = m.tam;
      root.querySelector('#t-tam-l').textContent = m.tl;
      root.querySelector('#t-sam').textContent = m.sam;
      root.querySelector('#t-sam-l').textContent = m.sl;
      root.querySelector('#t-som').textContent = m.som;
      root.querySelector('#t-som-l').textContent = m.sol;
      root.querySelectorAll('#t-tbl tbody tr').forEach((tr, i) => tr.classList.toggle('sel', i === m.idx));
      if (b > 0 && window.GaudyFX) {
        if (m.fx === 'kaching') window.GaudyFX.playKaChing();
        else window.GaudyFX.playWhoosh();
      }
    }
  },

  // 4 (Orig 07)
  {
    mood: 2,
    ch: '04 · CONSUMER DATA (ORIG 07)',
    tags: 'survey 95 83.2 69.5 50.5 taste hygiene dessert trial',
    beats: 3,
    title: '95 CONSUMERS: FROZEN & SNACK LEAD HARD',
    sub: '86/95 aware, only 25/95 tried — dessert cups & snack bowls lead while hot cups lag.',
    render() {
      return `
        <div class="beat g-split">
          <div class="card-dark">
            <h3>Favourability &amp; #1 Choice (n = 95)</h3>
            <div class="bar-line"><span>Frozen Cup (79/95)</span><div class="bar-rail"><div class="bar-prog" data-w="83.2%"></div></div><span>83.2% (#1: 57)</span></div>
            <div class="bar-line"><span>Snack Bowl (66/95)</span><div class="bar-rail"><div class="bar-prog" data-w="69.5%"></div></div><span>69.5% (#1: 26)</span></div>
            <div class="bar-line"><span>Beverage Cup (48/95)</span><div class="bar-rail"><div class="bar-prog" data-w="50.5%"></div></div><span>50.5% (#1: 4)</span></div>
          </div>
          <div class="g-2">
            <div class="kpi-box"><div class="kpi-val" data-count="86" data-suffix="/95">0</div><div class="kpi-cap">Aware</div></div>
            <div class="kpi-box"><div class="kpi-val" data-count="25" data-suffix="/95">0</div><div class="kpi-cap">Tried</div></div>
            <div class="kpi-box"><div class="kpi-val" data-count="76" data-suffix="/95">0</div><div class="kpi-cap">≤10% Premium</div></div>
            <div class="kpi-box"><div class="kpi-val" data-count="68" data-suffix="/95">0</div><div class="kpi-cap">Dessert Spot Pick</div></div>
          </div>
        </div>
        <div class="beat g-3">
          <div class="card-dark"><h3>#1 Criterion</h3><p>Taste (30), strength (22), hygiene (18); only 4 picked environment #1 (64/95 rated waste 4–5/5).</p></div>
          <div class="card-dark"><h3>Occasion Fit</h3><p>77/95 eat savoury snacks weekly+; 41/95 frozen desserts weekly+ — sample at dessert spots.</p></div>
          <div class="card-dark"><h3>Sample Limit</h3><p>88/95 aged 18–34; convenience sample (8 chose none); exact ₹ WTP untested → test paid orders.</p></div>
        </div>
      `;
    }
  },

  // 5 (Orig 08–10)
  {
    mood: 2,
    ch: '05 · FIELD & STP (ORIG 08–10)',
    tags: 'sweet haven aditi table 33 utkarsh amul nescafe stp personas journey gourville',
    beats: 2,
    title: 'FIELD VOICES · STP · PERSONAS & JOURNEY',
    sub: 'Founder & outlet check-ins shape B2B-first targeting, personas, JTBD & low-friction trials.',
    render() {
      const voices = [
        { img: 1, name: 'Aditi · Sweet Haven (Noida)', txt: 'Brownie+ice cream → Frost; events → Party pack; needs flavour fit.' },
        { img: 2, name: 'Utkarsh · Table 33 (Prayagraj)', txt: 'Tartlets/katoris → Crunch; ₹8–12 fine-dining only.' },
        { img: 3, name: 'Amul Outlet (Exploratory)', txt: 'Reported tea ₹2.30, coffee ₹5.00 (unverified) — tight cup cost.' },
        { img: 4, name: 'Nescafé Outlet (Exploratory)', txt: 'Beverage trial candidate — hot hold &amp; price must clear first.' }
      ];
      return `
        <div class="beat g-4">
          ${voices.map(v => `
            <div class="card-dark" style="padding:12px;">
              <div class="visual-frame" style="margin-bottom:8px;">
                <img src="${window.feastImg(v.img)}" alt="${v.name}" style="height:135px;" />
              </div>
              <h3 style="font-size:15px;">${v.name}</h3>
              <p style="font-size:13px;">${v.txt}</p>
            </div>
          `).join('')}
        </div>
        <div class="beat g-2">
          <div class="card-dark"><h3>STP &amp; Personas</h3><p>Manage Topnotch/QA closely; engage Sweet Haven, Table 33, Amul, Nescafé (no deals). Target dessert outlets &amp; caterers first (Riya, Meera, pastry chef, caterer).</p></div>
          <div class="card-dark"><h3>Journey &amp; Value</h3><p>Discover → Choose → Serve → Consume → Reorder. Beat sogginess, breakage &amp; cost friction; 76/95 accept ≤10% premium.</p></div>
        </div>
      `;
    }
  },

  // 6 (Orig 11–12 — Street Fighter beat lock on Frost / Crunch / Sip)
  {
    mood: 3,
    ch: '06 · PRODUCT ARSENAL (ORIG 11–12)',
    tags: 'frost crunch sip 100ml 150ml 60ml serve eat love street fighter',
    beats: 4,
    title: 'SERVE IT. EAT IT. LOVE IT. · 3 VESSELS, 12 SKUS',
    sub: 'Press → to lock Frost (100ml) → Crunch (150ml) → Gate Sip (60ml) → Pilot Scope.',
    render() {
      const items = [
        { id: 'f', img: 'frost', name: 'FEAST FROST · 100ML', sub: 'Sweet waffle dessert cup · Primary pilot', packs: '6 / 30 / 100 / 500 · Frost/Party/Pro/Cat live' },
        { id: 'c', img: 'crunch', name: 'FEAST CRUNCH · 150ML', sub: 'Salted cracker snack bowl · Primary pilot', packs: '6 / 30 / 100 / 500 · Strongest margin engine' },
        { id: 's', img: 'sip', name: 'FEAST SIP · 60ML', sub: 'Sweet biscuit tea cup · Gated expansion', packs: 'Held until hot-liquid safety &amp; CM gates pass', gated: true }
      ];
      return `
        <div class="beat g-3">
          ${items.map(it => `
            <div class="card-dark" id="v4-${it.id}" style="position:relative;">
              ${it.gated ? '<div class="lock-ribbon" id="v4-lock">⛔ GATED · DEFERRED ⛔</div>' : ''}
              <div class="visual-frame">
                <img src="${window.feastImg(it.img)}" alt="${it.name}" />
              </div>
              <h3 style="margin-top:10px;">${it.name}</h3>
              <p style="color:var(--text-mid);font-size:13.5px;">${it.sub}</p>
              <p style="margin-top:6px;font-weight:600;">${it.packs}</p>
            </div>
          `).join('')}
        </div>
        <div class="beat guardrail-strip">
          <strong>Joy in Every Bite:</strong> Feast + Edibles pairs shared celebration with edible function; track real displacement rather than blanket eco claims.
        </div>
      `;
    },
    onBeat(b, root) {
      ['f', 'c', 's'].forEach(k => {
        const el = root.querySelector('#v4-' + k);
        if (el) el.style.boxShadow = '';
      });
      const lock = root.querySelector('#v4-lock');
      if (b === 0) {
        root.querySelector('#v4-f').style.boxShadow = '0 0 34px rgba(168,218,220,0.65)';
        if (window.GaudyFX) window.GaudyFX.playSF2Select();
      } else if (b === 1) {
        root.querySelector('#v4-c').style.boxShadow = '0 0 34px rgba(244,162,97,0.65)';
        if (window.GaudyFX) window.GaudyFX.playSF2Select();
      } else if (b === 2) {
        root.querySelector('#v4-s').style.boxShadow = '0 0 38px rgba(230,57,70,0.8)';
        if (lock) lock.classList.add('active');
        if (window.GaudyFX) { window.GaudyFX.playBuzzer(); window.GaudyFX.triggerShake(); }
      } else {
        if (lock) lock.classList.add('active');
        root.querySelector('#v4-f').style.boxShadow = '0 0 24px rgba(168,218,220,0.5)';
        root.querySelector('#v4-c').style.boxShadow = '0 0 24px rgba(244,162,97,0.5)';
      }
    }
  },

  // 7 (Orig 13–14)
  {
    mood: 3,
    ch: '07 · STRATEGY & ERRC (ORIG 13–14)',
    tags: 'product levels kotler ansoff growth matrix ercc eliminate reduce raise create',
    beats: 2,
    title: 'PRODUCT LEVELS · ANSOFF MATRIX · ERRC GRID',
    sub: 'Lead with product development; cut waste where eaten, drop hype markups, raise taste & hold.',
    render() {
      return `
        <div class="beat g-split">
          <div class="chart-box">
            <svg viewBox="0 0 760 345" xmlns="http://www.w3.org/2000/svg">
              <text x="480" y="24" text-anchor="middle" fill="#e9c46a" font-family="Chakra Petch" font-size="15" font-weight="700">PRODUCTS (ANSOFF 1957)</text>
              <text x="295" y="48" text-anchor="middle" fill="#cbb8d6" font-size="12.5">EXISTING</text>
              <text x="665" y="48" text-anchor="middle" fill="#e9c46a" font-size="12.5">NEW</text>
              <rect x="110" y="60" width="370" height="122" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)"/>
              <text x="295" y="114" text-anchor="middle" fill="#fff" font-family="Chakra Petch" font-size="17" font-weight="700">MARKET PENETRATION</text>
              <text x="295" y="140" text-anchor="middle" fill="#cbb8d6" font-size="12.5">Existing cones / existing buyers</text>

              <rect x="492" y="60" width="252" height="122" rx="10" fill="rgba(233,196,106,0.18)" stroke="#e9c46a" stroke-width="3"/>
              <text x="618" y="112" text-anchor="middle" fill="#e9c46a" font-family="Chakra Petch" font-size="17" font-weight="700">PRODUCT DEV ★</text>
              <text x="618" y="138" text-anchor="middle" fill="#fff" font-size="12.5">New cups &amp; bowls / existing</text>

              <rect x="110" y="194" width="370" height="136" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)"/>
              <text x="295" y="254" text-anchor="middle" fill="#fff" font-family="Chakra Petch" font-size="17" font-weight="700">MARKET DEVELOPMENT</text>
              <text x="295" y="280" text-anchor="middle" fill="#cbb8d6" font-size="12.5">Existing cones / new buyers</text>

              <rect x="492" y="194" width="252" height="136" rx="10" fill="rgba(230,57,70,0.16)" stroke="#e63946" stroke-width="2"/>
              <text x="618" y="254" text-anchor="middle" fill="#ff8a8e" font-family="Chakra Petch" font-size="17" font-weight="700">DIVERSIFICATION</text>
              <text x="618" y="280" text-anchor="middle" fill="#fff" font-size="12.5">New formats / households (Yr 2+)</text>
            </svg>
          </div>
          <div class="g-2">
            <div class="card-dark"><h3>Eliminate</h3><p>Discarded cup/bowl where vessel is eaten.</p></div>
            <div class="card-dark"><h3>Reduce</h3><p>Novelty markup &amp; excess outer pack.</p></div>
            <div class="card-dark"><h3>Raise</h3><p>Taste, hold strength &amp; food safety.</p></div>
            <div class="card-dark"><h3>Create</h3><p>Recipe pairings &amp; modular pack counts.</p></div>
          </div>
        </div>
        <div class="beat guardrail-strip">
          <strong>3 Levels (Kotler &amp; Armstrong) &amp; ERRC (Kim &amp; Mauborgne):</strong> Core benefit + actual cup/pack + augmented recipes/demos; strategic direction, not guaranteed blue ocean.
        </div>
      `;
    }
  },

  // 8 (Orig 15–16)
  {
    mood: 3,
    ch: '08 · RADAR & ADOPTION (ORIG 15–16)',
    tags: 'innovation radar sawhney plc rogers gourville smash hits long hauls easy sells',
    beats: 2,
    title: 'INNOVATION RADAR · PLC · GOURVILLE 2×2',
    sub: 'Gourville (HBR 2006) &amp; Rogers PLC: Frost &amp; Crunch face lower habit friction than Sip.',
    render() {
      return `
        <div class="beat g-split">
          <div class="chart-box">
            <svg viewBox="0 0 760 355" xmlns="http://www.w3.org/2000/svg">
              <circle cx="380" cy="178" r="52" fill="none" stroke="#e63946" stroke-width="2"/>
              <circle cx="380" cy="178" r="98" fill="none" stroke="#a8dadc" stroke-width="2"/>
              <circle cx="380" cy="178" r="144" fill="none" stroke="#e9c46a" stroke-width="2"/>
              <line x1="380" y1="178" x2="380" y2="34" stroke="rgba(255,255,255,0.2)"/>
              <line x1="380" y1="178" x2="504.7" y2="106" stroke="rgba(255,255,255,0.2)"/>
              <line x1="380" y1="178" x2="504.7" y2="250" stroke="rgba(255,255,255,0.2)"/>
              <line x1="380" y1="178" x2="380" y2="322" stroke="rgba(255,255,255,0.2)"/>
              <line x1="380" y1="178" x2="255.3" y2="250" stroke="rgba(255,255,255,0.2)"/>
              <line x1="380" y1="178" x2="255.3" y2="106" stroke="rgba(255,255,255,0.2)"/>
              <text x="380" y="20" text-anchor="middle" fill="#a8dadc" font-family="Chakra Petch" font-size="13" font-weight="700">OFFERINGS (3)</text>
              <text x="525" y="104" fill="#e9c46a" font-family="Chakra Petch" font-size="13" font-weight="700">PLATFORM &amp; SOLUTIONS</text>
              <text x="525" y="256" fill="#f4a261" font-family="Chakra Petch" font-size="13" font-weight="700">EXPERIENCE &amp; CAPTURE</text>
              <text x="380" y="340" text-anchor="middle" fill="#ff8a8e" font-family="Chakra Petch" font-size="13" font-weight="700">PROCESSES &amp; ORG</text>
              <text x="235" y="256" text-anchor="end" fill="#a8dadc" font-family="Chakra Petch" font-size="13" font-weight="700">SUPPLY &amp; PRESENCE</text>
              <text x="235" y="104" text-anchor="end" fill="#e9c46a" font-family="Chakra Petch" font-size="13" font-weight="700">BRAND &amp; CHEF TRIALS</text>
              <circle cx="380" cy="178" r="40" fill="#140921" stroke="#e9c46a" stroke-width="3"/>
              <text x="380" y="184" text-anchor="middle" fill="#e9c46a" font-family="Bangers" font-size="20">FEAST</text>
            </svg>
          </div>
          <div class="card-dark">
            <h3>Adoption Friction (Gourville, HBR 2006) &amp; PLC</h3>
            <ul>
              <li><strong>9× habit gap:</strong> Buyers value familiar habits ~3× more than innovators expect — anchor on familiar dessert &amp; snack occasions.</li>
              <li><strong>Smash Hits (Crunch) &amp; Easy Sells (Frost):</strong> Low habit friction; start with paid trials before scaling.</li>
              <li><strong>Long Hauls (Sip):</strong> Hot tea demands proven safety &amp; holding before launch.</li>
            </ul>
          </div>
        </div>
      `;
    }
  },

  // 9 (Orig 17–18)
  {
    mood: 3,
    ch: '09 · POSITION & NPD (ORIG 17–18)',
    tags: 'value proposition positioning map npd stage gate 1 to 7',
    beats: 2,
    title: 'VALUE PROP · POSITIONING MAP · STAGE-GATE NPD',
    sub: 'Stages 1–3 done; physical prototypes, food safety & paid trials gate stages 4–7.',
    render() {
      return `
        <div class="beat g-split">
          <div class="chart-box">
            <svg viewBox="0 0 740 335" xmlns="http://www.w3.org/2000/svg">
              <rect x="85" y="22" width="610" height="265" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.22)"/>
              <line x1="390" y1="22" x2="390" y2="287" stroke="rgba(255,255,255,0.2)" stroke-dasharray="5 5"/>
              <line x1="85" y1="154" x2="695" y2="154" stroke="rgba(255,255,255,0.2)" stroke-dasharray="5 5"/>
              <text x="390" y="318" text-anchor="middle" fill="#e9c46a" font-family="Chakra Petch" font-size="13" font-weight="700">FUNCTIONAL RELIABILITY →</text>
              <text x="24" y="154" text-anchor="middle" fill="#a8dadc" font-family="Chakra Petch" font-size="13" font-weight="700" transform="rotate(-90 24 154)">FOOD EXPERIENCE →</text>
              <circle cx="575" cy="56" r="8" fill="#e9c46a"/><text x="575" y="42" text-anchor="middle" fill="#e9c46a" font-family="Chakra Petch" font-size="13" font-weight="700">Feast Target ★</text>
              <circle cx="445" cy="102" r="7" fill="#f4a261"/><text x="445" y="89" text-anchor="middle" fill="#f4a261" font-size="12">Waffle bowls</text>
              <circle cx="295" cy="135" r="7" fill="#a8dadc"/><text x="295" y="122" text-anchor="middle" fill="#a8dadc" font-size="12">Wafer cups</text>
              <circle cx="215" cy="200" r="7" fill="#e63946"/><text x="215" y="187" text-anchor="middle" fill="#ff8a8e" font-size="12">Chaat katoris</text>
              <circle cx="585" cy="215" r="7" fill="#cbb8d6"/><text x="585" y="202" text-anchor="middle" fill="#cbb8d6" font-size="12">Reusables</text>
              <circle cx="540" cy="264" r="7" fill="#ff2a55"/><text x="540" y="251" text-anchor="middle" fill="#ff8a8e" font-size="12">Paper cups</text>
            </svg>
          </div>
          <div class="card-dark">
            <h3>Value Canvas &amp; Stage-Gate (Cooper)</h3>
            <ul>
              <li><strong>B2B &amp; Home fit:</strong> Cut sogginess, breakage &amp; prep hassle; 6/30 packs for hosts, 100/500 for food pros.</li>
              <li><strong>Completed (1–3):</strong> Idea screen, n=95 survey &amp; founder interviews.</li>
              <li><strong>Next (4–7):</strong> Prototype bake, holding &amp; FSSAI tests → paid trials → gated scale (no prototype tested yet).</li>
            </ul>
          </div>
        </div>
      `;
    }
  },

  // 10 (Orig 19–21)
  {
    mood: 4,
    ch: '10 · BRAND CORE (ORIG 19–21)',
    tags: 'brand architecture token endorsement kapferer prism bulls eye joy in every bite greyser urde',
    beats: 2,
    title: 'TOKEN ENDORSEMENT · KAPFERER PRISM · BULL’S EYE',
    sub: 'Greyser & Urde (HBR 2019) + Aaker & Joachimsthaler: light parent endorsement, sharp brand core.',
    render() {
      return `
        <div class="beat g-split">
          <div class="chart-box">
            <svg viewBox="0 0 760 345" xmlns="http://www.w3.org/2000/svg">
              <polygon points="380,16 660,84 660,250 380,318 100,250 100,84" fill="rgba(233,196,106,0.06)" stroke="#e9c46a" stroke-width="2.5"/>
              <rect x="118" y="36" width="244" height="74" rx="10" fill="rgba(230,57,70,0.16)" stroke="#e63946" stroke-width="2"/>
              <text x="240" y="66" text-anchor="middle" fill="#e9c46a" font-family="Chakra Petch" font-size="14" font-weight="700">PHYSIQUE</text>
              <text x="240" y="90" text-anchor="middle" fill="#fff" font-size="12.5">Crisp baked edible formats</text>

              <rect x="398" y="36" width="244" height="74" rx="10" fill="rgba(168,218,220,0.14)" stroke="#a8dadc" stroke-width="2"/>
              <text x="520" y="66" text-anchor="middle" fill="#a8dadc" font-family="Chakra Petch" font-size="14" font-weight="700">PERSONALITY</text>
              <text x="520" y="90" text-anchor="middle" fill="#fff" font-size="12.5">Playful &amp; dependable</text>

              <rect x="118" y="134" width="244" height="74" rx="10" fill="rgba(244,162,97,0.16)" stroke="#f4a261" stroke-width="2"/>
              <text x="240" y="164" text-anchor="middle" fill="#f4a261" font-family="Chakra Petch" font-size="14" font-weight="700">RELATIONSHIP</text>
              <text x="240" y="188" text-anchor="middle" fill="#fff" font-size="12.5">Shared food enjoyment</text>

              <rect x="398" y="134" width="244" height="74" rx="10" fill="rgba(230,57,70,0.16)" stroke="#e63946" stroke-width="2"/>
              <text x="520" y="164" text-anchor="middle" fill="#ff8a8e" font-family="Chakra Petch" font-size="14" font-weight="700">CULTURE</text>
              <text x="520" y="188" text-anchor="middle" fill="#fff" font-size="12.5">Quality &amp; food safety</text>

              <rect x="118" y="232" width="244" height="74" rx="10" fill="rgba(168,218,220,0.12)" stroke="#a8dadc" stroke-width="2"/>
              <text x="240" y="262" text-anchor="middle" fill="#a8dadc" font-family="Chakra Petch" font-size="14" font-weight="700">REFLECTION</text>
              <text x="240" y="286" text-anchor="middle" fill="#fff" font-size="12.5">Creative food hosts</text>

              <rect x="398" y="232" width="244" height="74" rx="10" fill="rgba(233,196,106,0.16)" stroke="#e9c46a" stroke-width="2"/>
              <text x="520" y="262" text-anchor="middle" fill="#e9c46a" font-family="Chakra Petch" font-size="14" font-weight="700">SELF-IMAGE</text>
              <text x="520" y="286" text-anchor="middle" fill="#fff" font-size="12.5">Memorable serving flair</text>
            </svg>
          </div>
          <div class="card-dark">
            <div style="display:flex;align-items:center;gap:12px;">
              <img src="${window.feastImg(6)}" alt="Logo" style="height:72px;background:#fff;padding:6px;border-radius:10px;" />
              <div><h3>Architecture &amp; Bull’s Eye</h3><p style="font-size:13.5px;color:var(--text-mid);">Token endorsement by Topnotch Foods LLP; cones keep core identity.</p></div>
            </div>
            <ul>
              <li><strong>Bull’s Eye:</strong> Core "Joy in Every Bite" · POPs (safety, convenience, supply) · PODs (food-specific formats).</li>
              <li><strong>RTBs:</strong> Survey &amp; chef leads now; safety, hold &amp; shelf-life tests prove RTBs.</li>
            </ul>
          </div>
        </div>
      `;
    }
  },

  // 11 (Orig 22–25)
  {
    mood: 4,
    ch: '11 · EQUITY & GREEN PARADOX (ORIG 22–25)',
    tags: 'keller cbbe customer equity rust green paradox 73.7 4.2 67.4 80 ginsberg bloom',
    beats: 2,
    title: 'KELLER CBBE · CUSTOMER EQUITY · GREEN PARADOX',
    sub: 'Rust et al. (HBR 2004) &amp; Ginsberg &amp; Bloom: prove taste &amp; repeat orders before eco or brand hype.',
    render() {
      return `
        <div class="beat g-split">
          <div class="chart-box">
            <svg viewBox="0 0 740 335" xmlns="http://www.w3.org/2000/svg">
              <polygon points="370,14 250,88 490,88" fill="rgba(233,196,106,0.28)" stroke="#e9c46a" stroke-width="2.5"/>
              <text x="370" y="52" text-anchor="middle" fill="#fff" font-family="Chakra Petch" font-size="14" font-weight="700">4 · RESONANCE</text>
              <text x="370" y="72" text-anchor="middle" fill="#e9c46a" font-size="11.5">Repeats · Attachment · Community</text>

              <polygon points="278,94 462,94 545,162 195,162" fill="rgba(230,57,70,0.22)" stroke="#e63946" stroke-width="2"/>
              <text x="370" y="124" text-anchor="middle" fill="#ff8a8e" font-family="Chakra Petch" font-size="14" font-weight="700">3 · JUDGMENTS &amp; FEELINGS</text>
              <text x="370" y="146" text-anchor="middle" fill="#fff" font-size="11.5">Quality &amp; trust · Fun &amp; delight</text>

              <polygon points="190,168 550,168 625,236 115,236" fill="rgba(168,218,220,0.18)" stroke="#a8dadc" stroke-width="2"/>
              <text x="370" y="198" text-anchor="middle" fill="#a8dadc" font-family="Chakra Petch" font-size="14" font-weight="700">2 · PERFORMANCE &amp; IMAGERY</text>
              <text x="370" y="220" text-anchor="middle" fill="#fff" font-size="11.5">Taste &amp; hold · Occasions &amp; fit</text>

              <polygon points="110,242 630,242 695,310 45,310" fill="rgba(244,162,97,0.22)" stroke="#f4a261" stroke-width="2.5"/>
              <text x="370" y="274" text-anchor="middle" fill="#f4a261" font-family="Chakra Petch" font-size="15" font-weight="700">1 · SALIENCE</text>
              <text x="370" y="296" text-anchor="middle" fill="#fff" font-size="12">Spot Feast at dessert &amp; snack touchpoints</text>
            </svg>
          </div>
          <div class="card-dark">
            <h3>Equity, Personality &amp; Survey Split (n=95)</h3>
            <ul>
              <li><strong>73.7%</strong> #1 taste/strength/hygiene · <strong>67.4%</strong> waste 4–5/5 · <strong>4.2%</strong> #1 env · <strong>80.0%</strong> ≤10% premium.</li>
              <li><strong>Customer Equity:</strong> Value, Brand &amp; Relationship equity on ₹15k pre-launch + ₹45k Yr-1 fixed-opex BD.</li>
              <li><strong>Lean-green delivery:</strong> Excitement + competence; measure real displacement without overclaiming.</li>
            </ul>
          </div>
        </div>
      `;
    }
  },

  // 12 (Orig 26–28)
  {
    mood: 5,
    ch: '12 · PRICE, GTM & IMC (ORIG 26–28)',
    tags: 'price ladder 30 135 180 375 500 1750 2250 gtm funnel 540 240 120 60 chasm imc',
    beats: 2,
    title: 'PRICE LADDER · GUJARAT GTM FUNNEL · IMC',
    sub: '540 prospects → 240 sampled → 120 paid trials → 60 repeats (120,000 Yr-1 pcs = 1,988 orders).',
    render() {
      return `
        <div class="beat g-split">
          <div class="card-dark">
            <h3>Pack Price Ladder (₹) &amp; Yr-1 Orders</h3>
            <table class="tbl">
              <thead><tr><th>Pack</th><th>Frost</th><th>Crunch</th><th>Sip (Gate)</th><th>Yr-1 Orders / Pcs</th></tr></thead>
              <tbody>
                <tr><td>6 · Home (MRP)</td><td>₹30</td><td>₹42</td><td>₹30</td><td>Deferred to Phase II</td></tr>
                <tr class="sel"><td>30 · Party (MRP)</td><td>₹135</td><td>₹180</td><td>₹135</td><td>1,400 ord · 42,000 pcs</td></tr>
                <tr><td>100 · Pro (ex-GST)</td><td>₹375</td><td>₹500</td><td>₹425</td><td>540 ord · 54,000 pcs</td></tr>
                <tr><td>500 · Cat (ex-GST)</td><td>₹1,750</td><td>₹2,250</td><td>₹2,000</td><td>48 ord · 24,000 pcs</td></tr>
              </tbody>
            </table>
          </div>
          <div class="card-dark">
            <h3>Funnel, Chasm &amp; IMC</h3>
            <div class="bar-line"><span>Prospects</span><div class="bar-rail"><div class="bar-prog" data-w="100%"></div></div><span>540</span></div>
            <div class="bar-line"><span>Sampled</span><div class="bar-rail"><div class="bar-prog" data-w="44.4%"></div></div><span>240</span></div>
            <div class="bar-line"><span>Paid Trials</span><div class="bar-rail"><div class="bar-prog" data-w="22.2%"></div></div><span>120</span></div>
            <div class="bar-line"><span>Repeats (50%)</span><div class="bar-rail"><div class="bar-prog" data-w="11.1%"></div></div><span>60</span></div>
            <p style="font-size:13.5px;margin-top:6px;">Pro ramp: 15 (M1–3) → 35 (M4–6) → 65 (M7–12) @ 1 pack/mo. Chef demos &amp; tastings lead IMC (Moore, 1991; 6 Cs).</p>
          </div>
        </div>
      `;
    }
  },

  // 13 (Orig 29–30)
  {
    mood: 2,
    ch: '13 · OPS & 12 PACK MARGINS (ORIG 29–30)',
    tags: '1.50 lakh 60k working capital 432000 capacity contribution margin 31.67 36.63 14.4 3.2',
    beats: 2,
    title: 'STAGED OPS (₹1.50L + ₹60K) & ALL 12 SKU MARGINS',
    sub: 'No machine capex; 432k/yr capacity gate (+₹0.20/pc above it); 25% contribution floor.',
    render() {
      return `
        <div class="beat g-split">
          <div class="card-dark">
            <h3>All 12 Pack Contribution Margins</h3>
            <table class="tbl">
              <thead><tr><th>Format</th><th>6 (Home)</th><th>30 (Party)</th><th>100 (Pro)</th><th>500 (Cat)</th></tr></thead>
              <tbody>
                <tr><td>Frost Net ₹</td><td>₹3.57</td><td>₹4.29</td><td>₹3.75</td><td>₹3.50</td></tr>
                <tr class="sel"><td>Frost CM %</td><td>14.4% ⚠️</td><td>31.67%</td><td>27.7%</td><td>25.6%</td></tr>
                <tr><td>Crunch Net ₹</td><td>₹5.00</td><td>₹5.71</td><td>₹5.00</td><td>₹4.50</td></tr>
                <tr class="sel"><td>Crunch CM %</td><td>25.0%</td><td>36.63% ★</td><td>32.0%</td><td>27.0%</td></tr>
                <tr class="warn"><td>Sip CM %</td><td>3.2% 🛑</td><td>22.33%</td><td>26.4%</td><td>24.5%</td></tr>
              </tbody>
            </table>
          </div>
          <div class="card-dark">
            <h3>Budgets, Ceilings &amp; Scale Warning</h3>
            <ul>
              <li><strong>₹1.50L Dev Cap:</strong> Form ₹35k · Tool ₹40k · Test ₹30k · Pack ₹20k · Sample ₹15k · Buffer ₹10k + ₹60k WC.</li>
              <li><strong>Prod Ceilings:</strong> Frost ₹2.10 · Crunch ₹2.75 · Sip ₹2.50 (flour ₹34/28/kg, sugar ₹54/kg, oil ₹170/kg).</li>
              <li><strong>Above 432k pcs:</strong> Frost Catering falls to 19.86% CM after +₹0.20 surcharge — reprice/rework before scale.</li>
            </ul>
          </div>
        </div>
        <div class="beat guardrail-strip">
          <strong>Process:</strong> Prep → Form → Cool → Pack → Fulfil (FEFO + batch trace + FSSAI). Planning assumptions, not factory quotes.
        </div>
      `;
    }
  },

  // 14 (Orig 31–32 — Kill Switch BUSTED on Beat 1, back to Base on Beat 2)
  {
    mood: 1,
    ch: '14 · FINANCIALS & KILL SWITCH (ORIG 31–32)',
    tags: 'break even 133895 npv 2.77 irr 31.24 payback 4.04 sensitivity downside -2.34 busted',
    beats: 3,
    title: 'BREAK-EVEN · 7-YR APPRAISAL · KILL SWITCH',
    sub: 'Beat 1: Base Case (₹2.77L NPV · 31.24% IRR) → Beat 2: Combined Downside BUSTED → Beat 3: Base & Rules.',
    render() {
      return `
        <div class="beat g-4">
          <div class="kpi-box"><div class="kpi-val" id="m-npv">₹2.77 L</div><div class="kpi-cap">7-Yr NPV (12%)</div></div>
          <div class="kpi-box"><div class="kpi-val" id="m-irr">31.24%</div><div class="kpi-cap">7-Yr IRR · 4.04y Payback</div></div>
          <div class="kpi-box"><div class="kpi-val" id="m-peak">₹2.29 L</div><div class="kpi-cap">Base Peak Funding</div></div>
          <div class="kpi-box"><div class="kpi-val" data-count="133895" data-decimals="0">0</div><div class="kpi-cap">Break-Even Pcs (30.70% CM)</div></div>
        </div>
        <div class="beat card-dark">
          <table class="tbl">
            <thead><tr><th>Scenario</th><th>NPV</th><th>IRR</th><th>Payback</th><th>Peak</th><th>Cash / Init</th></tr></thead>
            <tbody>
              <tr class="sel"><td>Frost–Crunch Primary (55:35)</td><td>₹2.77 L</td><td>31.24%</td><td>4.04 yrs</td><td>₹2.29 L</td><td>333.7%</td></tr>
              <tr><td>−20% Volume</td><td>−₹0.14 L</td><td>10.86%</td><td>5.72 yrs</td><td>₹2.75 L</td><td>98.4%</td></tr>
              <tr><td>+₹0.20 Cost</td><td>+₹0.13 L</td><td>13.06%</td><td>5.49 yrs</td><td>₹2.56 L</td><td>117.9%</td></tr>
              <tr class="warn"><td>Combined Downside (Kill Switch)</td><td>−₹2.34 L</td><td>−11.18%</td><td>Not in 7y</td><td>₹3.47 L</td><td>−79.2%</td></tr>
            </tbody>
          </table>
        </div>
        <div class="beat guardrail-strip">
          <strong>Cash Flows (₹L):</strong> Y1 −0.19 · Y2 +0.27 · Y3 +0.64 · Y4* +1.31 · Y5* +1.83 · Y6* +2.36 · Y7* +2.89 (31.2% LLP tax AY 2026–27; ₹1.80L/yr fixed + ₹60k/yr step; Severe Y1 36k pcs = −₹1.32L op loss, ₹3.42L peak).
        </div>
      `;
    },
    onBeat(b, root) {
      if (b === 1) {
        root.querySelector('#m-npv').textContent = '−₹2.34 L';
        root.querySelector('#m-irr').textContent = '−11.18%';
        root.querySelector('#m-peak').textContent = '₹3.47 L';
        if (window.GaudyFX) {
          window.GaudyFX.showGTABanner('BUSTED!', 'COMBINED DOWNSIDE · KILL SWITCH · STOP & REDESIGN', { isBusted: true });
        }
      } else {
        root.querySelector('#m-npv').textContent = '₹2.77 L';
        root.querySelector('#m-irr').textContent = '31.24%';
        root.querySelector('#m-peak').textContent = '₹2.29 L';
        if (b === 2 && window.GaudyFX) window.GaudyFX.playKaChing();
      }
    }
  },

  // 15 (Orig 33–34 — Infinite MISSION PASSED loop on Beat 1)
  {
    mood: 4,
    ch: '15 · ROADMAP & VERDICT (ORIG 33–34)',
    tags: 'roadmap risk gates approve pilot 2.10 2.29 3.42 3.47 mission passed',
    beats: 2,
    title: 'ROADMAP · RISKS · APPROVE STAGED PILOT',
    sub: 'Press → to lock the 6 launch gates & trigger MISSION PASSED (infinite victory audio + confetti).',
    render() {
      return `
        <div class="beat g-split">
          <div class="card-dark">
            <h3>Timeline, Risks &amp; Exposure</h3>
            <ul>
              <li><strong>Milestones:</strong> Pre-launch safety → M1–3 trials (15 accts, ≥80% sat) → M4–6 repeats (35 accts, ≥50% reorder, ≥25% CM) → M7–12 120k pcs (65 accts, +10 pts awareness) → Yr 2+ capacity &amp; ref forecast.</li>
              <li><strong>Risks:</strong> Stop batch on safety/leak fail; rework if reorder &lt;50%; pause SKU &lt;25% margin; contract capacity &lt;432k; track cash &amp; real displacement.</li>
              <li><strong>Funding caps:</strong> ₹2.10L initial · ₹2.29L base peak · ₹3.42L severe Y1 · ₹3.47L 7-yr combined peak.</li>
            </ul>
          </div>
          <div class="card-dark">
            <h3>6 Non-Negotiable Launch Gates</h3>
            <ul>
              <li><strong>1. Safety &amp; hold:</strong> Validated food safety &amp; leak resistance.</li>
              <li><strong>2. Sensory:</strong> ≥80% taste/acceptance score.</li>
              <li><strong>3. Yield:</strong> ≥90% good batch yield.</li>
              <li><strong>4. Margin:</strong> ≥25% contribution after channel costs.</li>
              <li><strong>5. Reorder:</strong> ≥50% eligible 90-day B2B repeat.</li>
              <li><strong>6. Delivery:</strong> ≥95% on-time, in-full fulfilment.</li>
            </ul>
          </div>
        </div>
        <div class="beat guardrail-strip">
          <strong>Decision:</strong> Approve staged Frost–Crunch B2B pilot (not a factory); Sip &amp; Home packs stay gated until safety &amp; margin proof.
        </div>
      `;
    },
    onBeat(b) {
      if (b === 1 && window.GaudyFX) {
        window.GaudyFX.showGTABanner(
          'MISSION PASSED!',
          '₹2.10L STAGED FROST–CRUNCH PILOT APPROVED · 31.24% IRR',
          { infiniteLoop: true }
        );
      }
    }
  },

  // 16 (Orig 35)
  {
    mood: 0,
    ch: '16 · REFERENCES & LIMITS (ORIG 35)',
    tags: 'references bibliography gourville moon greyser rust keller aaker boundaries',
    beats: 2,
    title: 'REFERENCES & EVIDENCE BOUNDARIES',
    sub: 'Full academic bibliography, official sources & explicit boundaries behind every claim.',
    render() {
      return `
        <div class="beat g-2">
          <div class="card-dark">
            <h3>Academic &amp; Strategic Readings</h3>
            <ul>
              <li><strong>HBR &amp; Strategy:</strong> Gourville (2006), Moon (2005), Greyser &amp; Urde (2019), Rust, Zeithaml &amp; Lemon (2004), Ansoff (1957), Porter (1980/2008), Kim &amp; Mauborgne (2004/2005), Dawar &amp; Bagga (2015).</li>
              <li><strong>Brand, Innovation &amp; Adoption:</strong> Aaker (1991/1997), Aaker &amp; Joachimsthaler (2000), Keller (2001/2013), Kapferer (2012), Rogers (2003), Moore (1991), Sawhney et al. (2006), Cooper (1990), Osterwalder et al. (2014), Berry (2000), Ginsberg &amp; Bloom (2004), Y&amp;R BAV.</li>
            </ul>
          </div>
          <div class="card-dark">
            <h3>Sources &amp; Evidence Boundaries</h3>
            <ul>
              <li><strong>Data &amp; Law:</strong> Topnotch, Edco, Ecosphere, Spell, IndiaMART, IBEF, UNEP, PIB (24 Jul 2023), MoSPI ASUSE 2023–24 (Div. 56), Income Tax LLP AY 2026–27.</li>
              <li><strong>Primary &amp; Limits:</strong> Survey n=95 (convenience, 88 aged 18–34), Sweet Haven &amp; Table 33 interviews, Amul &amp; Nescafé talks. No verified local census, factory quote, physical prototype or full LCA yet — financials are conditional scenarios.</li>
            </ul>
          </div>
        </div>
      `;
    }
  }
];

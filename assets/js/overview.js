/* ==========================================================================
   Arithmo-Edge · AI Core — Root Overview Interactive Controller
   Vanilla JS state for Hero Router, 42-Engine Matrix, Canonical 100-Tier
   ELO Simulator, QPRT-4 Hard-Lock Guard, and FAQ Accordion
   ========================================================================== */

(function () {
  'use strict';

  const HERO_PRESETS = {
    socratic: {
      latency: '<380ms',
      cost: '1x Token',
      activeNodes: ['input', 'tier1', 'sympy'],
      nodeStates: {
        input: 'Socratic Prompt',
        tier1: '100% Verified',
        tier2: 'Standby',
        sympy: 'VERIFIED_EXACT'
      },
      trace: 'Route: Client -> Cloudflare Worker -> Gemini Flash/Pro (1x) + Groq Ensurance (100% cross-check) -> NumPy/SymPy Sandbox exit VERIFIED_EXACT.'
    },
    olympiad: {
      latency: '1.4s',
      cost: '2x Hybrid',
      activeNodes: ['input', 'tier1', 'tier2', 'sympy'],
      nodeStates: {
        input: 'Olympiad Lemma',
        tier1: 'Triage Pass',
        tier2: 'Qwen-Math 2x',
        sympy: 'VERIFIED_EXACT'
      },
      trace: 'Route: Client -> Gemini + Groq triage -> Qwen-Math Specialist (2x Hybrid) -> NumPy/SymPy isolated proof verification exit VERIFIED_EXACT.'
    },
    fallback: {
      latency: '2.1s',
      cost: '2x Hybrid',
      activeNodes: ['input', 'tier1', 'tier2', 'sympy'],
      nodeStates: {
        input: '3000+ ELO Proof',
        tier1: 'Escalated',
        tier2: 'Claude [Upcoming]',
        sympy: 'VERIFIED_EXACT'
      },
      trace: 'Route: Client -> Gemini + Groq escalation -> Qwen-Math + Claude Frontier Fallback [Upcoming] -> SymPy boundary check VERIFIED_EXACT.'
    },
    bigint: {
      latency: '0ms Client',
      cost: '0x Free',
      activeNodes: ['input', 'sympy'],
      nodeStates: {
        input: '64-bit Prime Check',
        tier1: 'Bypassed',
        tier2: 'Bypassed',
        sympy: 'Client BigInt OK'
      },
      trace: 'Route: Zero-Token Client BigInt Offload (Miller-Rabin + Pollard Rho executed locally in browser; 0 cloud tokens consumed).'
    }
  };

  const CLUSTERS = {
    mentors: {
      title: '01 · Personal & Guild Mentors (2 Engines)',
      subsite: 'Subsites #8 & #9',
      href: './engines/#cluster-mentors',
      role: 'Delivers Socratic upsolving guidance via Arithmo Personal AI (Subsite #8) and cohort-wide academy mentoring via Arithmo Guild AI (Subsite #9) with @user-academy dual-handle routing and strict T-0 live contest lockout.',
      engines: ['01. Arithmo Personal AI (Subsite #8)', '02. Arithmo Guild AI (Subsite #9)']
    },
    foundation: {
      title: '02 · Hybrid Foundation Tiers (2 Core Tiers)',
      subsite: 'Multi-LLM + SymPy',
      href: './engines/#cluster-foundation',
      role: 'Routes Easy/Socratic prompts through Gemini (Pro & Flash) + Groq 100% verification ensurance (1x), escalating harder Olympiad proofs to Qwen-Math (2x), Claude Frontier Fallback [Upcoming], and the isolated NumPy/SymPy symbolic sandbox.',
      engines: [
        '03. Gemini (Pro & Flash) + Groq (Tier 1 · 1x)',
        '04. Qwen-Math + Claude Fallback [Upcoming] + NumPy/SymPy (Tier 2 · 2x)'
      ]
    },
    qprt4: {
      title: '03 · QPRT-4 Integrity Guardians (24 Engines)',
      subsite: 'Phase I–IV Governance',
      href: './engines/#cluster-qprt4',
      role: 'Continuous four-phase integrity governance covering plagiarism similarity gates (>75% AoPS block), deterministic proof bounds, keystroke telemetry, DDoS outage freezes, 0–7 proof grading, semantic token billing, and 14-point legal compliance.',
      engines: [
        '05. PlagioGuard', '06. AxiomCheck', '07. PulseWatcher', '08. NightWarden',
        '09. GridShield', '10. ChronoVault', '11. AppealTriage', '12. HonestyScore',
        '13. CollusionHunter', '14. ResellerShield', '15. BanAudit', '16. GuideCurator',
        '17. SuggestionMiner', '18. BlogScout', '19. ForumModerator', '20. ProofGrader',
        '21. TagArchitect', '22. AcademyKYB', '23. BatchRadar', '24. TokenMeter',
        '25. WalletLedger', '26. ShadowBot', '27. HQStrategist', '28. ComplianceGuard AI'
      ]
    },
    forge: {
      title: '04 · Question-Forge & Anti-LLM (12 Engines)',
      subsite: 'Schema v1.2 · Subsite #10',
      href: './engines/#cluster-forge',
      role: 'Synthesizes original Olympiad problems via Read-Only GitHub PAT & Cloudflare Worker 5x4 Schema v1.2 vaults, fusing lemmas, injecting anti-LLM structural traps, and verifying every item with SymPyVeritas Total + 1 audits.',
      engines: [
        '29. GoldenVault Miner', '30. ArchiveSynthesizer', '31. TheoremFusion', '32. AdversarialRedTeam AI',
        '33. IntuitionForge AI', '34. LogicMutator', '35. TrapWeaver', '36. SymPyVeritas',
        '37. DifficultyCalibrator', '38. QuantumShuffler', '39. TelemetryReshaper', '40. WeaknessTargetedGen AI'
      ]
    },
    alert: {
      title: '05 · Psychological Deterrence Agent (1 Engine)',
      subsite: 'AES-256-GCM Soft-Pinch',
      href: './engines/#cluster-alert',
      role: 'Issues encrypted, blinded Soft-Pinch deterrence alerts without exposing raw detection heuristics: SP-409 (4.8s Gaze Drift), SP-412 (LaTeX Entropy Paste Burst), and SP-418 (3-Axis Audio Trap).',
      engines: ['41. Arithmo Alert AI (SP-409 · SP-412 · SP-418)']
    },
    headquarters: {
      title: '06 · Supreme Command Overlord (1 Engine)',
      subsite: 'Subsite #12 · 750+ / 1000+ ELO',
      href: './engines/#cluster-headquarters',
      role: 'Executes Mon–Sun contest cadence telemetry, 11-Flag tribunal escalations, and Total + 1 audits. Strictly gated to 750+ Chief Arbiters and 1000+ Prime Sovereigns.',
      engines: ['42. Headquarters AI (Subsite #12 Overlord)']
    }
  };

  /**
   * Canonical 5-Arena × 12-Tier ELO Lookup Table (60 Core Arena Titles)
   * Band thresholds: 0-499, 500-899, 900-1199, 1200-1399, 1400-1599,
   * 1600-1799, 1800-1999, 2000-2199, 2200-2399, 2400-2699, 2700-2999, 3000+
   */
  const ARENA_THRESHOLDS = [
    { min: 3000, band: '3000+' },
    { min: 2700, band: '2700–2999' },
    { min: 2400, band: '2400–2699' },
    { min: 2200, band: '2200–2399' },
    { min: 2000, band: '2000–2199' },
    { min: 1800, band: '1800–1999' },
    { min: 1600, band: '1600–1799' },
    { min: 1400, band: '1400–1599' },
    { min: 1200, band: '1200–1399' },
    { min: 900, band: '900–1199' },
    { min: 500, band: '500–899' },
    { min: 0, band: '0–499' }
  ];

  const ARENA_TITLES = {
    'Number Theory': [
      'Arithmetic Singularity',
      'Riemann Transcendentalist',
      'Dirichlet Archon',
      'Gaussian Overlord',
      'Eulerian Sentinel',
      'Diophantine Vector',
      'Congruence Strategist',
      'Modular Operator',
      'Divisor Vanguard',
      'Sieve Scout',
      'Composite Apprentice',
      'Foundry Initiate'
    ],
    'Algebra': [
      'Algebraic Singularity',
      'Abelian Transcendent',
      'Galois Archon',
      'Vieta Overlord',
      'Cauchy-Schwarz Sentinel',
      'Functional Vector',
      'Recurrence Strategist',
      'Inequality Operator',
      'Polynomial Vanguard',
      'Quadratic Scout',
      'Linear Apprentice',
      'Variable Initiate'
    ],
    'Geometry': [
      'Geometric Singularity',
      'Riemannian Transcendent',
      'Projective Archon',
      'Barycentric Overlord',
      'Inversion Sentinel',
      'Homothety Vector',
      'Radical Axis Strategist',
      'Cyclic Operator',
      'Cevian Vanguard',
      'Chord Scout',
      'Angle Apprentice',
      'Euclidean Initiate'
    ],
    'Combinatorics': [
      'Combinatorial Singularity',
      'Turán Transcendent',
      'Ergodic Archon',
      'Ramsey Overlord',
      'Generating Sentinel',
      'Graph Vector',
      'Extremal Strategist',
      'Invariant Operator',
      'Pigeonhole Vanguard',
      'Binomial Scout',
      'Factorial Apprentice',
      'Counting Initiate'
    ],
    'Mixed Olympiad': [
      'Omni-Olympiad Singularity',
      'Hilbertian Transcendent',
      'Archimedean Archon',
      'Polymathematical Overlord',
      'Paradox Sentinel',
      'Heuristic Vector',
      'Hybrid Strategist',
      'Synthesis Operator',
      'Theorem Vanguard',
      'Deduction Scout',
      'Axiom Apprentice',
      'Olympiad Initiate'
    ]
  };

  /**
   * Track #16 Overall All-Rounder (10 Canonical Tiers)
   */
  const OVERALL_TRACK_16 = [
    { min: 3000, title: 'Absolute Continuum', band: '3000+' },
    { min: 2700, title: 'Langlands Unifier', band: '2700–2999' },
    { min: 2400, title: 'Gödelian Sovereign', band: '2400–2699' },
    { min: 2100, title: 'Hilbertian Architect', band: '2100–2399' },
    { min: 1800, title: 'Isomorphic Polymath', band: '1800–2099' },
    { min: 1500, title: 'Forge Conjecturist', band: '1500–1799' },
    { min: 1200, title: 'Corollary Arbiter', band: '1200–1499' },
    { min: 900, title: 'Lemma Synthesizer', band: '900–1199' },
    { min: 600, title: 'Axiomatic Postulant', band: '600–899' },
    { min: 0, title: 'Null-Set Neophyte', band: '0–599' }
  ];

  function resolveCanonicalArenaRank(domain, elo) {
    const arenaKey = domain === 'Proof Grading' ? 'Mixed Olympiad' : domain;
    const titles = ARENA_TITLES[arenaKey] || ARENA_TITLES['Number Theory'];
    const idx = ARENA_THRESHOLDS.findIndex((t) => elo >= t.min);
    const safeIdx = idx === -1 ? titles.length - 1 : idx;
    return {
      arena: arenaKey,
      title: titles[safeIdx],
      band: ARENA_THRESHOLDS[safeIdx].band
    };
  }

  function resolveOverallRank(elo) {
    return OVERALL_TRACK_16.find((t) => elo >= t.min) || OVERALL_TRACK_16[OVERALL_TRACK_16.length - 1];
  }

  function initHeroRouter() {
    const presetBtns = Array.from(document.querySelectorAll('[data-hero-preset]'));
    const latencyEl = document.getElementById('hero-router-latency');
    const costEl = document.getElementById('hero-router-cost');
    const traceEl = document.getElementById('hero-router-trace');
    const nodes = Array.from(document.querySelectorAll('[data-pipe-node]'));

    if (!presetBtns.length) return;

    function applyPreset(key) {
      const cfg = HERO_PRESETS[key] || HERO_PRESETS.socratic;
      presetBtns.forEach((btn) => {
        const active = btn.getAttribute('data-hero-preset') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (latencyEl) latencyEl.textContent = cfg.latency;
      if (costEl) costEl.textContent = cfg.cost;
      if (traceEl) traceEl.textContent = cfg.trace;

      nodes.forEach((node) => {
        const id = node.getAttribute('data-pipe-node');
        const active = cfg.activeNodes.includes(id);
        node.classList.toggle('is-active', active);
        const stateEl = node.querySelector('[data-node-state]');
        if (stateEl && cfg.nodeStates[id]) {
          stateEl.textContent = cfg.nodeStates[id];
        }
      });
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyPreset(btn.getAttribute('data-hero-preset'));
      });
    });

    applyPreset('socratic');
  }

  function initArchitectureMatrix() {
    const cards = Array.from(document.querySelectorAll('[data-cluster-id]'));
    const titleEl = document.getElementById('cluster-detail-title');
    const subsiteEl = document.getElementById('cluster-detail-subsite');
    const roleEl = document.getElementById('cluster-detail-role');
    const chipsEl = document.getElementById('cluster-detail-chips');
    const linkEl = document.getElementById('cluster-detail-link');

    if (!cards.length) return;

    function selectCluster(id) {
      const data = CLUSTERS[id] || CLUSTERS.mentors;
      cards.forEach((card) => {
        const isSel = card.getAttribute('data-cluster-id') === id;
        card.classList.toggle('is-selected', isSel);
        card.setAttribute('aria-pressed', isSel ? 'true' : 'false');
      });

      if (titleEl) titleEl.textContent = data.title;
      if (subsiteEl) subsiteEl.textContent = data.subsite;
      if (roleEl) roleEl.textContent = data.role;
      if (linkEl) linkEl.setAttribute('href', data.href);
      if (chipsEl) {
        chipsEl.innerHTML = data.engines
          .map((name) => `<span class="ae-engine-chip">${name}</span>`)
          .join('');
      }
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        selectCluster(card.getAttribute('data-cluster-id'));
      });
    });

    selectCluster('qprt4');
  }

  function initEloSimulator() {
    const slider = document.getElementById('sim-elo-slider');
    const eloReadout = document.getElementById('sim-elo-readout');
    const overallReadout = document.getElementById('sim-overall-readout');
    const domainBtns = Array.from(document.querySelectorAll('[data-sim-domain]'));
    const modeBtns = Array.from(document.querySelectorAll('[data-sim-mode]'));
    const pathNodes = Array.from(document.querySelectorAll('[data-sim-node]'));
    const jsonEl = document.getElementById('sim-telemetry-json');

    if (!slider || !jsonEl) return;

    let currentDomain = 'Number Theory';
    let currentMode = 'hybrid';

    function updateSimulation() {
      const elo = Number(slider.value);
      const arenaInfo = resolveCanonicalArenaRank(currentDomain, elo);
      const overallInfo = resolveOverallRank(elo);

      if (eloReadout) {
        eloReadout.textContent = `${elo >= 3200 ? '3200+' : elo} ELO · ${arenaInfo.title}`;
      }

      if (overallReadout) {
        overallReadout.textContent = `Track #16 Overall All-Rounder: ${overallInfo.title} (${overallInfo.band}) · Formula: 0.70 × Expert + 0.30 × General`;
      }

      const active = new Set(['sympy']);
      const usesBigInt = currentDomain === 'Number Theory' && elo <= 1350;

      if (usesBigInt) {
        active.add('bigint');
      }

      if (!usesBigInt || currentMode === 'hybrid') {
        active.add('gemini');
        active.add('groq');
      }

      if (currentMode === 'hybrid' || elo >= 1600 || currentDomain === 'Proof Grading') {
        active.add('qwen');
      }

      if (elo >= 2400 && currentMode === 'hybrid') {
        active.add('claude');
      }

      pathNodes.forEach((el) => {
        const key = el.getAttribute('data-sim-node');
        el.classList.toggle('is-on', active.has(key));
      });

      const tokenMultiplier = usesBigInt && currentMode === 'general'
        ? '0x (Client BigInt Offload)'
        : active.has('qwen')
          ? '2x (Hybrid Proof Escalation)'
          : '1x (General Socratic)';

      const payload = {
        edge_proxy: 'cloudflare-worker-qprt4-v1.2',
        auth_token: 'firebase_jwt_verified_zero_raw_keys',
        elo_target: elo >= 3200 ? '3200+' : elo,
        domain: currentDomain,
        arena_rank: `${arenaInfo.title} (${arenaInfo.band})`,
        track_16_overall_rank: `${overallInfo.title} (${overallInfo.band})`,
        weighted_arena_formula: '0.70 * Expert + 0.30 * General',
        billing_mode: currentMode === 'hybrid' ? 'Hybrid 2x' : 'General 1x',
        token_multiplier: tokenMultiplier,
        active_pipeline: [
          active.has('bigint') ? 'Client BigInt (Miller-Rabin / Pollard Rho)' : null,
          active.has('gemini') ? 'Gemini Pro & Flash (Tier 1)' : null,
          active.has('groq') ? 'Groq 100% Ensurance Cross-Check' : null,
          active.has('qwen') ? 'Qwen-Math Specialist (Tier 2)' : null,
          active.has('claude') ? 'Claude Frontier Fallback [Upcoming]' : null,
          'NumPy + SymPy Isolated Sandbox'
        ].filter(Boolean),
        sympy_status: 'VERIFIED_EXACT',
        pii_scrub_ttl: '24h_zero_pii_jsonl'
      };

      jsonEl.textContent = JSON.stringify(payload, null, 2);
    }

    slider.addEventListener('input', updateSimulation);

    domainBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentDomain = btn.getAttribute('data-sim-domain') || 'Number Theory';
        domainBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        updateSimulation();
      });
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentMode = btn.getAttribute('data-sim-mode') || 'hybrid';
        modeBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        updateSimulation();
      });
    });

    updateSimulation();
  }

  function initContestHardLock() {
    const btns = Array.from(document.querySelectorAll('[data-lock-mode]'));
    const card = document.getElementById('qprt-lock-card');
    const statusSubsite8 = document.getElementById('lock-subsite-8');
    const statusSubsite9 = document.getElementById('lock-subsite-9');
    const statusAudit = document.getElementById('lock-audit-window');

    if (!btns.length || !card) return;

    function setMode(mode) {
      const isContest = mode === 'contest';
      card.classList.toggle('is-locked', isContest);

      btns.forEach((btn) => {
        const active = btn.getAttribute('data-lock-mode') === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (statusSubsite8) {
        statusSubsite8.textContent = isContest
          ? 'HTTP 423 LOCKED · Subsite #8 (Arithmo Personal AI) severed by Cloudflare JWT T-0 middleware.'
          : 'ACTIVE · Socratic hints, upsolving telemetry & AES-256 Soft-Pinch monitoring enabled.';
      }

      if (statusSubsite9) {
        statusSubsite9.textContent = isContest
          ? 'HTTP 423 LOCKED · Subsite #9 (Arithmo Guild AI) severed; 3-Strike Gen / 5-Strike Exp guard active.'
          : 'ACTIVE · Cohort Edu Labs, Batch Radar & Dual-Handle @user-academy routing available.';
      }

      if (statusAudit) {
        statusAudit.textContent = isContest
          ? 'LIVE GUARD · PlagioGuard (>75%), PulseWatcher (30s leak hot-swap) & ChronoVault SHA-256 locks running; T+12h Find the Flaw queued.'
          : 'POST-CONTEST T+12H · ProofGrader (0–7 rubric) & Find the Flaw verification reports open for upsolving.';
      }
    }

    btns.forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.getAttribute('data-lock-mode')));
    });

    setMode('practice');
  }

  function initFaqAccordion() {
    const items = Array.from(document.querySelectorAll('.ae-faq-item'));
    items.forEach((item) => {
      const trigger = item.querySelector('.ae-faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });
  }

  function initOverview() {
    initHeroRouter();
    initArchitectureMatrix();
    initEloSimulator();
    initContestHardLock();
    initFaqAccordion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOverview);
  } else {
    initOverview();
  }
})();

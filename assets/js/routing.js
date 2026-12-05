/* ==========================================================================
   Arithmo-Edge · AI Core — Routing & Math Interactive Controller
   Powers 5-Tier Pipeline Stepper, Real Client BigInt Miller-Rabin &
   Brent-Pollard's Rho Calculator, Edge Wire Payload Toggle, & FAQ
   ========================================================================== */

(function () {
  'use strict';

  const SCENARIOS = {
    a: {
      badge: '850 · Composite Apprentice',
      prompt: 'Factorize N = 10^12 + 7 & check primality',
      activeTiers: ['bigint'],
      summary: 'Client BigInt Offload · 0 Tokens · 4ms Local',
      logs: [
        '[0.0ms] Client BigInt Offload intercepted integer factorization query (N = 1000000000007).',
        '[0.4ms] Cloudflare Worker Proxy bypassed — 0 network calls, 0 raw API keys, 0 Semantic Tokens deducted.',
        '[1.8ms] Deterministic Miller-Rabin (64-bit bases) returned COMPOSITE.',
        '[3.9ms] Brent-Pollard Rho split factor tree -> 7 × 7 × 13 × 15698587121.',
        '[4.0ms] Verdict rendered locally in browser DOM (VERIFIED_EXACT).'
      ]
    },
    b: {
      badge: '1150 · Quadratic Scout',
      prompt: 'Socratic hint for Vieta root-jumping setup',
      activeTiers: ['gemini', 'groq'],
      summary: 'Gemini Flash + Groq 100% Ensurance · 1x General Token · 340ms',
      logs: [
        '[18ms] Firebase Short-Lived JWT verified at Cloudflare Worker edge (contest_lock: false).',
        '[42ms] TokenMeter classified request as Socratic Hint -> 1x General Token reserved.',
        '[210ms] Gemini Flash generated non-spoiler step-1 Vieta symmetry prompt.',
        '[325ms] Groq Ultra-Fast Engine ran 100% Ensurance cross-check (no root-sign flip, no spoiler leak).',
        '[340ms] Response delivered under 380ms SLA; 24h Zero-PII JSONL scrub timer armed.'
      ]
    },
    c: {
      badge: '2100 · Eulerian Sentinel',
      prompt: 'Prove v_p(a^n - b^n) via Lifting the Exponent Lemma (LTE)',
      activeTiers: ['gemini', 'groq', 'qwen', 'sympy'],
      summary: 'Gemini Pro -> Qwen-Math Audit -> SymPy Verification · 2x Hybrid Token · 1.45s',
      logs: [
        '[22ms] Firebase JWT & T-0 contest embargo verified; ELO 2100 Number Theory triggers Hybrid 2x.',
        '[340ms] Gemini Pro + Groq drafted base case and odd prime divisibility hypothesis.',
        '[980ms] Escalated to Qwen-Math Specialist (2x) for p = 2 even-exponent exception branch.',
        '[1390ms] Isolated Python NumPy + SymPy Sandbox verified boundary conditions for v_2(a^n - b^n) and gcd(a, b, p).',
        '[1450ms] AxiomCheck exit status: VERIFIED_EXACT. Proof tree committed.'
      ]
    },
    d: {
      badge: '2850 · Hilbertian Transcendent',
      prompt: 'IMO Shortlist functional equation with pathological edge cases',
      activeTiers: ['gemini', 'groq', 'qwen', 'claude', 'sympy'],
      summary: 'Qwen-Math -> Claude Fallback [Upcoming] -> NumPy + SymPy Search · 2x Hybrid · 2.1s',
      logs: [
        '[24ms] Cloudflare Worker escalated 2850 ELO Functional Equation to Tier 2 Hybrid pipeline.',
        '[360ms] Gemini Pro + Groq flagged Cauchy-like non-continuous pathological domain branch.',
        '[1180ms] Qwen-Math produced primary involution proof; confidence delta triggered frontier fallback.',
        '[1740ms] Claude Frontier Fallback [Upcoming] resolved discontinuous Hamel-basis counterexample guard.',
        '[2100ms] NumPy + SymPy randomized symbolic sweep across 500 boundary points returned VERIFIED_EXACT.'
      ]
    },
    e: {
      badge: 'Post-Contest T+6h',
      prompt: 'Find the Flaw Drag-and-Drop LaTeX rubric grading (0–7 scale)',
      activeTiers: ['gemini', 'qwen', 'sympy'],
      summary: 'ProofGrader + Gemini + Qwen-Math + SymPyVeritas · Instant T+12h Verdict',
      logs: [
        '[15ms] Contest embargo lifted (T+6h upsolving window); ProofGrader (Engine #20) initialized.',
        '[290ms] Gemini Pro parsed student KaTeX submission into atomic lemma nodes.',
        '[880ms] Qwen-Math + SymPyVeritas tested each implication step on 0–7 IMO Olympiad rubric.',
        '[1120ms] Detected missing non-zero divisor guard at Step 4 (-2 rubric deduction -> 5/7 verdict).',
        '[1180ms] T+12h Find the Flaw evidence packet queued with zero-PII distillation.'
      ]
    }
  };

  function initPipelineStepper() {
    const scenarioBtns = Array.from(document.querySelectorAll('[data-scenario]'));
    const tierCards = Array.from(document.querySelectorAll('[data-stepper-tier]'));
    const summaryEl = document.getElementById('stepper-summary');
    const logsEl = document.getElementById('stepper-logs');

    if (!scenarioBtns.length || !logsEl) return;

    function selectScenario(key) {
      const cfg = SCENARIOS[key] || SCENARIOS.a;

      scenarioBtns.forEach((btn) => {
        const active = btn.getAttribute('data-scenario') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      tierCards.forEach((card) => {
        const tier = card.getAttribute('data-stepper-tier');
        card.classList.toggle('is-active', cfg.activeTiers.includes(tier));
      });

      if (summaryEl) summaryEl.textContent = cfg.summary;

      logsEl.innerHTML = cfg.logs
        .map((line) => `<div class="ae-log-line">${line}</div>`)
        .join('');
    }

    scenarioBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectScenario(btn.getAttribute('data-scenario'));
      });
    });

    selectScenario('c');
  }

  /* ========================================================================
     Real In-Browser BigInt Miller-Rabin & Brent-Pollard's Rho Calculator
     ======================================================================== */
  function modPow(base, exp, mod) {
    let res = 1n;
    let b = ((base % mod) + mod) % mod;
    let e = exp;
    while (e > 0n) {
      if (e & 1n) res = (res * b) % mod;
      b = (b * b) % mod;
      e >>= 1n;
    }
    return res;
  }

  function gcd(a, b) {
    let x = a < 0n ? -a : a;
    let y = b < 0n ? -b : b;
    while (y !== 0n) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x;
  }

  function isPrimeBigInt(n) {
    if (n < 2n) return false;
    const smallPrimes = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];
    for (const p of smallPrimes) {
      if (n === p) return true;
      if (n % p === 0n) return false;
    }

    let d = n - 1n;
    let s = 0n;
    while ((d & 1n) === 0n) {
      d >>= 1n;
      s += 1n;
    }

    // Deterministic for all 64-bit integers and up to 3.317e24
    const bases = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];
    for (const a of bases) {
      if (a >= n) break;
      let x = modPow(a, d, n);
      if (x === 1n || x === n - 1n) continue;
      let composite = true;
      for (let r = 1n; r < s; r += 1n) {
        x = (x * x) % n;
        if (x === n - 1n) {
          composite = false;
          break;
        }
      }
      if (composite) return false;
    }
    return true;
  }

  function pollardRho(n) {
    if (n % 2n === 0n) return 2n;
    if (n % 3n === 0n) return 3n;

    let c = 1n;
    while (c < n) {
      let x = 2n;
      let y = 2n;
      let d = 1n;
      let steps = 0;

      while (d === 1n && steps < 250000) {
        x = (modPow(x, 2n, n) + c) % n;
        y = (modPow(y, 2n, n) + c) % n;
        y = (modPow(y, 2n, n) + c) % n;
        d = gcd(x > y ? x - y : y - x, n);
        steps++;
      }

      if (d > 1n && d < n) return d;
      c += 1n;
    }
    return n;
  }

  function factorizeBigInt(n) {
    const factors = [];

    function recurse(val) {
      if (val <= 1n) return;
      if (isPrimeBigInt(val)) {
        factors.push(val);
        return;
      }
      const d = pollardRho(val);
      if (d === val) {
        factors.push(val);
        return;
      }
      recurse(d);
      recurse(val / d);
    }

    recurse(n);
    factors.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

    const grouped = new Map();
    for (const f of factors) {
      const k = f.toString();
      grouped.set(k, (grouped.get(k) || 0) + 1);
    }
    return {
      raw: factors,
      formatted: Array.from(grouped.entries())
        .map(([p, exp]) => (exp > 1 ? `${p}^${exp}` : p))
        .join(' × ')
    };
  }

  function initBigIntCalculator() {
    const inputEl = document.getElementById('bigint-input');
    const runBtn = document.getElementById('bigint-run-btn');
    const presetBtns = Array.from(document.querySelectorAll('[data-bigint-preset]'));
    const statusEl = document.getElementById('bigint-verdict');
    const factorsEl = document.getElementById('bigint-factors');
    const timingEl = document.getElementById('bigint-timing');
    const errorEl = document.getElementById('bigint-error');

    if (!inputEl || !runBtn || !statusEl || !factorsEl || !timingEl) return;

    function executeCalculation() {
      const raw = inputEl.value.trim().replace(/[\s,_]/g, '');
      if (errorEl) errorEl.textContent = '';

      if (!/^\d+$/.test(raw)) {
        if (errorEl) errorEl.textContent = 'Enter a positive integer (digits only, e.g. 1000000007).';
        return;
      }

      if (raw.length > 22) {
        if (errorEl) errorEl.textContent = 'Keep input <= 22 digits for instant sub-10ms browser factorization.';
        return;
      }

      const n = BigInt(raw);
      if (n < 2n) {
        if (errorEl) errorEl.textContent = 'Enter an integer >= 2.';
        return;
      }

      const t0 = performance.now();
      const prime = isPrimeBigInt(n);
      const factorResult = prime ? { raw: [n], formatted: n.toString() } : factorizeBigInt(n);
      const elapsed = Math.max(0.05, performance.now() - t0);

      statusEl.textContent = prime ? 'PRIME (Miller-Rabin Verified)' : 'COMPOSITE (Pollard Rho Split)';
      statusEl.style.color = prime ? 'var(--accent-emerald)' : 'var(--accent-cyan)';
      factorsEl.textContent = `${n.toString()} = ${factorResult.formatted}`;
      timingEl.textContent = `${elapsed.toFixed(2)} ms · 0 Server Tokens · Cloudflare Calls: 0`;
    }

    runBtn.addEventListener('click', executeCalculation);
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        executeCalculation();
      }
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        inputEl.value = btn.getAttribute('data-bigint-preset') || '1000000007';
        executeCalculation();
      });
    });

    executeCalculation();
  }

  function initWirePayloadToggle() {
    const toggleBtn = document.getElementById('wire-toggle-btn');
    const box = document.getElementById('wire-payload-box');
    const pre = document.getElementById('wire-payload-json');

    if (!toggleBtn || !box || !pre) return;

    const samplePayload = {
      request_meta: {
        endpoint: 'https://edge.arithmo-core.workers.dev/v1/infer',
        method: 'POST',
        headers: {
          Authorization: 'Bearer <short-lived-firebase-jwt>',
          'X-Contest-Lock-Guard': 'T-0_VERIFIED_OPEN',
          'X-Client-Key-Count': 0
        }
      },
      routing_context: {
        contest_lock: false,
        subsite: '#8 Arithmo Personal AI',
        selected_tier: 'Gemini Pro + Groq (100% Ensurance) -> Qwen-Math -> NumPy/SymPy',
        semantic_token_rule: {
          greeting_cost: 0,
          duplicate_clarify: -1,
          multi_query: '-N',
          hybrid_multiplier: '2x'
        }
      },
      sandbox_exit: {
        axiom_check: 'VERIFIED_EXACT',
        jsonl_pii_scrub: 'SCHEDULED_24H_TTL'
      }
    };

    pre.textContent = JSON.stringify(samplePayload, null, 2);

    toggleBtn.addEventListener('click', () => {
      const willShow = box.hasAttribute('hidden');
      if (willShow) {
        box.removeAttribute('hidden');
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.textContent = 'Hide Wire Payload';
      } else {
        box.setAttribute('hidden', '');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.textContent = 'Inspect Wire Payload';
      }
    });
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

  function initRoutingPage() {
    initPipelineStepper();
    initBigIntCalculator();
    initWirePayloadToggle();
    initFaqAccordion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRoutingPage);
  } else {
    initRoutingPage();
  }
})();

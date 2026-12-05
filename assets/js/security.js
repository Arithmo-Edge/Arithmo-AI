/* ==========================================================================
   Arithmo-Edge · AI Core — Security & Ops Controller (/security/)
   Zero-Copy Genome, PlagioGuard Gate, T-0 Hard-Lock & Breach Simulator,
   and AES-256-GCM Soft-Pinch Console
   ========================================================================== */

(function () {
  'use strict';

  const TRADITIONS = {
    BdMO: {
      name: 'BdMO · Bangladesh Mathematical Olympiad Motif Extraction',
      arena: 'Number Theory & Combinatorics · Schema v1.2 Seed',
      nodes: [
        'Parity Invariant',
        'Modular Descent mod 4 / mod 8',
        'Square-Free Remainder Bounding',
        'SymPyVeritas Exact Key'
      ],
      synthesis: 'ArchiveSynthesizer extracts the recursive parity-descent invariant without retaining original BdMO problem narrative, names, or numeric constants.',
      discarded: 'Discarded Zero-Copy Inputs: Original story framing, Bangla/English phrasing, and historical numeric parameters.'
    },
    IMO: {
      name: 'IMO · International Mathematical Olympiad Motif Extraction',
      arena: 'Algebra & Geometry · High-ELO 2400–3000+ Tier',
      nodes: [
        'LTE Valuation v_p(a^n - b^n)',
        'Multiplicative Order mod p',
        'Degenerate p = 2 Guard',
        'Upper-Bound Inequality Closure'
      ],
      synthesis: 'TheoremFusion isolates multiplicative order transitions and p = 2 branch requirements, recomposing fresh multi-domain lemmas with TrapWeaver.',
      discarded: 'Discarded Zero-Copy Inputs: Published IMO shortlist prose, year tags inside student prompts, and textbook figure labels.'
    },
    APMO: {
      name: 'APMO · Asian Pacific Mathematical Olympiad Motif Extraction',
      arena: 'Functional Equations & Inequalities · ELO 1800–2700',
      nodes: [
        'Cauchy Point Substitution',
        'Injectivity / Surjectivity Branch',
        'Monotonicity Squeeze',
        'Pathological Solution Check'
      ],
      synthesis: 'Extracts symbolic substitution dependency DAGs so Qwen-Math and SymPy test pathological constant or piecewise branches independently.',
      discarded: 'Discarded Zero-Copy Inputs: Verbatim functional prompt text and regional competition headers.'
    },
    Putnam: {
      name: 'Putnam · North American Collegiate Motif Extraction',
      arena: 'Mixed Olympiad & Polynomial Invariants · ELO 2200+',
      nodes: [
        'Characteristic Polynomial Shift',
        'Generating Function Convolution',
        'Eigenvalue Determinant Bound',
        'Constructive Bijection'
      ],
      synthesis: 'Distills algebraic linear-operator transformations and bijective mappings into parametric Question-Forge AST templates.',
      discarded: 'Discarded Zero-Copy Inputs: Source university archive copy, exam session identifiers, and published commentary.'
    },
    RMM: {
      name: 'RMM · Romanian Master of Mathematics Motif Extraction',
      arena: 'Hardest Tier · 2700–3000+ Singularity Proof Synthesis',
      nodes: [
        'Projective Cross-Ratio',
        'Harmonic Bundle Invariance',
        'Radical Axis Coaxality',
        'GeoGebra Coordinate Check'
      ],
      synthesis: 'Converts classical synthetic projective geometry invariants into coordinate-verified SymPy/GeoGebra dependency trees resistant to LLM shortcuts.',
      discarded: 'Discarded Zero-Copy Inputs: Verbatim RMM diagram descriptions and author phrasing.'
    },
    BMO: {
      name: 'BMO · British Mathematical Olympiad Motif Extraction',
      arena: 'Number Theory & Graph Combinatorics · ELO 1400–2400',
      nodes: [
        'Pigeonhole Cycle Partition',
        'Coloring Parity Ledger',
        'Extremal Vertex Removal',
        'AxiomCheck Boundary Sweep'
      ],
      synthesis: 'Captures pure extremal graph induction skeletons and strips concrete puzzle wrappers prior to QuantumShuffler randomization.',
      discarded: 'Discarded Zero-Copy Inputs: Original UKMT/BMO problem text, character names, and sample walkthrough text.'
    }
  };

  const SOFT_PINCH_CODES = {
    'SP-409': {
      code: 'SP-409',
      title: 'Module 7 Gaze Drift (4.8s Off-Canvas)',
      trigger: 'Local WebGPU / optical gaze tracker detected 4.8s continuous off-canvas eye fixation.',
      nudge: 'Arithmo Personal AI Advisory: "Looks like your gaze drifted off the canvas for a moment. Need to stretch or switch to scratchpad mode? Keep your eyes on the workspace—no points were deducted."',
      cipherHex: '8f3c91a4d0e72b6f19c8a472e10b9931f0a5c28d4b7e',
      tag: 'b19a4f88e2017c3d'
    },
    'SP-412': {
      code: 'SP-412',
      title: 'LaTeX Entropy Spike (External Paste Burst)',
      trigger: 'Instantaneous 420-character structured KaTeX block entered within 45ms clipboard event.',
      nudge: 'Arithmo Personal AI Advisory: "Heads up: typing your derivation step by step helps avoid accidental multi-line formatting flags. Remember external copy-paste is locked during rated windows."',
      cipherHex: 'c42d70b91e54a883f2019c6b7e34d118a0f9e732c51a',
      tag: '9d02e7a15c4481fb'
    },
    'SP-418': {
      code: 'SP-418',
      title: '3-Axis Audio Trap (Multi-Voice Detection)',
      trigger: 'Local browser mic spectral classifier detected dual human speech harmonics across 3 frequency bands (processed 100% locally, zero raw audio uploaded).',
      nudge: 'Arithmo Personal AI Advisory: "Background conversation detected near your desk. Please confirm quiet solo testing conditions so your session stays cleanly verified."',
      cipherHex: '5a71f93c02b8e441d67c8093f1a24e8d9c0b3374e218',
      tag: '4e68c1129a77d05e'
    }
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initSecurityPage() {
    // ----------------------------------------------------------------------
    // Section 2: Zero-Copy Genome & PlagioGuard >75% Gate Simulator
    // ----------------------------------------------------------------------
    const tradTabs = Array.from(document.querySelectorAll('[data-tradition]'));
    const tradTitleEl = document.getElementById('trad-title');
    const tradArenaEl = document.getElementById('trad-arena');
    const tradChainEl = document.getElementById('trad-dag-chain');
    const tradSynthEl = document.getElementById('trad-synthesis');
    const tradDiscardEl = document.getElementById('trad-discarded');

    function renderTradition(key) {
      const data = TRADITIONS[key] || TRADITIONS.BdMO;
      tradTabs.forEach((btn) => {
        const active = btn.getAttribute('data-tradition') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (tradTitleEl) tradTitleEl.textContent = data.name;
      if (tradArenaEl) tradArenaEl.textContent = data.arena;
      if (tradSynthEl) tradSynthEl.textContent = data.synthesis;
      if (tradDiscardEl) tradDiscardEl.textContent = data.discarded;
      if (tradChainEl) {
        tradChainEl.innerHTML = data.nodes
          .map((node, i) => {
            const arrow = i < data.nodes.length - 1 ? '<span class="ae-dag-arrow" aria-hidden="true">-&gt;</span>' : '';
            return `<span class="ae-dag-node">${escapeHtml(node)}</span>${arrow}`;
          })
          .join('');
      }
    }

    tradTabs.forEach((btn) => {
      btn.addEventListener('click', () => renderTradition(btn.getAttribute('data-tradition')));
    });
    renderTradition('BdMO');

    // PlagioGuard Slider (10% - 95%)
    const plagioSlider = document.getElementById('plagio-slider');
    const plagioReadout = document.getElementById('plagio-readout');
    const plagioBox = document.getElementById('plagio-verdict-box');
    const plagioStatus = document.getElementById('plagio-verdict-status');
    const plagioDetail = document.getElementById('plagio-verdict-detail');

    function updatePlagioGate() {
      if (!plagioSlider) return;
      const pct = Number(plagioSlider.value);
      const isBlocked = pct > 75;

      if (plagioReadout) plagioReadout.textContent = `${pct}% Lexical & AST Similarity`;
      if (plagioBox) {
        plagioBox.classList.toggle('is-pass', !isBlocked);
        plagioBox.classList.toggle('is-blocked', isBlocked);
      }
      if (plagioStatus) {
        plagioStatus.textContent = isBlocked
          ? `BLOCKED (>75% AoPS/Corpus Contamination)`
          : `PASS (<75% Threshold Clear)`;
        plagioStatus.style.color = isBlocked ? 'var(--accent-red)' : 'var(--accent-emerald)';
      }
      if (plagioDetail) {
        plagioDetail.textContent = isBlocked
          ? `PlagioGuard halted release at ${pct}% (>75% ceiling). Route back to ArchiveSynthesizer + TrapWeaver for structural novelty regeneration.`
          : `Measured overlap of ${pct}% is safely below the 75% historical AoPS block gate. Cleared for SymPyVeritas Total + 1 verification.`;
      }
    }

    if (plagioSlider) {
      plagioSlider.addEventListener('input', updatePlagioGate);
      updatePlagioGate();
    }

    // ----------------------------------------------------------------------
    // Section 3: Contest T-0 Hard-Lock & Interactive Breach Simulator
    // ----------------------------------------------------------------------
    const edgeModeBtns = Array.from(document.querySelectorAll('[data-edge-mode]'));
    const edgeTargetBtns = Array.from(document.querySelectorAll('[data-edge-target]'));
    const edgeStatusBadge = document.getElementById('edge-http-badge');
    const edgeJsonBox = document.getElementById('edge-lock-json');

    let edgeMode = 'live';
    let edgeTarget = 'personal';

    function updateEdgeCutoff() {
      edgeModeBtns.forEach((b) => {
        const on = b.getAttribute('data-edge-mode') === edgeMode;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      edgeTargetBtns.forEach((b) => {
        const on = b.getAttribute('data-edge-target') === edgeTarget;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      const isLive = edgeMode === 'live';
      const subsite = edgeTarget === 'personal' ? 'Subsite #8 (Arithmo Personal AI)' : 'Subsite #9 (Arithmo Guild AI)';
      const endpoint = edgeTarget === 'personal' ? '/api/v1/mentor/personal' : '/api/v1/mentor/guild';

      if (edgeStatusBadge) {
        edgeStatusBadge.textContent = isLive ? 'HTTP 403 CONTEST_LOCK_ACTIVE' : 'HTTP 200 PRACTICE_ACTIVE';
        edgeStatusBadge.style.color = isLive ? 'var(--accent-amber)' : 'var(--accent-emerald)';
      }

      if (edgeJsonBox) {
        const payload = isLive
          ? {
              http_status: 403,
              error: 'CONTEST_LOCK_ACTIVE',
              blocked_service: subsite,
              endpoint: endpoint,
              firebase_jwt_claim: { contest_lock: true, round_phase: 'PHASE_II_LIVE_T0' },
              cloudflare_worker: 'qprt4-edge-lockout-v1.2',
              tokens_charged: 0,
              message: 'Live rated contest window active. Socratic mentorship severed until T+00:01 post-contest.'
            }
          : {
              http_status: 200,
              status: 'PRACTICE_UPSOLVING_ACTIVE',
              active_service: subsite,
              endpoint: endpoint,
              firebase_jwt_claim: { contest_lock: false, round_phase: 'UPSOLVING_WINDOW' },
              model_router: 'gemini-pro-flash + groq-100%-ensurance -> sympy',
              token_meter: '1x General (0 tokens greeting)'
            };
        edgeJsonBox.textContent = JSON.stringify(payload, null, 2);
      }
    }

    edgeModeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        edgeMode = b.getAttribute('data-edge-mode') || 'live';
        updateEdgeCutoff();
      });
    });

    edgeTargetBtns.forEach((b) => {
      b.addEventListener('click', () => {
        edgeTarget = b.getAttribute('data-edge-target') || 'personal';
        updateEdgeCutoff();
      });
    });
    updateEdgeCutoff();

    // Part B: 3-Strike General vs 5-Strike Expert Breach Simulator
    const strikeModeBtns = Array.from(document.querySelectorAll('[data-strike-track]'));
    const breachBtns = Array.from(document.querySelectorAll('[data-breach-action]'));
    const photoPauseBtn = document.getElementById('breach-photo-pause');
    const breachResetBtn = document.getElementById('breach-reset-btn');
    const strikePips = Array.from(document.querySelectorAll('[data-strike-pip]'));
    const breachStatusEl = document.getElementById('breach-status-readout');
    const breachLogEl = document.getElementById('breach-audit-log');

    let strikeTrack = 'general';
    let strikeCount = 0;
    let photoPaused = false;
    let breachEvents = [];

    function renderBreachState() {
      const maxStrikes = strikeTrack === 'general' ? 3 : 5;

      strikeModeBtns.forEach((b) => {
        const on = b.getAttribute('data-strike-track') === strikeTrack;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      if (photoPauseBtn) {
        photoPauseBtn.disabled = strikeTrack !== 'expert';
        photoPauseBtn.classList.toggle('is-active', photoPaused);
        photoPauseBtn.textContent = photoPaused
          ? 'Photo Upload Clock Paused (Camera Exempt)'
          : 'Trigger Photo Upload Clock Pause (Expert)';
      }

      strikePips.forEach((pip) => {
        const idx = Number(pip.getAttribute('data-strike-pip'));
        const isAvailable = idx <= maxStrikes;
        const isHit = isAvailable && idx <= strikeCount;
        const isTerminal = isAvailable && idx === maxStrikes && strikeCount >= maxStrikes;

        pip.classList.toggle('is-disabled', !isAvailable);
        pip.classList.toggle('is-hit', isHit && !isTerminal);
        pip.classList.toggle('is-terminal', isTerminal);
      });

      if (breachStatusEl) {
        if (photoPaused) {
          breachStatusEl.textContent = `EXPERT PHOTO UPLOAD PAUSE ACTIVE · Handwritten scan exempted by ChronoVault`;
          breachStatusEl.style.color = 'var(--accent-cyan)';
        } else if (strikeCount === 0) {
          breachStatusEl.textContent = `Strike 0 / ${maxStrikes} · Clean Focus Envelope`;
          breachStatusEl.style.color = 'var(--accent-emerald)';
        } else if (strikeTrack === 'general') {
          if (strikeCount === 1) {
            breachStatusEl.textContent = `Strike 1 / 3 · Formal Warning Issued`;
            breachStatusEl.style.color = 'var(--accent-amber)';
          } else if (strikeCount === 2) {
            breachStatusEl.textContent = `Strike 2 / 3 · -2 pts Deduction Applied`;
            breachStatusEl.style.color = 'var(--accent-amber)';
          } else {
            breachStatusEl.textContent = `Strike 3 / 3 · FORCED AUTO-SUBMIT EXECUTED`;
            breachStatusEl.style.color = 'var(--accent-red)';
          }
        } else {
          if (strikeCount < 3) {
            breachStatusEl.textContent = `Strike ${strikeCount} / 5 · Expert Warning Issued (Photo Pause Ready)`;
            breachStatusEl.style.color = 'var(--accent-amber)';
          } else if (strikeCount === 3) {
            breachStatusEl.textContent = `Strike 3 / 5 · -2 pts Penalty Applied`;
            breachStatusEl.style.color = 'var(--accent-amber)';
          } else if (strikeCount === 4) {
            breachStatusEl.textContent = `Strike 4 / 5 · Final Integrity Warning before Lockout`;
            breachStatusEl.style.color = 'var(--accent-amber)';
          } else {
            breachStatusEl.textContent = `Strike 5 / 5 · FORCED AUTO-SUBMIT & SHA-256 LOCK`;
            breachStatusEl.style.color = 'var(--accent-red)';
          }
        }
      }

      if (breachLogEl) {
        if (breachEvents.length === 0) {
          breachLogEl.innerHTML = `<div class="ae-log-line">&gt; No lockdown violations recorded. Click any breach trigger above to test ${strikeTrack === 'general' ? 'General 3-Strike' : 'Expert 5-Strike'} escalation.</div>`;
        } else {
          breachLogEl.innerHTML = breachEvents
            .map((line) => `<div class="ae-log-line">&gt; ${escapeHtml(line)}</div>`)
            .join('');
        }
      }
    }

    strikeModeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        strikeTrack = b.getAttribute('data-strike-track') || 'general';
        strikeCount = 0;
        photoPaused = false;
        breachEvents = [];
        renderBreachState();
      });
    });

    breachBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const label = b.getAttribute('data-breach-action') || 'Focus Violation';
        const maxStrikes = strikeTrack === 'general' ? 3 : 5;
        if (photoPaused) {
          breachEvents.unshift(`EXEMPTED [${label}]: ChronoVault Photo Upload Clock Pause active — 0 strikes added.`);
        } else if (strikeCount < maxStrikes) {
          strikeCount += 1;
          const penalty = strikeTrack === 'general'
            ? (strikeCount === 1 ? 'Warning' : strikeCount === 2 ? '-2 pts' : 'Forced Auto-Submit')
            : (strikeCount <= 2 ? 'Warning' : strikeCount === 3 ? '-2 pts' : strikeCount === 4 ? 'Final Warning' : 'Forced Auto-Submit');
          breachEvents.unshift(`STRIKE ${strikeCount}/${maxStrikes} [${label}] -> Action: ${penalty}`);
        } else {
          breachEvents.unshift(`TERMINAL LOCKED: Session already auto-submitted at Strike ${maxStrikes}/${maxStrikes}. Reset to test again.`);
        }
        breachEvents = breachEvents.slice(0, 5);
        renderBreachState();
      });
    });

    if (photoPauseBtn) {
      photoPauseBtn.addEventListener('click', () => {
        if (strikeTrack !== 'expert') return;
        photoPaused = !photoPaused;
        breachEvents.unshift(photoPaused
          ? 'CHRONOVAULT PHOTO PAUSE ON: Submission clock frozen & camera focus events whitelisted.'
          : 'CHRONOVAULT PHOTO PAUSE OFF: Normal 5-Strike Lockdown resumed.');
        breachEvents = breachEvents.slice(0, 5);
        renderBreachState();
      });
    }

    if (breachResetBtn) {
      breachResetBtn.addEventListener('click', () => {
        strikeCount = 0;
        photoPaused = false;
        breachEvents = [];
        renderBreachState();
      });
    }
    renderBreachState();

    // ----------------------------------------------------------------------
    // Section 4: AES-256-GCM Soft-Pinch Warning Simulator
    // ----------------------------------------------------------------------
    const pinchBtns = Array.from(document.querySelectorAll('[data-pinch-code]'));
    const mod7Btns = Array.from(document.querySelectorAll('[data-mod7-mode]'));
    const pinchTriggerEl = document.getElementById('pinch-trigger-desc');
    const pinchNudgeEl = document.getElementById('pinch-advisory-nudge');
    const pinchJsonEl = document.getElementById('pinch-wire-json');
    const mod7SummaryEl = document.getElementById('mod7-policy-summary');

    let currentPinch = 'SP-409';
    let mod7Mode = 'optional';

    function renderSoftPinch() {
      const sp = SOFT_PINCH_CODES[currentPinch] || SOFT_PINCH_CODES['SP-409'];
      const isMandatory = mod7Mode === 'mandatory';

      pinchBtns.forEach((b) => {
        const on = b.getAttribute('data-pinch-code') === currentPinch;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      mod7Btns.forEach((b) => {
        const on = b.getAttribute('data-mod7-mode') === mod7Mode;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      if (pinchTriggerEl) pinchTriggerEl.textContent = sp.trigger;
      if (pinchNudgeEl) pinchNudgeEl.textContent = sp.nudge;

      if (mod7SummaryEl) {
        mod7SummaryEl.textContent = isMandatory
          ? 'MANDATORY WINDOW: Periodic Sunday Mega & Top 128 World Cup rounds require Module 7 local browser verification. Raw video/audio stays 100% on-device; only AES-256-GCM advisory digests transmit.'
          : 'OPTIONAL WINDOW (Mon–Fri): Module 7 gaze & acoustic traps run strictly opt-in during regular weekday training and rated sprints. Zero biometric footage ever leaves the device.';
      }

      if (pinchJsonEl) {
        const wireEnvelope = {
          engine: 'E-41 Arithmo Alert AI',
          cipher: 'AES-256-GCM',
          signal_code: sp.code,
          signal_label: sp.title,
          flag_level: 'ADVISORY_SOFT_PINCH',
          elo_deduction: 0,
          anti_cheat_weight_exposed: false,
          module7_schedule: isMandatory ? 'MANDATORY_SUNDAY_MEGA_OR_TOP_128_WORLDCUP' : 'OPTIONAL_MON_FRI',
          client_biometric_upload: 'NONE (100% Local Browser Processing)',
          encrypted_digest: {
            iv: '9b40e21f7c8a1023d5a9f012',
            ciphertext: sp.cipherHex,
            auth_tag: sp.tag
          },
          auto_purge_ttl: '24h_zero_pii_jsonl'
        };
        pinchJsonEl.textContent = JSON.stringify(wireEnvelope, null, 2);
      }
    }

    pinchBtns.forEach((b) => {
      b.addEventListener('click', () => {
        currentPinch = b.getAttribute('data-pinch-code') || 'SP-409';
        renderSoftPinch();
      });
    });

    mod7Btns.forEach((b) => {
      b.addEventListener('click', () => {
        mod7Mode = b.getAttribute('data-mod7-mode') || 'optional';
        renderSoftPinch();
      });
    });
    renderSoftPinch();

    // FAQ Accordion hook (ready for Part 2 in Prompt 6B)
    const faqItems = Array.from(document.querySelectorAll('.ae-faq-item'));
    faqItems.forEach((item) => {
      const trigger = item.querySelector('.ae-faq-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        faqItems.forEach((other) => {
          other.classList.remove('is-open');
          const otherBtn = other.querySelector('.ae-faq-trigger');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSecurityPage);
  } else {
    initSecurityPage();
  }
})();

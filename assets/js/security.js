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

    // ----------------------------------------------------------------------
    // Section 5A: GoldenVault Schema v1.2 Pipeline & Metadata Toggle
    // ----------------------------------------------------------------------
    const VAULT_STEPS = {
      vault: {
        kicker: 'STEP 01 · CO-FOUNDERS PRIVATE 5x4 JSON VAULT',
        title: 'Offline Sealed Problem Bank (5 Arenas x 4 Difficulty Bands)',
        detail:
          'Co-Founders Rayaan Tasnim (@rayaantasnim) and Jalees Habib (@jaleeshabib) curate parametric Schema v1.2 seeds inside a private 5x4 JSON Vault—isolated completely from public repositories so zero unplayed problem statements ever leak before T-0.',
        access: 'Write Access: Co-Founders Only · Zero Public Repo Exposure'
      },
      worker: {
        kicker: 'STEP 02 · READ-ONLY GITHUB PAT + CLOUDFLARE WORKER HYDRATION',
        title: 'Ephemeral Edge Memory Hydration Without Disk Persistence',
        detail:
          'At contest launch, an isolated Cloudflare Worker uses a strictly scoped Read-Only GitHub PAT to stream encrypted problem packets into volatile edge memory, enforcing T-0 release gates and sealed <3 quorum protections.',
        access: 'Transport: Read-Only Scoped PAT · Volatile Worker RAM Only'
      },
      hq: {
        kicker: 'STEP 03 · SUPREME HEADQUARTERS AI ON SUBSITE #12',
        title: 'Executive Arbiter Governance (750+ & 1000+ HQ Merit Only)',
        detail:
          'E-42 Supreme Headquarters AI on Subsite #12 provides anomaly sweeps, AES-256-GCM Soft-Pinch key escrow inspection, and SymPy Global Rejudge validation strictly for 750+ HQ ELO Chief Arbiters and 1000+ HQ ELO Prime Sovereigns.',
        access: 'Governance Clearance: 750+ Chief Arbiter & 1000+ Prime Sovereign'
      }
    };

    const vaultStepBtns = Array.from(document.querySelectorAll('[data-vault-step]'));
    const vaultSchemaBtns = Array.from(document.querySelectorAll('[data-vault-schema]'));
    const vaultStepKicker = document.getElementById('vault-step-kicker');
    const vaultStepTitle = document.getElementById('vault-step-title');
    const vaultStepDetail = document.getElementById('vault-step-detail');
    const vaultStepAccess = document.getElementById('vault-step-access');
    const vaultSchemaJson = document.getElementById('vault-schema-json');

    let currentVaultStep = 'vault';
    let currentVaultSchemaMode = 'sanitized';

    function renderVaultPipeline() {
      const s = VAULT_STEPS[currentVaultStep] || VAULT_STEPS.vault;
      vaultStepBtns.forEach((btn) => {
        const on = btn.getAttribute('data-vault-step') === currentVaultStep;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      if (vaultStepKicker) vaultStepKicker.textContent = s.kicker;
      if (vaultStepTitle) vaultStepTitle.textContent = s.title;
      if (vaultStepDetail) vaultStepDetail.textContent = s.detail;
      if (vaultStepAccess) vaultStepAccess.textContent = s.access;

      vaultSchemaBtns.forEach((btn) => {
        const on = btn.getAttribute('data-vault-schema') === currentVaultSchemaMode;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      if (vaultSchemaJson) {
        const payload =
          currentVaultSchemaMode === 'sanitized'
            ? {
                schema_version: 'Schema v1.2',
                vault_matrix: '5_arenas_x_4_tiers',
                public_repo_visibility: 'SANITIZED_METADATA_ONLY',
                unplayed_statements_in_public_repo: 0,
                arena_slot: 'Number Theory · Band III (1800–2399)',
                plagioguard_similarity_score: 0.19,
                sympy_veritas_invariant: 'VERIFIED_EXACT_INTEGER',
                quorum_seal_minimum: 3,
                statement_body: '[SEALED_UNTIL_T0_IN_PRIVATE_5X4_VAULT]'
              }
            : {
                schema_version: 'Schema v1.2',
                hydrated_by: 'Cloudflare Worker (Read-Only GitHub PAT)',
                subsite_route: 'Subsite #12 · Supreme Headquarters AI',
                required_clearance: [
                  '750+ HQ ELO Chief Arbiter',
                  '1000+ HQ ELO Prime Sovereign (Flag-Immune Governance)'
                ],
                runtime_cache: 'VOLATILE_EDGE_RAM_TTL_CONTEST_WINDOW',
                watermark_engine: 'E-35 StealthWatermark + E-36 ResellerShield',
                sympy_rejudge_hook: 'enabled',
                audit_digest_sha256: 'e8c41902b5f7a018d349c7e2214b6a9f'
              };
        vaultSchemaJson.textContent = JSON.stringify(payload, null, 2);
      }
    }

    vaultStepBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentVaultStep = btn.getAttribute('data-vault-step') || 'vault';
        renderVaultPipeline();
      });
    });

    vaultSchemaBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentVaultSchemaMode = btn.getAttribute('data-vault-schema') || 'sanitized';
        renderVaultPipeline();
      });
    });
    renderVaultPipeline();

    // ----------------------------------------------------------------------
    // Section 5B: 11-Flag Blackhole Escalation & 4-Step Forensic Appeal
    // ----------------------------------------------------------------------
    const flagBtns = Array.from(document.querySelectorAll('[data-blackhole-flag]'));
    const flagBracketEl = document.getElementById('blackhole-flag-bracket');
    const flagPenaltyEl = document.getElementById('blackhole-flag-penalty');
    const flagNoteEl = document.getElementById('blackhole-flag-note');

    function getFlagSpec(flagNum) {
      if (flagNum <= 2) {
        return {
          bracket: `Flag ${flagNum} of 11 · Tier I Probation (Flags 1–2)`,
          penalty: '-5 ELO + 1 Match Nullified',
          tone: 'var(--accent-amber)',
          note: 'Early anomaly threshold. Only the affected rated contest match is nullified alongside a deterministic -5 ELO adjustment and telemetry logging.'
        };
      }
      if (flagNum <= 8) {
        return {
          bracket: `Flag ${flagNum} of 11 · Tier II Escalation (Flags 3–8)`,
          penalty: 'Next 2 Matches Nullified',
          tone: 'var(--accent-amber)',
          note: 'Repeated cross-round breach pattern triggers prospective unrated containment: the contestant’s next 2 rated matches are automatically nullified.'
        };
      }
      if (flagNum === 9) {
        return {
          bracket: 'Flag 9 of 11 · Tier III Critical Threshold (Flag 9)',
          penalty: 'Next 3 Matches Nullified + Final Warning',
          tone: 'var(--accent-amber)',
          note: 'Formal Final Warning issued by QPRT-4 Accountability Engine. The next 3 matches are nullified; any subsequent verified breach locks the account.'
        };
      }
      if (flagNum === 10) {
        return {
          bracket: 'Flag 10 of 11 · Tier IV Suspension (Flag 10)',
          penalty: '30-Day Ban + Hardware Reset',
          tone: 'var(--accent-red)',
          note: 'Immediate 30-day rated arena suspension paired with hardware fingerprint reset before re-entry eligibility is restored.'
        };
      }
      return {
        bracket: 'Flag 11 of 11 · Terminal Blackhole Event (Flag 11)',
        penalty: 'Permanent Gmail & IP/Device Ban + 7-Day Subsite #11 Appeal Portal',
        tone: 'var(--accent-red)',
        note: 'Permanent Gmail, IP, and device blackhole across Olympiad Edge. Read-only access to Subsite #11 Forensic Appeal Portal remains active for 7 days to initiate the 4-Step Appeal & 5-Min Live Video Skill Audit.'
      };
    }

    function renderBlackholeFlag(flagNum) {
      const spec = getFlagSpec(flagNum);
      flagBtns.forEach((btn) => {
        const n = Number(btn.getAttribute('data-blackhole-flag'));
        const on = n === flagNum;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (flagBracketEl) flagBracketEl.textContent = spec.bracket;
      if (flagPenaltyEl) {
        flagPenaltyEl.textContent = spec.penalty;
        flagPenaltyEl.style.color = spec.tone;
      }
      if (flagNoteEl) flagNoteEl.textContent = spec.note;
    }

    flagBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        renderBlackholeFlag(Number(btn.getAttribute('data-blackhole-flag') || 1));
      });
    });
    renderBlackholeFlag(11);

    const APPEAL_STEPS = {
      1: {
        title: 'Step 01 · Subsite #11 Read-Only Forensic Appeal Portal (7-Day Window)',
        desc: 'Contestants hit with Flag 11 retain strict read-only access to Subsite #11 for 7 calendar days to submit their appeal dossier, ISP outage receipts, and handwritten scratchpad scans.'
      },
      2: {
        title: 'Step 02 · E-42 Headquarters AI & AES-256-GCM Packet Decryption',
        desc: 'A 750+ HQ ELO Chief Arbiter inspects decrypted AES-256-GCM Soft-Pinch digests (SP-409/412/418), SHA-256 hash chains, and GridShield 30s outage telemetry in Subsite #12.'
      },
      3: {
        title: 'Step 03 · 5-Minute Live Video Skill Audit (Whiteboard Verification)',
        desc: 'If forensic ambiguity remains, the contestant completes a synchronous 5-minute live video skill audit solving a comparable schema-matched lemma under live Arbiter observation.'
      },
      4: {
        title: 'Step 04 · 1000+ Prime Sovereign Final Binding Verdict',
        desc: 'A 1000+ HQ ELO Prime Sovereign quorum ratifies the binding outcome: full ELO reinstatement (or GridShield immunity) vs permanent blackhole affirmation under DSA due process.'
      }
    };

    const appealBtns = Array.from(document.querySelectorAll('[data-appeal-step]'));
    const appealTitleEl = document.getElementById('appeal-step-title');
    const appealDescEl = document.getElementById('appeal-step-desc');

    function renderAppealStep(stepId) {
      const step = APPEAL_STEPS[stepId] || APPEAL_STEPS[1];
      appealBtns.forEach((btn) => {
        const on = Number(btn.getAttribute('data-appeal-step')) === stepId;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (appealTitleEl) appealTitleEl.textContent = step.title;
      if (appealDescEl) appealDescEl.textContent = step.desc;
    }

    appealBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        renderAppealStep(Number(btn.getAttribute('data-appeal-step') || 1));
      });
    });
    renderAppealStep(1);

    // ----------------------------------------------------------------------
    // Section 6: 14-Point Legal Compliance Shield Filter
    // ----------------------------------------------------------------------
    const legalFilterBtns = Array.from(document.querySelectorAll('[data-legal-filter]'));
    const legalCards = Array.from(document.querySelectorAll('[data-legal-cat]'));
    const legalCountEl = document.getElementById('legal-count-readout');

    function filterLegalCards(cat) {
      let visible = 0;
      legalFilterBtns.forEach((btn) => {
        const on = btn.getAttribute('data-legal-filter') === cat;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      legalCards.forEach((card) => {
        const match = cat === 'all' || card.getAttribute('data-legal-cat') === cat;
        card.hidden = !match;
        if (match) visible += 1;
      });
      if (legalCountEl) {
        legalCountEl.textContent = `Showing ${visible} of 14 Statutory & Fair-Play Protections`;
      }
    }

    legalFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterLegalCards(btn.getAttribute('data-legal-filter') || 'all');
      });
    });
    filterLegalCards('all');

    // FAQ Accordion hook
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

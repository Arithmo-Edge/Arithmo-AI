/* ==========================================================================
   Arithmo-Edge · AI Core — Canonical 42-Engine Directory (/engines/)
   Live Filter Bar, Inspect Spec Modal, Subsite Matrix & Lifecycle Timeline
   ========================================================================== */

(function () {
  'use strict';

  const SUBSITE_DATA = {
    '8': {
      code: 'Subsite #8',
      title: 'Personal Arena & Socratic Mentor',
      handlePolicy: 'Standard Handle (@user) · Free through Singularity ($0–$12.99/mo)',
      isolation: 'Strict T-0 live contest hard-lock disables all conversational mentoring during active exam windows.',
      telemetry: 'TokenMeter tracks semantic units (0 greeting, -1 clarify, 2x Hybrid). Zero personal PII exported.',
      engines: [
        { id: 'E-01', name: 'Arithmo Personal AI', role: 'Socratic upsolving mentor with T-0 live contest lockout' },
        { id: 'E-03', name: 'Gemini (Pro & Flash) + Groq', role: 'Tier 1 1x Socratic decomposition + 100% Groq verification' },
        { id: 'E-04', name: 'Qwen-Math + Claude Fallback + NumPy/SymPy', role: 'Tier 2 2x Olympiad proofs + exact symbolic bounds' },
        { id: 'E-24', name: 'TokenMeter', role: 'Real-time semantic query ledger and multiplier enforcement' },
        { id: 'E-40', name: 'WeaknessTargetedGen AI', role: 'Unrated adaptive practice drills targeting weak ELO tags' },
        { id: 'E-41', name: 'Arithmo Alert AI', role: 'AES-256-GCM blinded Soft-Pinch monitoring during rated practice' }
      ]
    },
    '9': {
      code: 'Subsite #9',
      title: 'Institutional Academy & Guild Hub',
      handlePolicy: 'Dual-Handle (@user-academy) · Strict personal handle separation & Watermark Shield',
      isolation: 'Token pools are bound exclusively to AcademyKYB-verified organization IDs and watermarked against reselling.',
      telemetry: 'BatchRadar aggregates anonymized weakness heatmaps for cohorts of 100 to 2,000+ students.',
      engines: [
        { id: 'E-02', name: 'Arithmo Guild AI', role: 'Cohort tutor managing Edu Labs and @user-academy permissions' },
        { id: 'E-14', name: 'ResellerShield', role: '5-Layer Anti-Reselling Shield & guild token watermarking' },
        { id: 'E-22', name: 'AcademyKYB', role: 'Institutional KYB verification & Track #20 Dual-Layer ELO' },
        { id: 'E-23', name: 'BatchRadar', role: 'Cohort conceptual heatmap analytics across 100–2,000+ seats' },
        { id: 'E-25', name: 'WalletLedger', role: 'Closed-loop institution wallet +10% top-up reconciliation' },
        { id: 'E-28', name: 'ComplianceGuard AI', role: 'COPPA/GDPR-K parental consent & Zero-NID data minimization' }
      ]
    },
    '10': {
      code: 'Subsite #10',
      title: 'Community Archive, Guidebooks & Forums',
      handlePolicy: 'Public / Community Merit ELO · Anti-Spoiler 2000+ Expert Q&A Gate',
      isolation: 'PlagioGuard and ForumModerator scan all KaTeX posts and block active-contest solution spoilers before publish.',
      telemetry: 'Contributions accrue Track #16 (+2 Contribution ELO guidebooks, +5 Blog-to-Lab originality).',
      engines: [
        { id: 'E-16', name: 'GuideCurator', role: 'Curates community Olympiad guidebooks & awards +2 Contribution ELO' },
        { id: 'E-17', name: 'SuggestionMiner', role: 'Clusters syllabus errata, proof clarifications & UI feedback' },
        { id: 'E-18', name: 'BlogScout', role: 'Audits KaTeX math articles for originality & +5 Blog-to-Lab ELO' },
        { id: 'E-19', name: 'ForumModerator', role: 'Enforces 2000+ Expert Q&A anti-spoiler locks & spam filters' },
        { id: 'E-21', name: 'TagArchitect', role: 'Maintains Zero-Fragmentation Olympiad taxonomy across 5 Core Arenas' },
        { id: 'E-05', name: 'PlagioGuard', role: 'Cross-checks community writes against >75% AoPS similarity' }
      ]
    },
    '11': {
      code: 'Subsite #11',
      title: 'Olympiad Contest Arena & Question-Forge',
      handlePolicy: 'Zero-LLM Live Mode (T-0) · Cloudflare Edge Heartbeat & SHA-256 Locks',
      isolation: 'Vault ingestion pulls read-only 5×4 Schema v1.2 templates from GoldenVault Miner; Question-Forge synthesizes anti-LLM variants verified Total + 1 by SymPyVeritas.',
      telemetry: '10s Cloudflare heartbeats trigger 30s outage clock freeze; Photo uploads pause submission timers inside ChronoVault.',
      engines: [
        { id: 'E-29', name: 'GoldenVault Miner', role: 'Read-only GitHub PAT + Cloudflare Worker 5×4 vault ingestion' },
        { id: 'E-30', name: 'ArchiveSynthesizer', role: 'Extracts non-PII lemma motifs from BdMO, IMO, APMO, Putnam, RMM' },
        { id: 'E-32', name: 'AdversarialRedTeam AI', role: 'Stress-tests draft problems against frontier LLM solvers' },
        { id: 'E-36', name: 'SymPyVeritas', role: 'Deterministic Total + 1 verification for every generated problem' },
        { id: 'E-09', name: 'GridShield', role: 'DDoS mitigation & 30s outage clock freeze via 10s edge pings' },
        { id: 'E-10', name: 'ChronoVault', role: 'SHA-256 submission hashes, photo timer pause & global rejudges' }
      ]
    },
    '12': {
      code: 'Subsite #12',
      title: 'Supreme Headquarters & Forensic Arbitrage',
      handlePolicy: 'Strictly Exclusive to 750+ Chief Arbiters & 1000+ Prime Sovereigns',
      isolation: 'Air-gapped administrative namespace requiring dual-signed Firebase JWT claims and Track #19 HQ Merit ELO >= 750.',
      telemetry: 'Full access to 4-Step Forensic Appeal evidence packets, 11-Flag enforcement, NightWarden sweeps, and 24h scrub attestations.',
      engines: [
        { id: 'E-42', name: 'Headquarters AI', role: 'Supreme Command Overlord orchestrating Track #19 governance' },
        { id: 'E-27', name: 'HQStrategist', role: 'Schedules Mon–Sun contest cadence & triggers Total + 1 audits' },
        { id: 'E-11', name: 'AppealTriage', role: 'Compiles 4-Step Forensic Appeal packets for Arbiter review' },
        { id: 'E-15', name: 'BanAudit', role: 'Verifies Flag 11 permanent bans & 4-Signal Alt Neutralization' },
        { id: 'E-26', name: 'ShadowBot', role: 'Routes suspected bots into silent shadow-graded queues' },
        { id: 'E-08', name: 'NightWarden', role: 'Executes overnight sweeps, cross-cohort collision checks & audits' }
      ]
    }
  };

  const LIFECYCLE_PHASES = {
    'phase-1': {
      code: 'Phase I · Pre-Exam Ingestion & Forge Calibration',
      window: 'T-72h to T-00:01',
      summary: 'Question-Forge synthesizes Total + 1 anti-LLM variants from GoldenVault Schema v1.2, calibrates 0–3000+ ELO curves, and provisions 2 standby reserves per segment.',
      steps: [
        {
          step: 'Stage 01 · Vault Ingestion & Synthesis',
          detail: 'GoldenVault Miner pulls private 5×4 schemas via read-only GitHub PAT + Cloudflare Worker. ArchiveSynthesizer, TheoremFusion, and IntuitionForge AI compose non-brute-force problems.',
          engines: 'GoldenVault Miner · ArchiveSynthesizer · TheoremFusion · IntuitionForge AI'
        },
        {
          step: 'Stage 02 · Adversarial Red-Teaming & SymPy Gate',
          detail: 'TrapWeaver and AdversarialRedTeam AI verify frontier LLM failure modes while SymPyVeritas and AxiomCheck enforce 100% deterministic proof bounds and Total + 1 verification.',
          engines: 'TrapWeaver · AdversarialRedTeam AI · SymPyVeritas · AxiomCheck'
        },
        {
          step: 'Stage 03 · Standby Reserve & Plagiarism Pre-Check',
          detail: 'QuantumShuffler generates isomorphic variable assignments plus 2 standby reserves per segment. PlagioGuard confirms <75% similarity against historical AoPS archives.',
          engines: 'QuantumShuffler · DifficultyCalibrator · PlagioGuard · HQStrategist'
        }
      ]
    },
    'phase-2': {
      code: 'Phase II · Live Contest T-0 Enforcement',
      window: 'T-00:00 to Contest Close',
      summary: 'All conversational Socratic endpoints hard-lock at T-0. Edge telemetry protects clock fairness while blinded AES-256-GCM integrity guardians operate in silence.',
      steps: [
        {
          step: 'Stage 01 · Strict T-0 Mentorship Lockout',
          detail: 'Stateless Cloudflare Workers inspect Firebase JWT contest_lock claims and reject Personal AI and Guild AI requests until the official window closes.',
          engines: 'Arithmo Personal AI (Locked) · Arithmo Guild AI (Locked) · GridShield'
        },
        {
          step: 'Stage 02 · Outage Clock Freeze & 30s Leak Hot-Swap',
          detail: 'GridShield issues 10s edge pings; detected outages trigger a deterministic 30s clock freeze. If PulseWatcher detects a leak, LogicMutator hot-swaps a standby variant in 30s and grants +10m bonus.',
          engines: 'PulseWatcher · LogicMutator · GridShield · TelemetryReshaper'
        },
        {
          step: 'Stage 03 · AES-256 Soft-Pinch & Photo Timer Pause',
          detail: 'Arithmo Alert AI logs SP-409 (4.8s gaze), SP-412 (LaTeX paste entropy), and SP-418 (3-axis audio trap) in AES-256-GCM capsules while ChronoVault pauses timers during handwritten photo uploads and locks SHA-256 hashes.',
          engines: 'Arithmo Alert AI · ChronoVault · ShadowBot · CollusionHunter'
        }
      ]
    },
    'phase-3': {
      code: 'Phase III · Post-Contest T+3h / T+12h',
      window: 'T+00:01 to T+12:00',
      summary: 'Provisional standings stabilize at T+3h after initial forensic sweeps, followed by ProofGrader 0–7 Olympiad rubrics and Find the Flaw inspection at T+12h.',
      steps: [
        {
          step: 'Stage 01 · Provisional Standings (T+3h)',
          detail: 'PlagioGuard, CollusionHunter, and HonestyScore reconcile automated submission checks and 11-Flag updates before publishing T+3h provisional ELO standings.',
          engines: 'PlagioGuard · CollusionHunter · HonestyScore · BanAudit'
        },
        {
          step: 'Stage 02 · Rubric Grading & Global Rejudges (T+12h)',
          detail: 'ProofGrader evaluates written KaTeX proofs on the 0–7 Olympiad rubric alongside AxiomCheck, releasing Find the Flaw diagnostics at T+12h while ChronoVault executes any global rejudges.',
          engines: 'ProofGrader · AxiomCheck · ChronoVault · Qwen-Math + SymPy'
        },
        {
          step: 'Stage 03 · Upsolving Unlock & Forensic Appeals',
          detail: 'Contest lock lifts for upsolving across Personal AI and Guild AI. Disputed flags enter AppealTriage for 4-Step Forensic Appeal review by 750+ Chief Arbiters on Subsite #12.',
          engines: 'AppealTriage · Headquarters AI · Arithmo Personal AI · Arithmo Guild AI'
        }
      ]
    },
    'phase-4': {
      code: 'Phase IV · 24h Scrub & Longitudinal Governance',
      window: 'T+24:00 & Continuous Nightly Window',
      summary: 'Raw session payloads undergo Zero-PII JSONL deletion within 24 hours while non-identifying structural motifs feed long-term adaptive practice and legal audits.',
      steps: [
        {
          step: 'Stage 01 · 24-Hour Zero-PII JSONL Scrub',
          detail: 'ComplianceGuard AI strips raw telemetry logs, keystroke streams, and handwritten image caches at the 24-hour mark to uphold GDPR-K, COPPA, and Zero-NID Data Minimization.',
          engines: 'ComplianceGuard AI · NightWarden · WalletLedger'
        },
        {
          step: 'Stage 02 · Zero-Copy Genome & Adaptive Drills',
          detail: 'Generalized mistake signatures feed WeaknessTargetedGen AI, BatchRadar, GuideCurator, and BlogScout without retaining raw student prose.',
          engines: 'WeaknessTargetedGen AI · BatchRadar · GuideCurator · BlogScout'
        },
        {
          step: 'Stage 03 · Sovereign Audits & Legal Reconciliation',
          detail: 'ResellerShield verifies institutional guild integrity while WalletLedger and TokenMeter reconcile Lemon Squeezy MoR VAT, Bangladesh Bank PRC, and NBR e-TIN records.',
          engines: 'ResellerShield · WalletLedger · TokenMeter · AcademyKYB'
        }
      ]
    }
  };

  function resolveUrl(rel) {
    if (typeof window.ARITHMO_RESOLVE === 'function') {
      return window.ARITHMO_RESOLVE(rel);
    }
    return rel;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initEnginesDirectory() {
    const cards = Array.from(document.querySelectorAll('.ae-engine-card'));
    const groups = Array.from(document.querySelectorAll('.ae-engine-group'));
    const categoryTabs = Array.from(document.querySelectorAll('[data-dir-cluster]'));
    const subsiteSelect = document.getElementById('dir-subsite-filter');
    const phaseSelect = document.getElementById('dir-phase-filter');
    const searchInput = document.getElementById('dir-search-input');
    const resetBtn = document.getElementById('dir-reset-btn');
    const emptyResetBtn = document.getElementById('dir-empty-reset');
    const counterEl = document.getElementById('dir-live-count');
    const emptyEl = document.getElementById('dir-empty-state');

    let activeCluster = 'all';

    function applyFilters() {
      const subsiteVal = subsiteSelect ? subsiteSelect.value : 'all';
      const phaseVal = phaseSelect ? phaseSelect.value : 'all';
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

      let visibleTotal = 0;

      groups.forEach((group) => {
        const groupId = group.getAttribute('id');
        const groupCards = Array.from(group.querySelectorAll('.ae-engine-card'));
        let groupVisible = 0;

        groupCards.forEach((card) => {
          const cluster = card.getAttribute('data-cluster') || '';
          const subsites = (card.getAttribute('data-subsite') || '').split(/\s+/);
          const phases = (card.getAttribute('data-phase') || '').split(/\s+/);
          const hay = (card.getAttribute('data-search') || '').toLowerCase();

          const matchCluster = activeCluster === 'all' || cluster === activeCluster;
          const matchSubsite = subsiteVal === 'all' || subsites.includes(subsiteVal);
          const matchPhase = phaseVal === 'all' || phases.includes(phaseVal);
          const matchQuery = !query || hay.includes(query);

          const isMatch = matchCluster && matchSubsite && matchPhase && matchQuery;
          card.hidden = !isMatch;
          if (isMatch) {
            groupVisible += 1;
            visibleTotal += 1;
          }
        });

        group.hidden = groupVisible === 0;
        const countBadge = group.querySelector('[data-group-count]');
        if (countBadge) {
          const totalInGroup = groupCards.length;
          countBadge.textContent = groupVisible === totalInGroup
            ? `${totalInGroup} ${totalInGroup === 1 ? 'Engine' : 'Engines'}`
            : `Showing ${groupVisible} of ${totalInGroup}`;
        }
      });

      if (counterEl) {
        counterEl.textContent = `Showing ${visibleTotal} of 42 Engines`;
      }

      if (emptyEl) {
        emptyEl.hidden = visibleTotal > 0;
      }
    }

    function resetAllFilters() {
      activeCluster = 'all';
      categoryTabs.forEach((btn) => {
        const isAll = btn.getAttribute('data-dir-cluster') === 'all';
        btn.classList.toggle('is-active', isAll);
        btn.setAttribute('aria-pressed', isAll ? 'true' : 'false');
      });
      if (subsiteSelect) subsiteSelect.value = 'all';
      if (phaseSelect) phaseSelect.value = 'all';
      if (searchInput) searchInput.value = '';
      applyFilters();
    }

    categoryTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCluster = btn.getAttribute('data-dir-cluster') || 'all';
        categoryTabs.forEach((other) => {
          const on = other === btn;
          other.classList.toggle('is-active', on);
          other.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        applyFilters();
      });
    });

    if (subsiteSelect) subsiteSelect.addEventListener('change', applyFilters);
    if (phaseSelect) phaseSelect.addEventListener('change', applyFilters);
    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

    // Ensure deep links from Section 1 pills, navbar, or Ctrl+K reveal target cards/groups
    document.querySelectorAll('[data-jump-cluster]').forEach((link) => {
      link.addEventListener('click', () => {
        resetAllFilters();
      });
    });

    if (window.location.hash) {
      resetAllFilters();
    } else {
      applyFilters();
    }

    // ----------------------------------------------------------------------
    // Inspect Engine Spec Modal
    // ----------------------------------------------------------------------
    const specBackdrop = document.getElementById('ae-spec-backdrop');
    const specCloseBtn = document.getElementById('ae-spec-close');
    const specCloseFooter = document.getElementById('ae-spec-close-btn');
    const specIdEl = document.getElementById('ae-spec-id');
    const specTitleEl = document.getElementById('ae-spec-title');
    const specClusterEl = document.getElementById('ae-spec-cluster');
    const specRoleEl = document.getElementById('ae-spec-role');
    const specTriggerEl = document.getElementById('ae-spec-trigger');
    const specRuntimeEl = document.getElementById('ae-spec-runtime');
    const specSubsiteEl = document.getElementById('ae-spec-subsite');
    const specFailsafeEl = document.getElementById('ae-spec-failsafe');
    const specDocLink = document.getElementById('ae-spec-doc-link');

    let lastSpecFocus = null;

    function openSpecModal(card) {
      if (!specBackdrop || !card) return;
      lastSpecFocus = document.activeElement;

      const idCode = card.getAttribute('data-engine-id') || 'E-01';
      const title = card.getAttribute('data-engine-title') || '';
      const cluster = card.getAttribute('data-cluster-label') || '';
      const role = card.getAttribute('data-role') || '';
      const trigger = card.getAttribute('data-trigger') || '';
      const runtime = card.getAttribute('data-runtime') || '';
      const subsite = card.getAttribute('data-subsite-label') || '';
      const failsafe = card.getAttribute('data-failsafe') || '';
      const docRoute = card.getAttribute('data-doc-route') || 'routing/';

      if (specIdEl) specIdEl.textContent = idCode;
      if (specTitleEl) specTitleEl.textContent = title;
      if (specClusterEl) specClusterEl.textContent = cluster;
      if (specRoleEl) specRoleEl.textContent = role;
      if (specTriggerEl) specTriggerEl.textContent = trigger;
      if (specRuntimeEl) specRuntimeEl.textContent = runtime;
      if (specSubsiteEl) specSubsiteEl.textContent = subsite;
      if (specFailsafeEl) specFailsafeEl.textContent = failsafe;
      if (specDocLink) specDocLink.setAttribute('href', resolveUrl(docRoute));

      specBackdrop.classList.add('is-open');
      specBackdrop.setAttribute('aria-hidden', 'false');
      document.body.classList.add('ae-scroll-locked');

      if (specCloseBtn) {
        setTimeout(() => specCloseBtn.focus(), 10);
      }
    }

    function closeSpecModal() {
      if (!specBackdrop) return;
      specBackdrop.classList.remove('is-open');
      specBackdrop.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('ae-scroll-locked');
      if (lastSpecFocus && typeof lastSpecFocus.focus === 'function') {
        lastSpecFocus.focus();
      }
    }

    cards.forEach((card) => {
      const btn = card.querySelector('.ae-inspect-btn');
      if (btn) {
        btn.addEventListener('click', () => openSpecModal(card));
      }
    });

    if (specCloseBtn) specCloseBtn.addEventListener('click', closeSpecModal);
    if (specCloseFooter) specCloseFooter.addEventListener('click', closeSpecModal);
    if (specBackdrop) {
      specBackdrop.addEventListener('click', (e) => {
        if (e.target === specBackdrop) closeSpecModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && specBackdrop && specBackdrop.classList.contains('is-open')) {
        e.preventDefault();
        closeSpecModal();
      }
    });

    // ----------------------------------------------------------------------
    // Section 3: Cross-Subsite Orchestration Matrix (#8 - #12)
    // ----------------------------------------------------------------------
    const subsiteTabs = Array.from(document.querySelectorAll('[data-subsite-tab]'));
    const subTitleEl = document.getElementById('subsite-title');
    const subPolicyEl = document.getElementById('subsite-policy');
    const subIsoEl = document.getElementById('subsite-isolation');
    const subTelEl = document.getElementById('subsite-telemetry');
    const subEnginesEl = document.getElementById('subsite-engines-list');

    function renderSubsite(key) {
      const data = SUBSITE_DATA[key];
      if (!data) return;

      subsiteTabs.forEach((btn) => {
        const active = btn.getAttribute('data-subsite-tab') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (subTitleEl) subTitleEl.textContent = `${data.code} · ${data.title}`;
      if (subPolicyEl) subPolicyEl.textContent = data.handlePolicy;
      if (subIsoEl) subIsoEl.textContent = data.isolation;
      if (subTelEl) subTelEl.textContent = data.telemetry;
      if (subEnginesEl) {
        subEnginesEl.innerHTML = data.engines
          .map((item) => `
            <div class="ae-mapped-item">
              <div class="font-mono" style="font-size: 0.72rem; color: var(--accent-emerald);">${escapeHtml(item.id)}</div>
              <div style="font-size: 0.88rem; font-weight: 600; color: var(--text-primary);">${escapeHtml(item.name)}</div>
              <div style="font-size: 0.78rem; color: var(--text-secondary); line-height: 1.45;">${escapeHtml(item.role)}</div>
            </div>
          `)
          .join('');
      }
    }

    subsiteTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        renderSubsite(btn.getAttribute('data-subsite-tab') || '8');
      });
    });

    renderSubsite('8');

    // ----------------------------------------------------------------------
    // Section 4: Contest Lifecycle Engine Activation Timeline
    // ----------------------------------------------------------------------
    const phaseTabs = Array.from(document.querySelectorAll('[data-phase-tab]'));
    const phaseCodeEl = document.getElementById('phase-code');
    const phaseWindowEl = document.getElementById('phase-window');
    const phaseSummaryEl = document.getElementById('phase-summary');
    const phaseStepsEl = document.getElementById('phase-steps-grid');

    function renderPhase(key) {
      const data = LIFECYCLE_PHASES[key];
      if (!data) return;

      phaseTabs.forEach((btn) => {
        const active = btn.getAttribute('data-phase-tab') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (phaseCodeEl) phaseCodeEl.textContent = data.code;
      if (phaseWindowEl) phaseWindowEl.textContent = data.window;
      if (phaseSummaryEl) phaseSummaryEl.textContent = data.summary;
      if (phaseStepsEl) {
        phaseStepsEl.innerHTML = data.steps
          .map((st, idx) => `
            <div class="ae-phase-step">
              <div class="font-mono" style="font-size: 0.72rem; color: var(--accent-cyan);">STEP 0${idx + 1}</div>
              <div style="font-size: 0.94rem; font-weight: 600; color: var(--text-primary);">${escapeHtml(st.step)}</div>
              <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.55;">${escapeHtml(st.detail)}</p>
              <div class="font-mono" style="font-size: 0.72rem; color: var(--accent-emerald); padding-top: 8px; border-top: 1px solid var(--border-subtle);">${escapeHtml(st.engines)}</div>
            </div>
          `)
          .join('');
      }
    }

    phaseTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        renderPhase(btn.getAttribute('data-phase-tab') || 'phase-1');
      });
    });

    renderPhase('phase-1');

    // ----------------------------------------------------------------------
    // Section 5: FAQ Accordion
    // ----------------------------------------------------------------------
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
    document.addEventListener('DOMContentLoaded', initEnginesDirectory);
  } else {
    initEnginesDirectory();
  }
})();

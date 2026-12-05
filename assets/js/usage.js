/* ==========================================================================
   Arithmo-Edge · AI Core — Usage & Access Interactive Controller (/usage/)
   Billing/Merit Switch, Track #19 Ladder, Academy Cohort Calculator,
   2-Tab PAYG Storefront, Semantic Token Meter, and FAQ Accordion
   ========================================================================== */

(function () {
  'use strict';

  const MERIT_RANKS = {
    '100': {
      badge: '01 · CORE SENTINEL',
      threshold: '100+ HQ ELO (Post-Induction Seed: 100)',
      title: 'Core Sentinel — Plus Tier Unlocked Free',
      unlockedPlan: 'Plus ($2.99/mo -> $0.00 Free)',
      quota: '40 monthly queries (General 1x: Gemini + Groq 100% Ensurance) · 20 Shadow Bots/mo · 100% Ad-Free UI.',
      governance: 'Entry verified contributor standing following Post-Induction Seed 100 qualification.',
      subsite12: 'Restricted (Requires 750+ Chief Arbiter)'
    },
    '300': {
      badge: '02 · PROBLEM ARCHITECT',
      threshold: '300+ HQ ELO',
      title: 'Problem Architect — Pro Tier Unlocked Free',
      unlockedPlan: 'Pro ($5.99/mo -> $0.00 Free)',
      quota: '150 monthly queries (120 General 1x + 30 Premium Hybrid 2x: Qwen-Math + Claude Fallback + NumPy/SymPy) · 50 Shadow Bots/mo · Smart Mistake Deck.',
      governance: 'Eligible for Schema v1.2 problem proposal staging and peer lemma review.',
      subsite12: 'Restricted (Requires 750+ Chief Arbiter)'
    },
    '500': {
      badge: '03 · ROUND COORDINATOR',
      threshold: '500+ HQ ELO',
      title: 'Round Coordinator — Pro+ Priority Suite Unlocked Free',
      unlockedPlan: 'Pro+ Priority Suite ($0.00 Free)',
      quota: 'Pro query allowances upgraded with Priority Inference Queue routing & Unbounded 0–3200+ Shadow Bots.',
      governance: 'Authorized to coordinate live contest operations, 30s standby hot-swaps, and T+3h/T+12h round checklists.',
      subsite12: 'Limited Contest Queue Ops (Full HQ AI @ 750+)'
    },
    '750': {
      badge: '04 · CHIEF ARBITER',
      threshold: '750+ HQ ELO',
      title: 'Chief Arbiter — Singularity + Headquarters AI Unlocked Free',
      unlockedPlan: 'Singularity ($12.99/mo) + Headquarters AI -> $0.00 Free',
      quota: '100% UNLIMITED General (1x) + Premium Hybrid (2x) · 150 Shadow Bots/mo · Arithmo Forge Hosting + Priority Forensic Appeals.',
      governance: 'Full 4-Step Forensic Appeal adjudication, Total + 1 Forge ratification, and AES-256 Soft-Pinch audit access.',
      subsite12: 'AUTHORIZED · Supreme Headquarters AI (Subsite #12)'
    },
    '1000': {
      badge: '05 · PRIME SOVEREIGN',
      threshold: '1000+ HQ ELO · Top 3 · Flag-Immune',
      title: 'Prime Sovereign — Unlimited All Plans & Sovereign Immunity',
      unlockedPlan: '100% Unlimited All Plans, Permanent PAYG Packs & Supreme HQ AI',
      quota: '100% Unlimited Personal AI, Permanent PAYG Pack grants, Unbounded Shadow Bots, and Sovereign Campus Guild privileges.',
      governance: 'Flag-Immune protected rank (Top 3) governing institutional audits, BanAudit finality, and constitutional charter continuity.',
      subsite12: 'SUPREME COMMAND · Full Subsite #12 Quorum Authority'
    }
  };

  const ACADEMY_TIERS = {
    general: {
      name: 'Academy General',
      baseMonthly: 29.99,
      firstMonthBase: 29.99,
      perMemberLow: 0.99,
      perMemberHigh: 0.99,
      maxMembers: 100,
      admins: '1–5 Admins (Fee Waived)',
      mentors: '1–15 Mentors',
      addons: 'Core Guild Console & Dual-Handle @user-academy',
      guildTokensFn: function () {
        return { tokens: 20, formula: 'Fixed 20 Guild AI messages/mo' };
      }
    },
    premium: {
      name: 'Academy Premium',
      baseMonthly: 49.99,
      firstMonthBase: 49.99,
      perMemberLow: 2.99,
      perMemberHigh: 2.99,
      maxMembers: 500,
      admins: '1–5 Admins (Fee Waived)',
      mentors: '1–30 Mentors',
      addons: 'Batch Radar Cohort Heatmaps & Edu Labs',
      guildTokensFn: function () {
        return { tokens: 80, formula: 'Fixed 80 Guild AI messages/mo + Batch Radar' };
      }
    },
    supreme: {
      name: 'Academy Supreme',
      baseMonthly: 79.99,
      firstMonthBase: 79.99,
      perMemberLow: 6.99,
      perMemberHigh: 6.99,
      maxMembers: 1000,
      admins: '1–8 Admins (Fee Waived)',
      mentors: '1–60 Mentors',
      addons: 'ALL Paid Add-ons FREE (Inter-Academy Clash, Virtual Edu Lab, Guidebook)',
      guildTokensFn: function () {
        return { tokens: 200, formula: 'Fixed 200 Guild AI messages/mo + ALL Paid Add-ons FREE' };
      }
    },
    enterprise: {
      name: 'Academy Enterprise',
      baseMonthly: 79.99,
      firstMonthBase: 149.99,
      perMemberLow: 5.99,
      perMemberHigh: 7.99,
      maxMembers: Infinity,
      admins: '1–10 Admins (Fee Waived)',
      mentors: 'Unlimited Verified Mentors',
      addons: 'DB #13 Exports + Custom Domain + Dedicated SymPy Queue + ALL Add-ons',
      guildTokensFn: function (members) {
        const extraBlocks = members > 1000 ? Math.floor((members - 1000) / 50) : 0;
        const total = 200 + extraBlocks * 15;
        return {
          tokens: total,
          formula: `200 Base + 15 tokens per 50 extra >1k (${extraBlocks} blocks = +${extraBlocks * 15})`
        };
      }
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

  function initUsagePage() {
    // ----------------------------------------------------------------------
    // Section 2: Personal Plan Billing / HQ Merit Toggle
    // ----------------------------------------------------------------------
    const planModeBtns = Array.from(document.querySelectorAll('[data-plan-mode]'));
    const planPriceEls = Array.from(document.querySelectorAll('[data-plan-price]'));
    const planBadgeEls = Array.from(document.querySelectorAll('[data-plan-badge]'));

    function setPlanMode(mode) {
      const isMerit = mode === 'merit';
      planModeBtns.forEach((btn) => {
        const active = btn.getAttribute('data-plan-mode') === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      planPriceEls.forEach((el) => {
        const usd = el.getAttribute('data-usd') || '$0.00/mo';
        const merit = el.getAttribute('data-merit') || '$0.00 Free';
        el.textContent = isMerit ? merit : usd;
      });

      planBadgeEls.forEach((el) => {
        const usdNote = el.getAttribute('data-usd-note') || '';
        const meritNote = el.getAttribute('data-merit-note') || '';
        el.textContent = isMerit ? meritNote : usdNote;
      });
    }

    planModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setPlanMode(btn.getAttribute('data-plan-mode') || 'usd');
      });
    });

    setPlanMode('usd');

    // ----------------------------------------------------------------------
    // Section 3: Track #19 HQ Merit ELO Interactive Ladder
    // ----------------------------------------------------------------------
    const meritBtns = Array.from(document.querySelectorAll('[data-merit-rank]'));
    const meritTitleEl = document.getElementById('merit-detail-title');
    const meritUnlockedEl = document.getElementById('merit-detail-unlocked');
    const meritQuotaEl = document.getElementById('merit-detail-quota');
    const meritGovEl = document.getElementById('merit-detail-gov');
    const meritSubsiteEl = document.getElementById('merit-detail-subsite');

    function selectMeritRank(rankKey) {
      const data = MERIT_RANKS[rankKey] || MERIT_RANKS['750'];
      meritBtns.forEach((btn) => {
        const active = btn.getAttribute('data-merit-rank') === rankKey;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (meritTitleEl) meritTitleEl.textContent = `${data.badge} · ${data.threshold}`;
      if (meritUnlockedEl) meritUnlockedEl.textContent = data.unlockedPlan;
      if (meritQuotaEl) meritQuotaEl.textContent = data.quota;
      if (meritGovEl) meritGovEl.textContent = data.governance;
      if (meritSubsiteEl) meritSubsiteEl.textContent = data.subsite12;
    }

    meritBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectMeritRank(btn.getAttribute('data-merit-rank') || '750');
      });
    });

    selectMeritRank('750');

    // ----------------------------------------------------------------------
    // Section 4: Academy Guild AI Quotas & Cohort Calculator (25–1500)
    // ----------------------------------------------------------------------
    const rosterSlider = document.getElementById('acad-roster-slider');
    const rosterReadout = document.getElementById('acad-roster-readout');
    const tierBtns = Array.from(document.querySelectorAll('[data-acad-tier]'));
    const foundingBtn = document.getElementById('acad-founding-toggle');

    const acadCostEl = document.getElementById('acad-calc-cost');
    const acadSubCostEl = document.getElementById('acad-calc-subcost');
    const acadTokensEl = document.getElementById('acad-calc-tokens');
    const acadTokensFormulaEl = document.getElementById('acad-calc-formula');
    const acadAdminsEl = document.getElementById('acad-calc-admins');
    const acadAddonsEl = document.getElementById('acad-calc-addons');
    const acadCapAlertEl = document.getElementById('acad-cap-alert');

    let activeAcadTier = 'premium';
    let foundingDiscount = false;

    function updateAcademyCalculator() {
      if (!rosterSlider) return;
      const students = Number(rosterSlider.value);
      const cfg = ACADEMY_TIERS[activeAcadTier] || ACADEMY_TIERS.premium;

      if (rosterReadout) {
        rosterReadout.textContent = `${students.toLocaleString()} Students`;
      }

      const unitRate = activeAcadTier === 'enterprise'
        ? (students <= 1000 ? cfg.perMemberLow : cfg.perMemberHigh)
        : cfg.perMemberLow;

      const rawRecurring = cfg.baseMonthly + students * unitRate;
      const rawFirstMonth = cfg.firstMonthBase + students * unitRate;

      const multiplier = foundingDiscount ? 0.75 : 1.0;
      const finalRecurring = rawRecurring * multiplier;
      const finalFirstMonth = rawFirstMonth * multiplier;

      if (acadCostEl) {
        acadCostEl.textContent = `$${finalRecurring.toFixed(2)}/mo`;
      }

      if (acadSubCostEl) {
        if (activeAcadTier === 'enterprise') {
          acadSubCostEl.textContent = `1st Month Onboarding: $${finalFirstMonth.toFixed(2)} ($${cfg.firstMonthBase.toFixed(2)} base + ${students} × $${unitRate.toFixed(2)})${foundingDiscount ? ' · 25% Founding Discount Applied' : ''}`;
        } else {
          acadSubCostEl.textContent = `Base $${cfg.baseMonthly.toFixed(2)} + (${students} × $${unitRate.toFixed(2)})${foundingDiscount ? ' · 25% OFF Founding Applied' : ''}`;
        }
      }

      const tokInfo = cfg.guildTokensFn(students);
      if (acadTokensEl) acadTokensEl.textContent = `${tokInfo.tokens} Guild AI Tokens / mo`;
      if (acadTokensFormulaEl) acadTokensFormulaEl.textContent = tokInfo.formula;
      if (acadAdminsEl) acadAdminsEl.textContent = `${cfg.admins} · ${cfg.mentors}`;
      if (acadAddonsEl) acadAddonsEl.textContent = cfg.addons;

      if (acadCapAlertEl) {
        if (students > cfg.maxMembers) {
          acadCapAlertEl.hidden = false;
          acadCapAlertEl.textContent = `${cfg.name} supports up to ${cfg.maxMembers.toLocaleString()} members. Select Academy ${students <= 500 ? 'Premium' : students <= 1000 ? 'Supreme' : 'Enterprise'} for ${students.toLocaleString()} students.`;
        } else {
          acadCapAlertEl.hidden = true;
          acadCapAlertEl.textContent = '';
        }
      }
    }

    if (rosterSlider) {
      rosterSlider.addEventListener('input', updateAcademyCalculator);
    }

    tierBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeAcadTier = btn.getAttribute('data-acad-tier') || 'premium';
        tierBtns.forEach((other) => {
          const on = other === btn;
          other.classList.toggle('is-active', on);
          other.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        updateAcademyCalculator();
      });
    });

    if (foundingBtn) {
      foundingBtn.addEventListener('click', () => {
        foundingDiscount = !foundingDiscount;
        foundingBtn.classList.toggle('is-active', foundingDiscount);
        foundingBtn.setAttribute('aria-pressed', foundingDiscount ? 'true' : 'false');
        foundingBtn.textContent = foundingDiscount
          ? '25% OFF Active (First 5 Founding Academies)'
          : 'Apply 25% OFF (3 Months)';
        updateAcademyCalculator();
      });
    }

    updateAcademyCalculator();

    // ----------------------------------------------------------------------
    // Section 5A: 2-Tab PAYG Storefront (Core 8 vs Shadow Bots 5)
    // ----------------------------------------------------------------------
    const paygTabs = Array.from(document.querySelectorAll('[data-payg-tab]'));
    const paygPanels = Array.from(document.querySelectorAll('[data-payg-panel]'));

    paygTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-payg-tab') || 'core';
        paygTabs.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        paygPanels.forEach((panel) => {
          const match = panel.getAttribute('data-payg-panel') === key;
          panel.hidden = !match;
        });
      });
    });

    // ----------------------------------------------------------------------
    // Section 5B: Interactive Semantic Token Meter Simulator
    // ----------------------------------------------------------------------
    const meterQueryBtns = Array.from(document.querySelectorAll('[data-meter-query]'));
    const meterModelBtns = Array.from(document.querySelectorAll('[data-meter-model]'));
    const meterNRow = document.getElementById('meter-n-row');
    const meterNSlider = document.getElementById('meter-n-slider');
    const meterNReadout = document.getElementById('meter-n-readout');
    const meterDeductEl = document.getElementById('meter-deduction');
    const meterExplainEl = document.getElementById('meter-explain');
    const meterJsonEl = document.getElementById('meter-telemetry-json');

    let currentQueryType = 'standard';
    let currentModelTier = '1x';

    function updateTokenMeter() {
      const nVal = meterNSlider ? Number(meterNSlider.value) : 3;
      if (meterNReadout) meterNReadout.textContent = `N = ${nVal} Bundled Questions`;
      if (meterNRow) meterNRow.hidden = currentQueryType !== 'multi';

      const mult = currentModelTier === '2x' ? 2 : 1;
      let baseUnits = 1;
      let ruleName = 'Standard Socratic 1x';
      let note = 'Single mathematical prompt verified by Tier 1/Tier 2 pipeline.';

      if (currentQueryType === 'greeting') {
        baseUnits = 0;
        ruleName = 'Greeting / Thanks / Meta Ack';
        note = 'Conversational courtesies never deduct Semantic Tokens regardless of active model.';
      } else if (currentQueryType === 'bigint') {
        baseUnits = 0;
        ruleName = 'Client BigInt Offload';
        note = 'Miller-Rabin primality & Pollard Rho run locally in browser JavaScript BigInt at 0 cost.';
      } else if (currentQueryType === 'clarify') {
        baseUnits = 1;
        ruleName = 'Duplicate Clarification (-1 flat)';
        note = 'Repeated follow-up clarifications on the same problem context are capped at -1 flat unit.';
      } else if (currentQueryType === 'multi') {
        baseUnits = nVal;
        ruleName = `Multi-Query Bundled (-${nVal} base units)`;
        note = `Prompt spans ${nVal} distinct Olympiad questions; TokenMeter scales strictly by semantic sub-query count.`;
      }

      const finalTokens = baseUnits === 0
        ? 0
        : currentQueryType === 'clarify' && currentModelTier === '1x'
          ? 1
          : baseUnits * mult;

      if (meterDeductEl) {
        meterDeductEl.textContent = finalTokens === 0 ? '0 Semantic Tokens' : `-${finalTokens} Semantic Token${finalTokens === 1 ? '' : 's'}`;
        meterDeductEl.style.color = finalTokens === 0
          ? 'var(--accent-cyan)'
          : currentModelTier === '2x'
            ? 'var(--accent-violet)'
            : 'var(--accent-emerald)';
      }

      if (meterExplainEl) {
        meterExplainEl.textContent = `${ruleName} × ${currentModelTier === '2x' && baseUnits > 0 ? '2x Hybrid Multiplier' : '1x Standard'} -> Deducts ${finalTokens} token${finalTokens === 1 ? '' : 's'}. ${note}`;
      }

      if (meterJsonEl) {
        const envelope = {
          engine: 'E-24 TokenMeter (QPRT-4)',
          query_classification: currentQueryType,
          bundled_queries_n: currentQueryType === 'multi' ? nVal : 1,
          model_route: baseUnits === 0 && currentQueryType === 'bigint'
            ? 'client_bigint_offload'
            : currentModelTier === '2x'
              ? 'qwen_math + claude_fallback[upcoming] + sympy'
              : 'gemini_pro_flash + groq_100%_ensurance',
          multiplier: baseUnits === 0 ? '0x (Zero-Rated)' : `${mult}x`,
          tokens_deducted: finalTokens,
          wallet_fallback_eligible: true,
          pack_expiration: 'never_expires'
        };
        meterJsonEl.textContent = JSON.stringify(envelope, null, 2);
      }
    }

    meterQueryBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentQueryType = btn.getAttribute('data-meter-query') || 'standard';
        meterQueryBtns.forEach((other) => {
          const on = other === btn;
          other.classList.toggle('is-active', on);
          other.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        updateTokenMeter();
      });
    });

    meterModelBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentModelTier = btn.getAttribute('data-meter-model') || '1x';
        meterModelBtns.forEach((other) => {
          const on = other === btn;
          other.classList.toggle('is-active', on);
          other.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        updateTokenMeter();
      });
    });

    if (meterNSlider) {
      meterNSlider.addEventListener('input', updateTokenMeter);
    }

    updateTokenMeter();

    // ----------------------------------------------------------------------
    // Section 6: Billing & Merit FAQ Accordion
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
    document.addEventListener('DOMContentLoaded', initUsagePage);
  } else {
    initUsagePage();
  }
})();

/* ==========================================================================
   Arithmo-Edge · AI Core — Global Navigation Shell, Dynamic Relative Path
   Resolver & 42-Engine Live Ctrl+K Command Search
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Dynamic relative-path resolver:
   * Reads `data-base` on <body> ('.' for root index.html, '..' for ./routing/, ./engines/, etc.)
   * and normalizes relative subfolder paths cleanly for both root and nested pages.
   */
  function getBasePrefix() {
    const body = document.body;
    const raw = (body && body.getAttribute('data-base')) || '.';
    return raw.replace(/\/+$/, '');
  }

  function resolvePath(relativePath) {
    if (/^(https?:|mailto:|#)/i.test(relativePath)) return relativePath;
    const clean = relativePath.replace(/^\.\//, '');
    const base = getBasePrefix();
    return `${base}/${clean}`;
  }

  /**
   * Pre-indexed Canonical Knowledge Base
   * - 42 Engines (2 + 2 + 24 + 12 + 1 + 1 = 42)
   * - 5-Tier Hybrid Routing + Client BigInt Offload
   * - Personal, Guild AI, PAYG Packs & Token Meter
   * - QPRT-4 & Security Ops Modules
   */
  const ARITHMO_INDEX = [
    // 01. Personal & Guild Mentors (2)
    { id: 'E-01', group: 'engines', badge: '01', tone: 'emerald', title: 'Arithmo Personal AI', category: '01 · Personal & Guild Mentors', desc: 'Subsite #8: Socratic mentor, upsolving, AES-256 Soft-Pinch, strict T-0 live contest lockout.', url: 'engines/#engine-01-arithmo-personal-ai', tags: 'subsite 8 socratic upsolving soft-pinch t-0 lockout' },
    { id: 'E-02', group: 'engines', badge: '02', tone: 'emerald', title: 'Arithmo Guild AI', category: '01 · Personal & Guild Mentors', desc: 'Subsite #9: Institutional cohort tutor, Edu Labs, Batch Radar, Dual-Handle @user-academy routing.', url: 'engines/#engine-02-arithmo-guild-ai', tags: 'subsite 9 cohort tutor edu labs batch radar dual-handle academy' },

    // 02. Hybrid Foundation Models (2 Core Tiers)
    { id: 'E-03', group: 'engines', badge: '03', tone: 'emerald', title: 'Gemini (Pro & Flash) + Groq', category: '02 · Hybrid Foundation Models', desc: 'Tier 1 Easy/Socratic 1x + Groq 100% ultra-fast verification ensurance.', url: 'engines/#engine-03-gemini-groq', tags: 'tier 1 easy socratic 1x groq verification ensurance' },
    { id: 'E-04', group: 'engines', badge: '04', tone: 'violet', title: 'Qwen-Math + Claude Fallback + NumPy/SymPy', category: '02 · Hybrid Foundation Models', desc: 'Tier 2 Harder Olympiad proofs 2x, Claude frontier fallback [Upcoming], and isolated Python/NumPy/SymPy deterministic symbolic sandbox.', url: 'engines/#engine-04-qwen-claude-sympy', tags: 'tier 2 olympiad proofs 2x claude fallback upcoming numpy sympy sandbox' },

    // 03. QPRT-4 Integrity Guardians (24)
    { id: 'E-05', group: 'engines', badge: '05', tone: 'emerald', title: 'PlagioGuard', category: '03 · QPRT-4 Integrity Guardians', desc: '>75% AoPS/historical similarity block.', url: 'engines/#engine-05-plagioguard', tags: 'qprt-4 plagiarism aops similarity block 75%' },
    { id: 'E-06', group: 'engines', badge: '06', tone: 'cyan', title: 'AxiomCheck', category: '03 · QPRT-4 Integrity Guardians', desc: '100% SymPy proof & boundary check.', url: 'engines/#engine-06-axiomcheck', tags: 'qprt-4 sympy proof boundary check 100%' },
    { id: 'E-07', group: 'engines', badge: '07', tone: 'amber', title: 'PulseWatcher', category: '03 · QPRT-4 Integrity Guardians', desc: 'Keystroke cadence, focus switches, 30s leak hot-swap + 10m bonus.', url: 'engines/#engine-07-pulsewatcher', tags: 'qprt-4 keystroke cadence focus 30s leak hot-swap 10m bonus' },
    { id: 'E-08', group: 'engines', badge: '08', tone: 'emerald', title: 'NightWarden', category: '03 · QPRT-4 Integrity Guardians', desc: 'Off-peak integrity sweeps & overnight audits.', url: 'engines/#engine-08-nightwarden', tags: 'qprt-4 off-peak integrity sweeps overnight audits' },
    { id: 'E-09', group: 'engines', badge: '09', tone: 'cyan', title: 'GridShield', category: '03 · QPRT-4 Integrity Guardians', desc: 'Cloudflare Worker DDoS/DOM protection & 30s outage clock freeze via 10s pings.', url: 'engines/#engine-09-gridshield', tags: 'qprt-4 cloudflare worker ddos dom 30s outage freeze 10s pings' },
    { id: 'E-10', group: 'engines', badge: '10', tone: 'emerald', title: 'ChronoVault', category: '03 · QPRT-4 Integrity Guardians', desc: 'SHA-256 submission locks, photo upload timer pause, SymPy global rejudges.', url: 'engines/#engine-10-chronovault', tags: 'qprt-4 sha-256 submission lock photo timer pause sympy rejudges' },
    { id: 'E-11', group: 'engines', badge: '11', tone: 'emerald', title: 'AppealTriage', category: '03 · QPRT-4 Integrity Guardians', desc: '4-Step Forensic Appeal evidence packets.', url: 'engines/#engine-11-appealtriage', tags: 'qprt-4 forensic appeal 4-step evidence packets' },
    { id: 'E-12', group: 'engines', badge: '12', tone: 'emerald', title: 'HonestyScore', category: '03 · QPRT-4 Integrity Guardians', desc: 'Longitudinal trust index & 11-Flag tracking.', url: 'engines/#engine-12-honestyscore', tags: 'qprt-4 trust index 11-flag tracking' },
    { id: 'E-13', group: 'engines', badge: '13', tone: 'amber', title: 'CollusionHunter', category: '03 · QPRT-4 Integrity Guardians', desc: 'Win-trading & multi-account boosting detection.', url: 'engines/#engine-13-collusionhunter', tags: 'qprt-4 win-trading multi-account boosting collusion' },
    { id: 'E-14', group: 'engines', badge: '14', tone: 'amber', title: 'ResellerShield', category: '03 · QPRT-4 Integrity Guardians', desc: '5-Layer Anti-Reselling Shield & Guild Token Watermarking.', url: 'engines/#engine-14-resellershield', tags: 'qprt-4 anti-reselling 5-layer guild token watermarking' },
    { id: 'E-15', group: 'engines', badge: '15', tone: 'amber', title: 'BanAudit', category: '03 · QPRT-4 Integrity Guardians', desc: 'Flag 11 permanent ban & 4-Signal Alt Neutralization verification.', url: 'engines/#engine-15-banaudit', tags: 'qprt-4 flag 11 permanent ban 4-signal alt neutralization' },
    { id: 'E-16', group: 'engines', badge: '16', tone: 'emerald', title: 'GuideCurator', category: '03 · QPRT-4 Integrity Guardians', desc: 'Community guidebooks & +2 Contribution ELO.', url: 'engines/#engine-16-guidecurator', tags: 'qprt-4 community guidebooks +2 contribution elo' },
    { id: 'E-17', group: 'engines', badge: '17', tone: 'emerald', title: 'SuggestionMiner', category: '03 · QPRT-4 Integrity Guardians', desc: 'Errata & feature clustering.', url: 'engines/#engine-17-suggestionminer', tags: 'qprt-4 errata feature clustering' },
    { id: 'E-18', group: 'engines', badge: '18', tone: 'emerald', title: 'BlogScout', category: '03 · QPRT-4 Integrity Guardians', desc: 'KaTeX article originality & +5 Blog-to-Lab ELO.', url: 'engines/#engine-18-blogscout', tags: 'qprt-4 katex article originality +5 blog-to-lab elo' },
    { id: 'E-19', group: 'engines', badge: '19', tone: 'emerald', title: 'ForumModerator', category: '03 · QPRT-4 Integrity Guardians', desc: '2000+ Expert Q&A anti-spoiler & spam guard.', url: 'engines/#engine-19-forummoderator', tags: 'qprt-4 2000+ expert q&a anti-spoiler spam guard' },
    { id: 'E-20', group: 'engines', badge: '20', tone: 'cyan', title: 'ProofGrader', category: '03 · QPRT-4 Integrity Guardians', desc: '0–7 Olympiad rubric LaTeX proof grading & T+12h Find the Flaw verdicts.', url: 'engines/#engine-20-proofgrader', tags: 'qprt-4 0-7 olympiad rubric latex proof grading t+12h find the flaw' },
    { id: 'E-21', group: 'engines', badge: '21', tone: 'emerald', title: 'TagArchitect', category: '03 · QPRT-4 Integrity Guardians', desc: 'Zero-Fragmentation Olympiad Tag policy across 5 Core Arenas.', url: 'engines/#engine-21-tagarchitect', tags: 'qprt-4 zero-fragmentation olympiad tag 5 core arenas' },
    { id: 'E-22', group: 'engines', badge: '22', tone: 'emerald', title: 'AcademyKYB', category: '03 · QPRT-4 Integrity Guardians', desc: 'Institutional KYB & 20th ELO System Dual-Layer Academy ELO.', url: 'engines/#engine-22-academykyb', tags: 'qprt-4 institutional kyb 20th elo dual-layer academy elo' },
    { id: 'E-23', group: 'engines', badge: '23', tone: 'emerald', title: 'BatchRadar', category: '03 · QPRT-4 Integrity Guardians', desc: 'Cohort-wide conceptual weakness heatmaps for 100–2,000+ students.', url: 'engines/#engine-23-batchradar', tags: 'qprt-4 cohort weakness heatmaps 100 2000 students' },
    { id: 'E-24', group: 'engines', badge: '24', tone: 'emerald', title: 'TokenMeter', category: '03 · QPRT-4 Integrity Guardians', desc: 'Semantic token billing: 0 greeting, -1 duplicate clarify, -N multi-query, 2x Hybrid.', url: 'engines/#engine-24-tokenmeter', tags: 'qprt-4 semantic token billing 0 greeting -1 clarify -n multi-query 2x hybrid' },
    { id: 'E-25', group: 'engines', badge: '25', tone: 'emerald', title: 'WalletLedger', category: '03 · QPRT-4 Integrity Guardians', desc: 'Closed-loop Arithmo Wallet +10% top-up reconciliation.', url: 'engines/#engine-25-walletledger', tags: 'qprt-4 closed-loop arithmo wallet +10% top-up reconciliation' },
    { id: 'E-26', group: 'engines', badge: '26', tone: 'amber', title: 'ShadowBot', category: '03 · QPRT-4 Integrity Guardians', desc: 'Silent shadow-graded sandbox for suspected bots/11-Flag accounts.', url: 'engines/#engine-26-shadowbot', tags: 'qprt-4 shadow-graded sandbox suspected bots 11-flag' },
    { id: 'E-27', group: 'engines', badge: '27', tone: 'violet', title: 'HQStrategist', category: '03 · QPRT-4 Integrity Guardians', desc: 'Mon–Sun cadence scheduling & Total + 1 audits.', url: 'engines/#engine-27-hqstrategist', tags: 'qprt-4 mon-sun cadence total + 1 audits' },
    { id: 'E-28', group: 'engines', badge: '28', tone: 'emerald', title: 'ComplianceGuard AI', category: '03 · QPRT-4 Integrity Guardians', desc: '14-Point Legal Shield & 24-hour Zero-PII JSONL scrubbing.', url: 'engines/#engine-28-complianceguard-ai', tags: 'qprt-4 14-point legal shield 24-hour zero-pii jsonl scrubbing' },

    // 04. Question-Forge & Anti-LLM (12)
    { id: 'E-29', group: 'engines', badge: '29', tone: 'emerald', title: 'GoldenVault Miner', category: '04 · Question-Forge & Anti-LLM', desc: 'Read-Only GitHub PAT + Cloudflare Worker ingestion of private 5×4 Schema v1.2 vaults.', url: 'engines/#engine-29-goldenvault-miner', tags: 'forge github pat cloudflare worker 5x4 schema v1.2' },
    { id: 'E-30', group: 'engines', badge: '30', tone: 'emerald', title: 'ArchiveSynthesizer', category: '04 · Question-Forge & Anti-LLM', desc: 'Abstract motif extraction from BdMO, IMO, APMO, Putnam, RMM, BMO.', url: 'engines/#engine-30-archivesynthesizer', tags: 'forge motif extraction bdmo imo apmo putnam rmm bmo' },
    { id: 'E-31', group: 'engines', badge: '31', tone: 'emerald', title: 'TheoremFusion', category: '04 · Question-Forge & Anti-LLM', desc: 'Multi-domain lemma composition.', url: 'engines/#engine-31-theoremfusion', tags: 'forge multi-domain lemma composition' },
    { id: 'E-32', group: 'engines', badge: '32', tone: 'amber', title: 'AdversarialRedTeam AI', category: '04 · Question-Forge & Anti-LLM', desc: 'Edge-case & frontier LLM resistance attacks.', url: 'engines/#engine-32-adversarialredteam-ai', tags: 'forge edge-case frontier llm resistance attacks' },
    { id: 'E-33', group: 'engines', badge: '33', tone: 'emerald', title: 'IntuitionForge AI', category: '04 · Question-Forge & Anti-LLM', desc: 'Human insight over brute-force expansion.', url: 'engines/#engine-33-intuitionforge-ai', tags: 'forge human insight brute-force' },
    { id: 'E-34', group: 'engines', badge: '34', tone: 'emerald', title: 'LogicMutator', category: '04 · Question-Forge & Anti-LLM', desc: 'Parametric mutations & 30s emergency hot-swaps.', url: 'engines/#engine-34-logicmutator', tags: 'forge parametric mutations 30s emergency hot-swaps' },
    { id: 'E-35', group: 'engines', badge: '35', tone: 'amber', title: 'TrapWeaver', category: '04 · Question-Forge & Anti-LLM', desc: 'Anti-LLM structural traps.', url: 'engines/#engine-35-trapweaver', tags: 'forge anti-llm structural traps' },
    { id: 'E-36', group: 'engines', badge: '36', tone: 'cyan', title: 'SymPyVeritas', category: '04 · Question-Forge & Anti-LLM', desc: 'Deterministic Forge Total + 1 verification.', url: 'engines/#engine-36-sympyveritas', tags: 'forge deterministic sympy total + 1 verification' },
    { id: 'E-37', group: 'engines', badge: '37', tone: 'emerald', title: 'DifficultyCalibrator', category: '04 · Question-Forge & Anti-LLM', desc: '0–3000+ ELO curve calibration.', url: 'engines/#engine-37-difficultycalibrator', tags: 'forge 0-3000+ elo curve calibration' },
    { id: 'E-38', group: 'engines', badge: '38', tone: 'emerald', title: 'QuantumShuffler', category: '04 · Question-Forge & Anti-LLM', desc: 'Isomorphic variable randomization & 2 standby reserves/segment.', url: 'engines/#engine-38-quantumshuffler', tags: 'forge isomorphic variable randomization 2 standby reserves' },
    { id: 'E-39', group: 'engines', badge: '39', tone: 'cyan', title: 'TelemetryReshaper', category: '04 · Question-Forge & Anti-LLM', desc: 'LaTeX/GeoGebra scaffolding adaptation.', url: 'engines/#engine-39-telemetryreshaper', tags: 'forge latex geogebra scaffolding adaptation' },
    { id: 'E-40', group: 'engines', badge: '40', tone: 'emerald', title: 'WeaknessTargetedGen AI', category: '04 · Question-Forge & Anti-LLM', desc: 'Unrated practice targeting weak tags.', url: 'engines/#engine-40-weaknesstargetedgen-ai', tags: 'forge unrated practice weak tags' },

    // 05. Alert AI (1)
    { id: 'E-41', group: 'engines', badge: '41', tone: 'amber', title: 'Arithmo Alert AI', category: '05 · Alert AI', desc: 'AES-256-GCM blinded Soft-Pinch warnings: SP-409 (4.8s Gaze Drift), SP-412 (LaTeX Entropy Paste Burst), SP-418 (3-Axis Audio Trap).', url: 'engines/#engine-41-arithmo-alert-ai', tags: 'aes-256-gcm soft-pinch sp-409 sp-412 sp-418 gaze drift latex entropy audio trap' },

    // 06. Headquarters AI (1)
    { id: 'E-42', group: 'engines', badge: '42', tone: 'violet', title: 'Headquarters AI', category: '06 · Headquarters AI', desc: 'Subsite #12 Supreme Command Overlord AI, strictly exclusive to 750+ Chief Arbiters & 1000+ Prime Sovereigns.', url: 'engines/#engine-42-headquarters-ai', tags: 'subsite 12 supreme command 750+ chief arbiters 1000+ prime sovereigns' },

    // Routing Tiers & Math Sandbox (6)
    { id: 'R-01', group: 'routing', badge: 'T1', tone: 'emerald', title: 'Gemini (Pro & Flash)', category: 'Routing Pipeline · Tier 1', desc: 'Easy / Socratic 1x mentoring, conceptual hints, and rapid upsolving guidance.', url: 'routing/#gemini', tags: 'routing tier 1 gemini pro flash easy socratic 1x' },
    { id: 'R-02', group: 'routing', badge: 'T1+', tone: 'emerald', title: 'Groq Ultra-Fast Engine', category: 'Routing Pipeline · Verification', desc: '100% Ensurance Cross-Check 1x latency-critical verification pass.', url: 'routing/#groq', tags: 'routing groq 100% ensurance cross-check 1x' },
    { id: 'R-03', group: 'routing', badge: 'T2', tone: 'violet', title: 'Qwen-Math Specialist', category: 'Routing Pipeline · Tier 2', desc: 'Harder Olympiad proofs 2x multi-step algebraic and number theory reasoning.', url: 'routing/#qwen-math', tags: 'routing qwen-math harder olympiad proofs 2x' },
    { id: 'R-04', group: 'routing', badge: 'T3', tone: 'violet', title: 'Claude Frontier Fallback', category: 'Routing Pipeline · Tier 3', desc: 'Hardest Tier Fallback [Upcoming] for deepest Olympiad synthesis edge cases.', url: 'routing/#claude', tags: 'routing claude frontier fallback hardest tier upcoming' },
    { id: 'R-05', group: 'routing', badge: 'SYM', tone: 'cyan', title: 'NumPy + SymPy Sandbox', category: 'Routing Pipeline · Symbolic Core', desc: '100% Deterministic Symbolic Core isolated Python execution for exact proofs & bounds.', url: 'routing/#numpy-sympy', tags: 'routing numpy sympy sandbox 100% deterministic symbolic core' },
    { id: 'R-06', group: 'routing', badge: 'DOM', tone: 'cyan', title: 'Client BigInt Offload', category: 'Routing Pipeline · Zero-Token', desc: 'Zero-token browser Miller-Rabin primality & Pollard’s Rho factorization.', url: 'routing/#client-bigint', tags: 'routing client bigint offload zero-token miller-rabin pollard rho' },

    // Usage, Personal Tiers, Academy Quotas, PAYG & Token Meter
    { id: 'Q-01', group: 'usage', badge: '$0', tone: 'emerald', title: 'Free Plan', category: 'Personal Tiers', desc: '$0.00/mo · 5 queries/mo (General 1x), 10 Shadow Bots/mo.', url: 'usage/#usage-limits', tags: 'free plan 0.00 5 queries 10 shadow bots' },
    { id: 'Q-02', group: 'usage', badge: '$2.99', tone: 'emerald', title: 'Plus Plan (Free @ 100+ HQ ELO)', category: 'Personal Tiers & Merit', desc: '$2.99/mo · 40 queries/mo (General 1x), 20 Shadow Bots/mo. Unlocked free at 100+ HQ ELO.', url: 'usage/#governance-merit', tags: 'plus plan 2.99 100+ hq elo 40 queries 20 shadow bots' },
    { id: 'Q-03', group: 'usage', badge: '$5.99', tone: 'emerald', title: 'Pro Plan (Free @ 300+ HQ ELO)', category: 'Personal Tiers & Merit', desc: '$5.99/mo · 150 queries/mo (120 General 1x + 30 Premium Hybrid 2x), 50 Shadow Bots/mo.', url: 'usage/#governance-merit', tags: 'pro plan 5.99 300+ hq elo 150 queries 120 general 30 premium hybrid 2x 50 shadow bots' },
    { id: 'Q-04', group: 'usage', badge: '$12.99', tone: 'violet', title: 'Singularity Plan (Free @ 750+ HQ ELO)', category: 'Personal Tiers & Merit', desc: '$12.99/mo · 100% Unlimited (1x & 2x Hybrid), 150 Shadow Bots/mo. Free at 750+ HQ ELO.', url: 'usage/#governance-merit', tags: 'singularity plan 12.99 750+ hq elo unlimited 150 shadow bots' },
    { id: 'Q-05', group: 'usage', badge: '1000+', tone: 'violet', title: 'Prime Sovereign Merit Tier', category: 'Governance & Merit', desc: '1000+ HQ ELO · 100% Unlimited All Plans, PAYG Packs & Supreme Headquarters AI access.', url: 'usage/#governance-merit', tags: 'prime sovereign 1000+ hq elo unlimited all plans payg headquarters ai' },
    { id: 'Q-06', group: 'usage', badge: 'GUILD', tone: 'emerald', title: 'Academy Guild AI Quotas', category: 'Institutional Tiers', desc: 'General ($29.99+$0.99/member, max 100, 20 msgs), Premium ($49.99+$2.99/member, max 500, 80 msgs + Batch Radar), Supreme ($79.99+$6.99/member, max 1,000, 200 msgs), Enterprise ($149.99 1st mo / $79.99 base + $5.99/<1k or $7.99/>1k, unlimited).', url: 'usage/#academy-quotas', tags: 'academy guild ai general premium supreme enterprise batch radar' },
    { id: 'Q-07', group: 'usage', badge: 'PAYG', tone: 'emerald', title: 'Permanent Pay-As-You-Go Packs', category: 'PAYG Packs (Never Expire)', desc: 'AI General Starter ($0.99 · 20 tokens), AI Premium 2x Deep ($2.99 · 30 tokens), 24h AI Grandmaster Sprint ($3.99 · 24h unlimited), Shadow Bot packs ($0.99–$3.49).', url: 'usage/#payg-packs', tags: 'payg packs never expire general starter 0.99 premium deep 2.99 grandmaster sprint 3.99 shadow bot' },
    { id: 'Q-08', group: 'usage', badge: 'METER', tone: 'cyan', title: 'Semantic Token Meter', category: 'Billing Architecture', desc: '0 tokens for greetings, -1 token duplicate clarify, -N multi-query, 2x Hybrid multiplier.', url: 'usage/#token-meter', tags: 'token meter 0 greeting -1 duplicate clarify -n multi-query 2x hybrid' },

    // Security & Operations (QPRT-4 Modules)
    { id: 'S-01', group: 'security', badge: 'SEC', tone: 'emerald', title: 'Zero-Copy Genome Distillation', category: 'Security & Ops', desc: 'Zero-PII telemetry extraction preserving problem DNA without exposing user identity.', url: 'security/#zero-copy-genome', tags: 'security zero-copy genome distillation zero-pii' },
    { id: 'S-02', group: 'security', badge: 'LOCK', tone: 'amber', title: 'Contest T-0 Hard-Lock & Proxy', category: 'Security & Ops', desc: 'Strict T-0 live contest AI lockout enforcing competitive integrity across Personal & Guild sessions.', url: 'security/#t0-hard-lock', tags: 'security contest t-0 hard-lock proxy lockout' },
    { id: 'S-03', group: 'security', badge: 'SIM', tone: 'amber', title: 'Soft-Pinch Warning Simulator', category: 'Security & Ops · QPRT-4', desc: 'Interactive AES-256-GCM blinded Soft-Pinch codes: SP-409 (4.8s Gaze Drift), SP-412 (LaTeX Entropy Paste Burst), SP-418 (3-Axis Audio Trap).', url: 'security/#soft-pinch-simulator', tags: 'security soft-pinch simulator sp-409 sp-412 sp-418 aes-256-gcm' },
    { id: 'S-04', group: 'security', badge: 'VAULT', tone: 'cyan', title: 'GoldenVault & Schema v1.2', category: 'Security & Ops · Forge', desc: 'Read-Only GitHub PAT + Cloudflare Worker ingestion of private 5×4 Schema v1.2 Olympiad vaults.', url: 'security/#goldenvault-schema', tags: 'security goldenvault 5x4 schema v1.2 github pat cloudflare worker' },
    { id: 'S-05', group: 'security', badge: '14PT', tone: 'emerald', title: '14-Point Legal Shield', category: 'Security & Ops · Compliance', desc: 'Bangladesh Bank FX/PRC, NBR e-TIN, Zero-NID Data Minimization, Lemon Squeezy MoR VAT, COPPA/GDPR-K, 24h Zero-PII JSONL scrub.', url: 'security/#legal-shield', tags: 'security 14-point legal shield bangladesh bank fx prc nbr e-tin zero-nid lemon squeezy mor vat coppa gdpr-k 24h jsonl scrub' },

    // Canonical 100-Tier ELO Taxonomy & Track #19 HQ Merit Ranks
    { id: 'ELO-100', group: 'usage', badge: '100-TIER', tone: 'cyan', title: 'Canonical 100-Tier ELO Taxonomy', category: 'ELO Governance · Weighted Formula', desc: '60 Core Arena Titles (Number Theory, Algebra, Geometry, Combinatorics, Mixed Olympiad × 12 tiers) + 40 Macro, Merit & Academy Tiers (0.70 × Expert + 0.30 × General).', url: './#live-router', tags: '100-tier elo taxonomy congruence strategist projective archon omni-olympiad singularity overall all-rounder championship contribution academy' },
    { id: 'HQ-01', group: 'usage', badge: '100+ HQ', tone: 'emerald', title: '01 Core Sentinel (100+ HQ ELO)', category: 'Track #19 · HQ Merit ELO', desc: 'Post-induction merit seed (100+ HQ ELO): Unlocks Plus ($2.99/mo · 40 queries/mo) free.', url: 'usage/#governance-merit', tags: 'track 19 core sentinel 100+ hq elo plus free unlock' },
    { id: 'HQ-02', group: 'usage', badge: '300+ HQ', tone: 'emerald', title: '02 Problem Architect (300+ HQ ELO)', category: 'Track #19 · HQ Merit ELO', desc: '300+ HQ ELO: Unlocks Pro ($5.99/mo · 150 queries/mo, 30 Hybrid 2x) free.', url: 'usage/#governance-merit', tags: 'track 19 problem architect 300+ hq elo pro free unlock' },
    { id: 'HQ-03', group: 'usage', badge: '500+ HQ', tone: 'cyan', title: '03 Round Coordinator (500+ HQ ELO)', category: 'Track #19 · HQ Merit ELO', desc: '500+ HQ ELO: Unlocks Pro+ Priority queue routing free.', url: 'usage/#governance-merit', tags: 'track 19 round coordinator 500+ hq elo pro+ priority' },
    { id: 'HQ-04', group: 'usage', badge: '750+ HQ', tone: 'violet', title: '04 Chief Arbiter (750+ HQ ELO)', category: 'Track #19 · HQ Merit ELO', desc: '750+ HQ ELO: Unlocks Singularity ($12.99/mo Unlimited) + Headquarters AI on Subsite #12 free.', url: 'usage/#governance-merit', tags: 'track 19 chief arbiter 750+ hq elo singularity headquarters ai subsite 12' },
    { id: 'HQ-05', group: 'usage', badge: '1000+ HQ', tone: 'violet', title: '05 Prime Sovereign (1000+ HQ ELO)', category: 'Track #19 · HQ Merit ELO', desc: '1000+ HQ ELO (Top 3 · Flag-Immune): 100% Unlimited All Plans, PAYG Packs & Supreme Headquarters AI free.', url: 'usage/#governance-merit', tags: 'track 19 prime sovereign 1000+ hq elo top 3 flag-immune unlimited all plans payg' },
    { id: 'TRK-20', group: 'usage', badge: 'ACAD', tone: 'emerald', title: 'Track #20 Dual-Layer Academy ELO', category: 'Academy Tiers · @user-academy', desc: 'Group Divisions I–III (Rising Guild, Premier League, Sovereign Citadel) + Member Ranks (Induction Cohort to Sovereign Prime 1400+).', url: 'usage/#academy-quotas', tags: 'track 20 dual-layer academy elo division i ii iii rising guild premier league sovereign citadel basis vector galois vanguard sovereign prime' }
  ];

  window.ARITHMO_INDEX = ARITHMO_INDEX;
  window.ARITHMO_RESOLVE = resolvePath;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fuzzyScore(item, query) {
    if (!query) return 1;
    const q = query.trim().toLowerCase();
    if (!q) return 1;

    const title = item.title.toLowerCase();
    const id = item.id.toLowerCase();
    const cat = item.category.toLowerCase();
    const desc = item.desc.toLowerCase();
    const tags = item.tags.toLowerCase();
    const hay = `${id} ${title} ${cat} ${desc} ${tags}`;

    if (id === q || title === q) return 1000;
    if (title.startsWith(q)) return 600;
    if (title.includes(q)) return 420;
    if (id.includes(q)) return 360;
    if (tags.includes(q) || cat.includes(q)) return 260;
    if (desc.includes(q)) return 180;

    const tokens = q.split(/\s+/).filter(Boolean);
    if (tokens.length > 1 && tokens.every((t) => hay.includes(t))) {
      return 240;
    }

    let qi = 0;
    const target = `${title} ${tags}`;
    for (let i = 0; i < target.length && qi < q.length; i++) {
      if (target[i] === q[qi]) qi++;
    }
    if (qi === q.length) return 90;

    return 0;
  }

  function initArithmoShell() {
    const body = document.body;
    const activePage = (body && body.getAttribute('data-page')) || 'overview';

    // Apply dynamic relative path resolution to links carrying data-route
    document.querySelectorAll('a[data-route]').forEach((anchor) => {
      const target = anchor.getAttribute('data-route');
      if (target) anchor.setAttribute('href', resolvePath(target));
    });

    // 1. Sync active desktop tab & mobile accordion state
    document.querySelectorAll('[data-nav-page]').forEach((el) => {
      const match = el.getAttribute('data-nav-page') === activePage;
      el.classList.toggle('is-active', match);
    });

    document.querySelectorAll('[data-accordion-page]').forEach((acc) => {
      const match = acc.getAttribute('data-accordion-page') === activePage;
      acc.classList.toggle('is-active-section', match);
      if (match) {
        acc.classList.add('is-open');
        const btn = acc.querySelector('.ae-accordion-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'true');
      }
    });

    // 2. Desktop Mega-Dropdowns (Hover + Click + Keyboard + Outside Click)
    const navItems = Array.from(document.querySelectorAll('.ae-nav-item[data-dropdown]'));
    let closeTimer = null;

    function closeAllDropdowns(exceptItem) {
      navItems.forEach((item) => {
        if (item !== exceptItem) {
          item.classList.remove('is-open');
          const trig = item.querySelector('.ae-nav-trigger');
          if (trig) trig.setAttribute('aria-expanded', 'false');
        }
      });
    }

    function openDropdown(item) {
      clearTimeout(closeTimer);
      closeAllDropdowns(item);
      item.classList.add('is-open');
      const trig = item.querySelector('.ae-nav-trigger');
      if (trig) trig.setAttribute('aria-expanded', 'true');
    }

    navItems.forEach((item) => {
      const trigger = item.querySelector('.ae-nav-trigger');

      item.addEventListener('mouseenter', () => {
        if (window.innerWidth >= 960) openDropdown(item);
      });

      item.addEventListener('mouseleave', () => {
        if (window.innerWidth >= 960) {
          closeTimer = setTimeout(() => {
            item.classList.remove('is-open');
            if (trigger) trigger.setAttribute('aria-expanded', 'false');
          }, 120);
        }
      });

      if (trigger) {
        trigger.addEventListener('click', (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          const isOpen = item.classList.contains('is-open');
          if (isOpen) {
            closeAllDropdowns(null);
          } else {
            openDropdown(item);
          }
        });
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.ae-nav-item[data-dropdown]')) {
        closeAllDropdowns(null);
      }
    });

    // 3. Mobile Drawer & Accordions (<960px)
    const menuBtn = document.getElementById('ae-menu-toggle');
    const drawer = document.getElementById('ae-mobile-drawer');

    function setDrawerOpen(open) {
      if (!menuBtn || !drawer) return;
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      body.classList.toggle('ae-scroll-locked', open);
    }

    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
        setDrawerOpen(!isOpen);
      });

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawerOpen(false));
      });
    }

    document.querySelectorAll('.ae-accordion-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const accordion = btn.closest('.ae-accordion');
        if (!accordion) return;
        const willOpen = !accordion.classList.contains('is-open');
        accordion.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    // 4. Live Ctrl+K Command Search Modal
    const backdrop = document.getElementById('ae-search-backdrop');
    const searchInput = document.getElementById('ae-search-input');
    const resultsEl = document.getElementById('ae-search-results');
    const countEl = document.getElementById('ae-search-count');
    const filterButtons = Array.from(document.querySelectorAll('.ae-filter-tab'));
    const openTriggers = Array.from(document.querySelectorAll('[data-open-search]'));
    const closeTrigger = document.getElementById('ae-search-close');

    let currentGroup = 'all';
    let selectedIndex = 0;
    let currentMatches = [];
    let lastFocus = null;

    function getToneClass(tone) {
      if (tone === 'cyan') return 'ae-result-id--cyan';
      if (tone === 'violet') return 'ae-result-id--violet';
      if (tone === 'amber') return 'ae-result-id--amber';
      return '';
    }

    function renderResults() {
      if (!resultsEl || !countEl) return;
      const query = searchInput ? searchInput.value : '';

      const pool = currentGroup === 'all'
        ? ARITHMO_INDEX
        : ARITHMO_INDEX.filter((item) => item.group === currentGroup);

      currentMatches = pool
        .map((item) => ({ item, score: fuzzyScore(item, query) }))
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((entry) => entry.item);

      const visible = currentMatches.slice(0, 48);
      if (selectedIndex >= visible.length) selectedIndex = 0;

      countEl.textContent = `${currentMatches.length} result${currentMatches.length === 1 ? '' : 's'} indexed`;

      if (visible.length === 0) {
        resultsEl.innerHTML = `<div class="ae-modal-empty">No matching engines, routing tiers, or specifications for "<strong>${escapeHtml(query)}</strong>". Try searching <span class="font-mono">SymPy</span>, <span class="font-mono">SP-409</span>, <span class="font-mono">Qwen-Math</span>, or <span class="font-mono">Singularity</span>.</div>`;
        return;
      }

      resultsEl.innerHTML = visible
        .map((item, idx) => {
          const selectedClass = idx === selectedIndex ? ' is-selected' : '';
          const toneClass = getToneClass(item.tone);
          const resolvedHref = resolvePath(item.url);
          return `
            <a href="${escapeHtml(resolvedHref)}" class="ae-result-item${selectedClass}" role="option" aria-selected="${idx === selectedIndex ? 'true' : 'false'}" data-result-index="${idx}">
              <div class="ae-result-main">
                <span class="ae-result-id ${toneClass}">${escapeHtml(item.badge)}</span>
                <div class="ae-result-copy">
                  <div class="ae-result-title">
                    <span>${escapeHtml(item.title)}</span>
                    <span class="ae-result-cat">${escapeHtml(item.category)}</span>
                  </div>
                  <div class="ae-result-desc">${escapeHtml(item.desc)}</div>
                </div>
              </div>
              <span class="ae-result-route">${escapeHtml(resolvedHref)}</span>
            </a>
          `;
        })
        .join('');

      resultsEl.querySelectorAll('.ae-result-item').forEach((row) => {
        row.addEventListener('mouseenter', () => {
          selectedIndex = Number(row.getAttribute('data-result-index')) || 0;
          updateSelectedHighlight();
        });
        row.addEventListener('click', () => {
          closeSearchModal();
        });
      });
    }

    function updateSelectedHighlight() {
      if (!resultsEl) return;
      const items = resultsEl.querySelectorAll('.ae-result-item');
      items.forEach((el, idx) => {
        const active = idx === selectedIndex;
        el.classList.toggle('is-selected', active);
        el.setAttribute('aria-selected', active ? 'true' : 'false');
        if (active) {
          el.scrollIntoView({ block: 'nearest' });
        }
      });
    }

    function openSearchModal(initialGroup) {
      if (!backdrop) return;
      lastFocus = document.activeElement;
      setDrawerOpen(false);
      closeAllDropdowns(null);
      if (initialGroup) {
        currentGroup = initialGroup;
        filterButtons.forEach((btn) => {
          btn.classList.toggle('is-active', btn.getAttribute('data-group') === currentGroup);
        });
      }
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      body.classList.add('ae-scroll-locked');
      selectedIndex = 0;
      renderResults();
      if (searchInput) {
        setTimeout(() => searchInput.focus(), 10);
      }
    }

    function closeSearchModal() {
      if (!backdrop) return;
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      body.classList.remove('ae-scroll-locked');
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
      }
    }

    openTriggers.forEach((btn) => {
      btn.addEventListener('click', () => openSearchModal());
    });

    if (closeTrigger) {
      closeTrigger.addEventListener('click', closeSearchModal);
    }

    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeSearchModal();
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentGroup = btn.getAttribute('data-group') || 'all';
        selectedIndex = 0;
        filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderResults();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        selectedIndex = 0;
        renderResults();
      });
    }

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (backdrop && backdrop.classList.contains('is-open')) {
          closeSearchModal();
        } else {
          openSearchModal();
        }
        return;
      }

      if (e.key === 'Escape') {
        if (backdrop && backdrop.classList.contains('is-open')) {
          e.preventDefault();
          closeSearchModal();
          return;
        }
        closeAllDropdowns(null);
        setDrawerOpen(false);
        return;
      }

      if (backdrop && backdrop.classList.contains('is-open')) {
        const visibleCount = Math.min(currentMatches.length, 48);
        if (visibleCount === 0) return;

        if (e.key === 'ArrowDown') {
          e.preventDefault();
          selectedIndex = (selectedIndex + 1) % visibleCount;
          updateSelectedHighlight();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          selectedIndex = (selectedIndex - 1 + visibleCount) % visibleCount;
          updateSelectedHighlight();
        } else if (e.key === 'Enter') {
          const activeRow = resultsEl && resultsEl.querySelector('.ae-result-item.is-selected');
          if (activeRow) {
            e.preventDefault();
            closeSearchModal();
            window.location.href = activeRow.getAttribute('href') || resolvePath('');
          }
        }
      }
    });

    function highlightJsonString(raw) {
      const tokenRe = /"(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;
      let out = '';
      let lastIndex = 0;
      let match;

      while ((match = tokenRe.exec(raw)) !== null) {
        if (match.index > lastIndex) {
          out += `<span class="ae-jp">${escapeHtml(raw.slice(lastIndex, match.index))}</span>`;
        }
        const tok = match[0];
        let cls = 'ae-jn';
        if (tok.startsWith('"')) {
          const after = raw.slice(tokenRe.lastIndex);
          cls = /^\s*:/.test(after) ? 'ae-jk' : 'ae-js';
        } else if (tok === 'true' || tok === 'false' || tok === 'null') {
          cls = 'ae-jb';
        }
        out += `<span class="${cls}">${escapeHtml(tok)}</span>`;
        lastIndex = tokenRe.lastIndex;
      }

      if (lastIndex < raw.length) {
        out += `<span class="ae-jp">${escapeHtml(raw.slice(lastIndex))}</span>`;
      }
      return out;
    }

    function enhanceJsonTerminals() {
      const boxes = Array.from(document.querySelectorAll('.ae-json-box'));
      boxes.forEach((box, idx) => {
        if (!box.closest('.ae-terminal-card') && box.parentNode) {
          const wrapper = document.createElement('div');
          wrapper.className = 'ae-terminal-card';
          const bar = document.createElement('div');
          bar.className = 'ae-terminal-bar';
          const title = box.getAttribute('data-json-title')
            || (box.id === 'sim-telemetry-json' ? 'edge-proxy-telemetry.json' : `arithmo-envelope-0${idx + 1}.json`);
          bar.innerHTML = `<div class="ae-terminal-dots" aria-hidden="true"><span class="ae-terminal-dot ae-terminal-dot--red"></span><span class="ae-terminal-dot ae-terminal-dot--amber"></span><span class="ae-terminal-dot ae-terminal-dot--emerald"></span></div><span class="ae-terminal-file">${escapeHtml(title)}</span>`;
          box.parentNode.insertBefore(wrapper, box);
          wrapper.appendChild(bar);
          wrapper.appendChild(box);
        }

        const renderHighlighted = () => {
          if (box.dataset.aeRendering === '1') return;
          if (box.querySelector('.ae-jk, .ae-js, .ae-jn, .ae-jb')) return;
          const raw = box.textContent || '';
          if (!raw.trim()) return;
          box.dataset.aeRendering = '1';
          try {
            box.innerHTML = highlightJsonString(raw);
          } finally {
            box.dataset.aeRendering = '';
          }
        };

        renderHighlighted();
        const obs = new MutationObserver(() => {
          if (!box.querySelector('.ae-jk, .ae-js, .ae-jn, .ae-jb')) {
            renderHighlighted();
          }
        });
        obs.observe(box, { childList: true, characterData: true, subtree: true });
      });
    }

    function syncRangeSliders() {
      document.querySelectorAll('input[type="range"].ae-range').forEach((range) => {
        const updatePct = () => {
          const min = Number(range.min || 0);
          const max = Number(range.max || 100);
          const val = Number(range.value || 0);
          const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
          range.style.setProperty('--ae-range-pct', `${Math.max(0, Math.min(100, pct)).toFixed(2)}%`);
        };
        range.addEventListener('input', updatePct);
        updatePct();
      });
    }

    function initBentoSpotlight() {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      document.querySelectorAll('.bento-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
          card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
          card.style.setProperty('--spotlight-opacity', '1');
        });
        card.addEventListener('mouseleave', () => {
          card.style.setProperty('--spotlight-opacity', '0');
        });
      });
    }

    function initGsapChoreography() {
      if (typeof window.gsap === 'undefined') return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      if (ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
      }

      const heroSelectors = [
        '.ae-hero-pill',
        '.ae-hero-title',
        '.ae-hero-sub',
        '.ae-domain-strip',
        '.ae-hero-actions',
        '.ae-router-card',
        '.ae-hero .ae-kpi-card',
        '.ae-hero .ae-breakdown-pill',
        '.ae-hero .ae-charter-banner'
      ];
      const heroTargets = [];
      heroSelectors.forEach((sel) => {
        document.querySelectorAll(sel).forEach((el) => heroTargets.push(el));
      });

      if (heroTargets.length > 0) {
        gsap.from(heroTargets, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        });
      }

      if (ScrollTrigger) {
        document.querySelectorAll('.ae-section-head').forEach((head) => {
          gsap.from(head, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: head,
              start: 'top 88%',
              once: true
            }
          });
        });

        document.querySelectorAll('.bento-grid').forEach((grid) => {
          if (grid.closest('.ae-hero') || grid.closest('[hidden]') || grid.closest('[role="tabpanel"]')) {
            return;
          }
          const cards = Array.from(grid.children).filter((child) => {
            return !child.hasAttribute('hidden')
              && !child.classList.contains('ae-engine-card')
              && !child.classList.contains('ae-legal-card');
          });
          if (cards.length === 0) return;

          gsap.from(cards, {
            y: 26,
            opacity: 0,
            duration: 0.68,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: grid,
              start: 'top 86%',
              once: true
            }
          });
        });
      }

      document.querySelectorAll('[data-count-target]').forEach((el) => {
        const target = Number(el.getAttribute('data-count-target'));
        if (Number.isNaN(target)) return;
        const prefix = el.getAttribute('data-count-prefix') || '';
        const suffix = el.getAttribute('data-count-suffix') || '';
        const decimals = Number(el.getAttribute('data-count-decimals') || 0);
        const counter = { val: 0 };
        const animConfig = {
          val: target,
          duration: 1.3,
          ease: 'power2.out',
          onUpdate: () => {
            const formatted = decimals > 0
              ? counter.val.toFixed(decimals)
              : Math.round(counter.val).toLocaleString();
            el.textContent = `${prefix}${formatted}${suffix}`;
          }
        };
        if (ScrollTrigger && !el.closest('.ae-hero')) {
          animConfig.scrollTrigger = {
            trigger: el,
            start: 'top 90%',
            once: true
          };
        }
        gsap.to(counter, animConfig);
      });
    }

    enhanceJsonTerminals();
    syncRangeSliders();
    initBentoSpotlight();
    initGsapChoreography();

    window.ArithmoShell = {
      openSearch: openSearchModal,
      closeSearch: closeSearchModal,
      resolvePath
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initArithmoShell);
  } else {
    initArithmoShell();
  }
})();

import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Database,
  FileCode2,
  Hexagon,
  Lock,
  Package,
  Search,
  Shield,
  ShieldAlert,
  Star,
  Users,
} from 'lucide-react';

type SearchGroup = 'all' | 'engines' | 'routing' | 'usage' | 'security';
type Tone = 'emerald' | 'cyan' | 'violet' | 'amber';
type PageKey = 'overview' | 'routing' | 'engines' | 'usage' | 'security';

interface IndexEntry {
  id: string;
  group: Exclude<SearchGroup, 'all'>;
  badge: string;
  tone: Tone;
  title: string;
  category: string;
  desc: string;
  url: string;
  tags: string;
}

const ARITHMO_INDEX: IndexEntry[] = [
  // 01. Personal & Guild Mentors (2)
  {id: 'E-01', group: 'engines', badge: '01', tone: 'emerald', title: 'Arithmo Personal AI', category: '01 · Personal & Guild Mentors', desc: 'Subsite #8: Socratic mentor, upsolving, AES-256 Soft-Pinch, strict T-0 live contest lockout.', url: 'engines.html#engine-01-arithmo-personal-ai', tags: 'subsite 8 socratic upsolving soft-pinch t-0 lockout'},
  {id: 'E-02', group: 'engines', badge: '02', tone: 'emerald', title: 'Arithmo Guild AI', category: '01 · Personal & Guild Mentors', desc: 'Subsite #9: Institutional cohort tutor, Edu Labs, Batch Radar, Dual-Handle @user-academy routing.', url: 'engines.html#engine-02-arithmo-guild-ai', tags: 'subsite 9 cohort tutor edu labs batch radar dual-handle academy'},

  // 02. Hybrid Foundation Models (2 Core Tiers)
  {id: 'E-03', group: 'engines', badge: '03', tone: 'emerald', title: 'Gemini (Pro & Flash) + Groq', category: '02 · Hybrid Foundation Models', desc: 'Tier 1 Easy/Socratic 1x + Groq 100% ultra-fast verification ensurance.', url: 'engines.html#engine-03-gemini-groq', tags: 'tier 1 easy socratic 1x groq verification ensurance'},
  {id: 'E-04', group: 'engines', badge: '04', tone: 'violet', title: 'Qwen-Math + Claude Fallback + NumPy/SymPy', category: '02 · Hybrid Foundation Models', desc: 'Tier 2 Harder Olympiad proofs 2x, Claude frontier fallback [Upcoming], and isolated Python/NumPy/SymPy deterministic symbolic sandbox.', url: 'engines.html#engine-04-qwen-claude-sympy', tags: 'tier 2 olympiad proofs 2x claude fallback upcoming numpy sympy sandbox'},

  // 03. QPRT-4 Integrity Guardians (24)
  {id: 'E-05', group: 'engines', badge: '05', tone: 'emerald', title: 'PlagioGuard', category: '03 · QPRT-4 Integrity Guardians', desc: '>75% AoPS/historical similarity block.', url: 'engines.html#engine-05-plagioguard', tags: 'qprt-4 plagiarism aops similarity block 75%'},
  {id: 'E-06', group: 'engines', badge: '06', tone: 'cyan', title: 'AxiomCheck', category: '03 · QPRT-4 Integrity Guardians', desc: '100% SymPy proof & boundary check.', url: 'engines.html#engine-06-axiomcheck', tags: 'qprt-4 sympy proof boundary check 100%'},
  {id: 'E-07', group: 'engines', badge: '07', tone: 'amber', title: 'PulseWatcher', category: '03 · QPRT-4 Integrity Guardians', desc: 'Keystroke cadence, focus switches, 30s leak hot-swap + 10m bonus.', url: 'engines.html#engine-07-pulsewatcher', tags: 'qprt-4 keystroke cadence focus 30s leak hot-swap 10m bonus'},
  {id: 'E-08', group: 'engines', badge: '08', tone: 'emerald', title: 'NightWarden', category: '03 · QPRT-4 Integrity Guardians', desc: 'Off-peak integrity sweeps & overnight audits.', url: 'engines.html#engine-08-nightwarden', tags: 'qprt-4 off-peak integrity sweeps overnight audits'},
  {id: 'E-09', group: 'engines', badge: '09', tone: 'cyan', title: 'GridShield', category: '03 · QPRT-4 Integrity Guardians', desc: 'Cloudflare Worker DDoS/DOM protection & 30s outage clock freeze via 10s pings.', url: 'engines.html#engine-09-gridshield', tags: 'qprt-4 cloudflare worker ddos dom 30s outage freeze 10s pings'},
  {id: 'E-10', group: 'engines', badge: '10', tone: 'emerald', title: 'ChronoVault', category: '03 · QPRT-4 Integrity Guardians', desc: 'SHA-256 submission locks, photo upload timer pause, SymPy global rejudges.', url: 'engines.html#engine-10-chronovault', tags: 'qprt-4 sha-256 submission lock photo timer pause sympy rejudges'},
  {id: 'E-11', group: 'engines', badge: '11', tone: 'emerald', title: 'AppealTriage', category: '03 · QPRT-4 Integrity Guardians', desc: '4-Step Forensic Appeal evidence packets.', url: 'engines.html#engine-11-appealtriage', tags: 'qprt-4 forensic appeal 4-step evidence packets'},
  {id: 'E-12', group: 'engines', badge: '12', tone: 'emerald', title: 'HonestyScore', category: '03 · QPRT-4 Integrity Guardians', desc: 'Longitudinal trust index & 11-Flag tracking.', url: 'engines.html#engine-12-honestyscore', tags: 'qprt-4 trust index 11-flag tracking'},
  {id: 'E-13', group: 'engines', badge: '13', tone: 'amber', title: 'CollusionHunter', category: '03 · QPRT-4 Integrity Guardians', desc: 'Win-trading & multi-account boosting detection.', url: 'engines.html#engine-13-collusionhunter', tags: 'qprt-4 win-trading multi-account boosting collusion'},
  {id: 'E-14', group: 'engines', badge: '14', tone: 'amber', title: 'ResellerShield', category: '03 · QPRT-4 Integrity Guardians', desc: '5-Layer Anti-Reselling Shield & Guild Token Watermarking.', url: 'engines.html#engine-14-resellershield', tags: 'qprt-4 anti-reselling 5-layer guild token watermarking'},
  {id: 'E-15', group: 'engines', badge: '15', tone: 'amber', title: 'BanAudit', category: '03 · QPRT-4 Integrity Guardians', desc: 'Flag 11 permanent ban & 4-Signal Alt Neutralization verification.', url: 'engines.html#engine-15-banaudit', tags: 'qprt-4 flag 11 permanent ban 4-signal alt neutralization'},
  {id: 'E-16', group: 'engines', badge: '16', tone: 'emerald', title: 'GuideCurator', category: '03 · QPRT-4 Integrity Guardians', desc: 'Community guidebooks & +2 Contribution ELO.', url: 'engines.html#engine-16-guidecurator', tags: 'qprt-4 community guidebooks +2 contribution elo'},
  {id: 'E-17', group: 'engines', badge: '17', tone: 'emerald', title: 'SuggestionMiner', category: '03 · QPRT-4 Integrity Guardians', desc: 'Errata & feature clustering.', url: 'engines.html#engine-17-suggestionminer', tags: 'qprt-4 errata feature clustering'},
  {id: 'E-18', group: 'engines', badge: '18', tone: 'emerald', title: 'BlogScout', category: '03 · QPRT-4 Integrity Guardians', desc: 'KaTeX article originality & +5 Blog-to-Lab ELO.', url: 'engines.html#engine-18-blogscout', tags: 'qprt-4 katex article originality +5 blog-to-lab elo'},
  {id: 'E-19', group: 'engines', badge: '19', tone: 'emerald', title: 'ForumModerator', category: '03 · QPRT-4 Integrity Guardians', desc: '2000+ Expert Q&A anti-spoiler & spam guard.', url: 'engines.html#engine-19-forummoderator', tags: 'qprt-4 2000+ expert q&a anti-spoiler spam guard'},
  {id: 'E-20', group: 'engines', badge: '20', tone: 'cyan', title: 'ProofGrader', category: '03 · QPRT-4 Integrity Guardians', desc: '0–7 Olympiad rubric LaTeX proof grading & T+12h Find the Flaw verdicts.', url: 'engines.html#engine-20-proofgrader', tags: 'qprt-4 0-7 olympiad rubric latex proof grading t+12h find the flaw'},
  {id: 'E-21', group: 'engines', badge: '21', tone: 'emerald', title: 'TagArchitect', category: '03 · QPRT-4 Integrity Guardians', desc: 'Zero-Fragmentation Olympiad Tag policy across 5 Core Arenas.', url: 'engines.html#engine-21-tagarchitect', tags: 'qprt-4 zero-fragmentation olympiad tag 5 core arenas'},
  {id: 'E-22', group: 'engines', badge: '22', tone: 'emerald', title: 'AcademyKYB', category: '03 · QPRT-4 Integrity Guardians', desc: 'Institutional KYB & 20th ELO System Dual-Layer Academy ELO.', url: 'engines.html#engine-22-academykyb', tags: 'qprt-4 institutional kyb 20th elo dual-layer academy elo'},
  {id: 'E-23', group: 'engines', badge: '23', tone: 'emerald', title: 'BatchRadar', category: '03 · QPRT-4 Integrity Guardians', desc: 'Cohort-wide conceptual weakness heatmaps for 100–2,000+ students.', url: 'engines.html#engine-23-batchradar', tags: 'qprt-4 cohort weakness heatmaps 100 2000 students'},
  {id: 'E-24', group: 'engines', badge: '24', tone: 'emerald', title: 'TokenMeter', category: '03 · QPRT-4 Integrity Guardians', desc: 'Semantic token billing: 0 greeting, -1 duplicate clarify, -N multi-query, 2x Hybrid.', url: 'engines.html#engine-24-tokenmeter', tags: 'qprt-4 semantic token billing 0 greeting -1 clarify -n multi-query 2x hybrid'},
  {id: 'E-25', group: 'engines', badge: '25', tone: 'emerald', title: 'WalletLedger', category: '03 · QPRT-4 Integrity Guardians', desc: 'Closed-loop Arithmo Wallet +10% top-up reconciliation.', url: 'engines.html#engine-25-walletledger', tags: 'qprt-4 closed-loop arithmo wallet +10% top-up reconciliation'},
  {id: 'E-26', group: 'engines', badge: '26', tone: 'amber', title: 'ShadowBot', category: '03 · QPRT-4 Integrity Guardians', desc: 'Silent shadow-graded sandbox for suspected bots/11-Flag accounts.', url: 'engines.html#engine-26-shadowbot', tags: 'qprt-4 shadow-graded sandbox suspected bots 11-flag'},
  {id: 'E-27', group: 'engines', badge: '27', tone: 'violet', title: 'HQStrategist', category: '03 · QPRT-4 Integrity Guardians', desc: 'Mon–Sun cadence scheduling & Total + 1 audits.', url: 'engines.html#engine-27-hqstrategist', tags: 'qprt-4 mon-sun cadence total + 1 audits'},
  {id: 'E-28', group: 'engines', badge: '28', tone: 'emerald', title: 'ComplianceGuard AI', category: '03 · QPRT-4 Integrity Guardians', desc: '14-Point Legal Shield & 24-hour Zero-PII JSONL scrubbing.', url: 'engines.html#engine-28-complianceguard-ai', tags: 'qprt-4 14-point legal shield 24-hour zero-pii jsonl scrubbing'},

  // 04. Question-Forge & Anti-LLM (12)
  {id: 'E-29', group: 'engines', badge: '29', tone: 'emerald', title: 'GoldenVault Miner', category: '04 · Question-Forge & Anti-LLM', desc: 'Read-Only GitHub PAT + Cloudflare Worker ingestion of private 5×4 Schema v1.2 vaults.', url: 'engines.html#engine-29-goldenvault-miner', tags: 'forge github pat cloudflare worker 5x4 schema v1.2'},
  {id: 'E-30', group: 'engines', badge: '30', tone: 'emerald', title: 'ArchiveSynthesizer', category: '04 · Question-Forge & Anti-LLM', desc: 'Abstract motif extraction from BdMO, IMO, APMO, Putnam, RMM, BMO.', url: 'engines.html#engine-30-archivesynthesizer', tags: 'forge motif extraction bdmo imo apmo putnam rmm bmo'},
  {id: 'E-31', group: 'engines', badge: '31', tone: 'emerald', title: 'TheoremFusion', category: '04 · Question-Forge & Anti-LLM', desc: 'Multi-domain lemma composition.', url: 'engines.html#engine-31-theoremfusion', tags: 'forge multi-domain lemma composition'},
  {id: 'E-32', group: 'engines', badge: '32', tone: 'amber', title: 'AdversarialRedTeam AI', category: '04 · Question-Forge & Anti-LLM', desc: 'Edge-case & frontier LLM resistance attacks.', url: 'engines.html#engine-32-adversarialredteam-ai', tags: 'forge edge-case frontier llm resistance attacks'},
  {id: 'E-33', group: 'engines', badge: '33', tone: 'emerald', title: 'IntuitionForge AI', category: '04 · Question-Forge & Anti-LLM', desc: 'Human insight over brute-force expansion.', url: 'engines.html#engine-33-intuitionforge-ai', tags: 'forge human insight brute-force'},
  {id: 'E-34', group: 'engines', badge: '34', tone: 'emerald', title: 'LogicMutator', category: '04 · Question-Forge & Anti-LLM', desc: 'Parametric mutations & 30s emergency hot-swaps.', url: 'engines.html#engine-34-logicmutator', tags: 'forge parametric mutations 30s emergency hot-swaps'},
  {id: 'E-35', group: 'engines', badge: '35', tone: 'amber', title: 'TrapWeaver', category: '04 · Question-Forge & Anti-LLM', desc: 'Anti-LLM structural traps.', url: 'engines.html#engine-35-trapweaver', tags: 'forge anti-llm structural traps'},
  {id: 'E-36', group: 'engines', badge: '36', tone: 'cyan', title: 'SymPyVeritas', category: '04 · Question-Forge & Anti-LLM', desc: 'Deterministic Forge Total + 1 verification.', url: 'engines.html#engine-36-sympyveritas', tags: 'forge deterministic sympy total + 1 verification'},
  {id: 'E-37', group: 'engines', badge: '37', tone: 'emerald', title: 'DifficultyCalibrator', category: '04 · Question-Forge & Anti-LLM', desc: '0–3000+ ELO curve calibration.', url: 'engines.html#engine-37-difficultycalibrator', tags: 'forge 0-3000+ elo curve calibration'},
  {id: 'E-38', group: 'engines', badge: '38', tone: 'emerald', title: 'QuantumShuffler', category: '04 · Question-Forge & Anti-LLM', desc: 'Isomorphic variable randomization & 2 standby reserves/segment.', url: 'engines.html#engine-38-quantumshuffler', tags: 'forge isomorphic variable randomization 2 standby reserves'},
  {id: 'E-39', group: 'engines', badge: '39', tone: 'cyan', title: 'TelemetryReshaper', category: '04 · Question-Forge & Anti-LLM', desc: 'LaTeX/GeoGebra scaffolding adaptation.', url: 'engines.html#engine-39-telemetryreshaper', tags: 'forge latex geogebra scaffolding adaptation'},
  {id: 'E-40', group: 'engines', badge: '40', tone: 'emerald', title: 'WeaknessTargetedGen AI', category: '04 · Question-Forge & Anti-LLM', desc: 'Unrated practice targeting weak tags.', url: 'engines.html#engine-40-weaknesstargetedgen-ai', tags: 'forge unrated practice weak tags'},

  // 05. Alert AI (1)
  {id: 'E-41', group: 'engines', badge: '41', tone: 'amber', title: 'Arithmo Alert AI', category: '05 · Alert AI', desc: 'AES-256-GCM blinded Soft-Pinch warnings: SP-409 (4.8s Gaze Drift), SP-412 (LaTeX Entropy Paste Burst), SP-418 (3-Axis Audio Trap).', url: 'engines.html#engine-41-arithmo-alert-ai', tags: 'aes-256-gcm soft-pinch sp-409 sp-412 sp-418 gaze drift latex entropy audio trap'},

  // 06. Headquarters AI (1)
  {id: 'E-42', group: 'engines', badge: '42', tone: 'violet', title: 'Headquarters AI', category: '06 · Headquarters AI', desc: 'Subsite #12 Supreme Command Overlord AI, strictly exclusive to 750+ Chief Arbiters & 1000+ Prime Sovereigns.', url: 'engines.html#engine-42-headquarters-ai', tags: 'subsite 12 supreme command 750+ chief arbiters 1000+ prime sovereigns'},

  // Routing Tiers & Math Sandbox (6)
  {id: 'R-01', group: 'routing', badge: 'T1', tone: 'emerald', title: 'Gemini (Pro & Flash)', category: 'Routing Pipeline · Tier 1', desc: 'Easy / Socratic 1x mentoring, conceptual hints, and rapid upsolving guidance.', url: 'routing.html#tier-gemini', tags: 'routing tier 1 gemini pro flash easy socratic 1x'},
  {id: 'R-02', group: 'routing', badge: 'T1+', tone: 'emerald', title: 'Groq Ultra-Fast Engine', category: 'Routing Pipeline · Verification', desc: '100% Ensurance Cross-Check 1x latency-critical verification pass.', url: 'routing.html#tier-groq', tags: 'routing groq 100% ensurance cross-check 1x'},
  {id: 'R-03', group: 'routing', badge: 'T2', tone: 'violet', title: 'Qwen-Math Specialist', category: 'Routing Pipeline · Tier 2', desc: 'Harder Olympiad proofs 2x multi-step algebraic and number theory reasoning.', url: 'routing.html#tier-qwen-math', tags: 'routing qwen-math harder olympiad proofs 2x'},
  {id: 'R-04', group: 'routing', badge: 'T3', tone: 'violet', title: 'Claude Frontier Fallback', category: 'Routing Pipeline · Tier 3', desc: 'Hardest Tier Fallback [Upcoming] for deepest Olympiad synthesis edge cases.', url: 'routing.html#tier-claude', tags: 'routing claude frontier fallback hardest tier upcoming'},
  {id: 'R-05', group: 'routing', badge: 'SYM', tone: 'cyan', title: 'NumPy + SymPy Sandbox', category: 'Routing Pipeline · Symbolic Core', desc: '100% Deterministic Symbolic Core isolated Python execution for exact proofs & bounds.', url: 'routing.html#tier-sympy-sandbox', tags: 'routing numpy sympy sandbox 100% deterministic symbolic core'},
  {id: 'R-06', group: 'routing', badge: 'DOM', tone: 'cyan', title: 'Client BigInt Offload', category: 'Routing Pipeline · Zero-Token', desc: 'Zero-token browser Miller-Rabin primality & Pollard’s Rho factorization.', url: 'routing.html#tier-bigint-offload', tags: 'routing client bigint offload zero-token miller-rabin pollard rho'},

  // Usage & Quotas
  {id: 'Q-01', group: 'usage', badge: '$0', tone: 'emerald', title: 'Free Plan', category: 'Personal Tiers', desc: '$0.00/mo · 5 queries/mo (General 1x), 10 Shadow Bots/mo.', url: 'usage.html#usage-limits', tags: 'free plan 0.00 5 queries 10 shadow bots'},
  {id: 'Q-02', group: 'usage', badge: '$2.99', tone: 'emerald', title: 'Plus Plan (Free @ 100+ HQ ELO)', category: 'Personal Tiers & Merit', desc: '$2.99/mo · 40 queries/mo (General 1x), 20 Shadow Bots/mo. Unlocked free at 100+ HQ ELO.', url: 'usage.html#governance-merit', tags: 'plus plan 2.99 100+ hq elo 40 queries 20 shadow bots'},
  {id: 'Q-03', group: 'usage', badge: '$5.99', tone: 'emerald', title: 'Pro Plan (Free @ 300+ HQ ELO)', category: 'Personal Tiers & Merit', desc: '$5.99/mo · 150 queries/mo (120 General 1x + 30 Premium Hybrid 2x), 50 Shadow Bots/mo.', url: 'usage.html#governance-merit', tags: 'pro plan 5.99 300+ hq elo 150 queries 120 general 30 premium hybrid 2x 50 shadow bots'},
  {id: 'Q-04', group: 'usage', badge: '$12.99', tone: 'violet', title: 'Singularity Plan (Free @ 750+ HQ ELO)', category: 'Personal Tiers & Merit', desc: '$12.99/mo · 100% Unlimited (1x & 2x Hybrid), 150 Shadow Bots/mo. Free at 750+ HQ ELO.', url: 'usage.html#governance-merit', tags: 'singularity plan 12.99 750+ hq elo unlimited 150 shadow bots'},
  {id: 'Q-05', group: 'usage', badge: '1000+', tone: 'violet', title: 'Prime Sovereign Merit Tier', category: 'Governance & Merit', desc: '1000+ HQ ELO · 100% Unlimited All Plans, PAYG Packs & Supreme Headquarters AI access.', url: 'usage.html#governance-merit', tags: 'prime sovereign 1000+ hq elo unlimited all plans payg headquarters ai'},
  {id: 'Q-06', group: 'usage', badge: 'GUILD', tone: 'emerald', title: 'Academy Guild AI Quotas', category: 'Institutional Tiers', desc: 'General ($29.99+$0.99/member, max 100, 20 msgs), Premium ($49.99+$2.99/member, max 500, 80 msgs + Batch Radar), Supreme ($79.99+$6.99/member, max 1,000, 200 msgs), Enterprise ($149.99 1st mo / $79.99 base + $5.99/<1k or $7.99/>1k, unlimited).', url: 'usage.html#academy-quotas', tags: 'academy guild ai general premium supreme enterprise batch radar'},
  {id: 'Q-07', group: 'usage', badge: 'PAYG', tone: 'emerald', title: 'Permanent Pay-As-You-Go Packs', category: 'PAYG Packs (Never Expire)', desc: 'AI General Starter ($0.99 · 20 tokens), AI Premium 2x Deep ($2.99 · 30 tokens), 24h AI Grandmaster Sprint ($3.99 · 24h unlimited), Shadow Bot packs ($0.99–$3.49).', url: 'usage.html#payg-packs', tags: 'payg packs never expire general starter 0.99 premium deep 2.99 grandmaster sprint 3.99 shadow bot'},
  {id: 'Q-08', group: 'usage', badge: 'METER', tone: 'cyan', title: 'Semantic Token Meter', category: 'Billing Architecture', desc: '0 tokens for greetings, -1 token duplicate clarify, -N multi-query, 2x Hybrid multiplier.', url: 'usage.html#token-meter', tags: 'token meter 0 greeting -1 duplicate clarify -n multi-query 2x hybrid'},

  // Security & Ops
  {id: 'S-01', group: 'security', badge: 'SEC', tone: 'emerald', title: 'Zero-Copy Genome Distillation', category: 'Security & Ops', desc: 'Zero-PII telemetry extraction preserving problem DNA without exposing user identity.', url: 'security.html#zero-copy-genome', tags: 'security zero-copy genome distillation zero-pii'},
  {id: 'S-02', group: 'security', badge: 'LOCK', tone: 'amber', title: 'Contest T-0 Hard-Lock & Proxy', category: 'Security & Ops', desc: 'Strict T-0 live contest AI lockout enforcing competitive integrity across Personal & Guild sessions.', url: 'security.html#t0-hard-lock', tags: 'security contest t-0 hard-lock proxy lockout'},
  {id: 'S-03', group: 'security', badge: 'SIM', tone: 'amber', title: 'Soft-Pinch Warning Simulator', category: 'Security & Ops · QPRT-4', desc: 'Interactive AES-256-GCM blinded Soft-Pinch codes: SP-409 (4.8s Gaze Drift), SP-412 (LaTeX Entropy Paste Burst), SP-418 (3-Axis Audio Trap).', url: 'security.html#soft-pinch-simulator', tags: 'security soft-pinch simulator sp-409 sp-412 sp-418 aes-256-gcm'},
  {id: 'S-04', group: 'security', badge: 'VAULT', tone: 'cyan', title: 'GoldenVault & Schema v1.2', category: 'Security & Ops · Forge', desc: 'Read-Only GitHub PAT + Cloudflare Worker ingestion of private 5×4 Schema v1.2 Olympiad vaults.', url: 'security.html#goldenvault-schema', tags: 'security goldenvault 5x4 schema v1.2 github pat cloudflare worker'},
  {id: 'S-05', group: 'security', badge: '14PT', tone: 'emerald', title: '14-Point Legal Shield', category: 'Security & Ops · Compliance', desc: 'Bangladesh Bank FX/PRC, NBR e-TIN, Zero-NID Data Minimization, Lemon Squeezy MoR VAT, COPPA/GDPR-K, 24h Zero-PII JSONL scrub.', url: 'security.html#legal-shield', tags: 'security 14-point legal shield bangladesh bank fx prc nbr e-tin zero-nid lemon squeezy mor vat coppa gdpr-k 24h jsonl scrub'},
];

const COLOR_TOKENS = [
  {name: 'Canvas Base', varName: '--bg-canvas', hex: '#040B0E', share: '60% Base'},
  {name: 'Section Alt', varName: '--bg-section-alt', hex: '#071116', share: '60% Base'},
  {name: 'Primary Surface', varName: '--bg-surface', hex: '#0B181E', share: '30% Surface'},
  {name: 'Elevated Surface', varName: '--bg-elevated', hex: '#11232B', share: '30% Surface'},
  {name: 'Subtle Border', varName: '--border-subtle', hex: '#18313C', share: '30% Border'},
  {name: 'Primary Emerald', varName: '--accent-emerald', hex: '#10B981', share: '10% Accent'},
  {name: 'SymPy Cyan', varName: '--accent-cyan', hex: '#06B6D4', share: 'Symbolic Core'},
  {name: 'Claude / HQ Violet', varName: '--accent-violet', hex: '#8B5CF6', share: 'Frontier / HQ'},
  {name: 'Soft-Pinch Amber', varName: '--accent-amber', hex: '#F59E0B', share: 'Alert / Integrity'},
];

const ENGINE_FAMILIES = [
  {id: 'all', label: 'All 42 Engines', count: '42'},
  {id: '01 · Personal & Guild Mentors', label: '01 · Mentors', count: '2'},
  {id: '02 · Hybrid Foundation Models', label: '02 · Foundation', count: '2'},
  {id: '03 · QPRT-4 Integrity Guardians', label: '03 · QPRT-4', count: '24'},
  {id: '04 · Question-Forge & Anti-LLM', label: '04 · Question-Forge', count: '12'},
  {id: '05 · Alert AI', label: '05 · Alert AI', count: '1'},
  {id: '06 · Headquarters AI', label: '06 · Headquarters AI', count: '1'},
];

function fuzzyScore(item: IndexEntry, query: string): number {
  if (!query.trim()) return 1;
  const q = query.trim().toLowerCase();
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
  if (tokens.length > 1 && tokens.every((t) => hay.includes(t))) return 240;

  let qi = 0;
  const target = `${title} ${tags}`;
  for (let i = 0; i < target.length && qi < q.length; i++) {
    if (target[i] === q[qi]) qi++;
  }
  return qi === q.length ? 90 : 0;
}

function getToneClass(tone: Tone): string {
  if (tone === 'cyan') return 'ae-result-id--cyan';
  if (tone === 'violet') return 'ae-result-id--violet';
  if (tone === 'amber') return 'ae-result-id--amber';
  return '';
}

function getDdToneClass(tone: Tone): string {
  if (tone === 'cyan') return 'ae-dd-num--cyan';
  if (tone === 'violet') return 'ae-dd-num--violet';
  if (tone === 'amber') return 'ae-dd-num--amber';
  return '';
}

export default function App() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<PageKey | null>('routing');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchGroup, setSearchGroup] = useState<SearchGroup>('all');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeFamily, setActiveFamily] = useState('all');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [selectedRouteTarget, setSelectedRouteTarget] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  const filteredSearchResults = useMemo(() => {
    const pool =
      searchGroup === 'all'
        ? ARITHMO_INDEX
        : ARITHMO_INDEX.filter((item) => item.group === searchGroup);

    return pool
      .map((item) => ({item, score: fuzzyScore(item, searchQuery)}))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item);
  }, [searchGroup, searchQuery]);

  const visibleSearchResults = filteredSearchResults.slice(0, 48);

  const engineCatalog = useMemo(() => {
    const enginesOnly = ARITHMO_INDEX.filter((item) => item.group === 'engines');
    if (activeFamily === 'all') return enginesOnly;
    return enginesOnly.filter((item) => item.category === activeFamily);
  }, [activeFamily]);

  // Body scroll lock for drawer or modal
  useEffect(() => {
    document.body.classList.toggle('ae-scroll-locked', drawerOpen || searchOpen);
    return () => {
      document.body.classList.remove('ae-scroll-locked');
    };
  }, [drawerOpen, searchOpen]);

  // Outside click closes mega-dropdown
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  // Global keyboard shortcuts (Ctrl+K / Cmd+K, Esc, Arrows, Enter)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => {
          const next = !prev;
          if (next) {
            setDrawerOpen(false);
            setOpenDropdown(null);
            setSelectedIdx(0);
          }
          return next;
        });
        return;
      }

      if (e.key === 'Escape') {
        if (searchOpen) {
          e.preventDefault();
          setSearchOpen(false);
          return;
        }
        setOpenDropdown(null);
        setDrawerOpen(false);
        return;
      }

      if (searchOpen && visibleSearchResults.length > 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIdx((prev) => (prev + 1) % visibleSearchResults.length);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIdx(
            (prev) => (prev - 1 + visibleSearchResults.length) % visibleSearchResults.length,
          );
        } else if (e.key === 'Enter') {
          const chosen = visibleSearchResults[selectedIdx];
          if (chosen) {
            e.preventDefault();
            setSearchOpen(false);
            setSelectedRouteTarget(`${chosen.title} (${chosen.url})`);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, selectedIdx, visibleSearchResults]);

  useEffect(() => {
    if (searchOpen) {
      const id = window.setTimeout(() => searchInputRef.current?.focus(), 10);
      return () => window.clearTimeout(id);
    }
  }, [searchOpen]);

  const handleOpenSearch = (group: SearchGroup = 'all') => {
    setSearchGroup(group);
    setSelectedIdx(0);
    setDrawerOpen(false);
    setOpenDropdown(null);
    setSearchOpen(true);
  };

  const handleCopyToken = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1400);
  };

  const handleShellLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, label: string, url: string) => {
    if (url.startsWith('#')) return;
    e.preventDefault();
    setOpenDropdown(null);
    setDrawerOpen(false);
    setSelectedRouteTarget(`${label} -> ${url}`);
    document.getElementById('shell-architecture-map')?.scrollIntoView({behavior: 'smooth'});
  };

  const startHoverOpen = (key: string) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setOpenDropdown(key);
  };

  const scheduleHoverClose = (key: string) => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown((prev) => (prev === key ? null : prev));
    }, 120);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      {/* ====================================================================
           Global Header & Mega-Dropdown Navigation
           ==================================================================== */}
      <header className="ae-header">
        <div className="ae-container ae-header-inner">
          <a href="#main-content" className="ae-brand" aria-label="Arithmo-Edge AI Core Home">
            <svg
              className="ae-brand-icon"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M16 2.5L27.69 9.25V22.75L16 29.5L4.31 22.75V9.25L16 2.5Z"
                fill="#0B181E"
                stroke="#10B981"
                strokeWidth="2"
              />
              <path
                d="M16 8.5L22.5 21.5H19.4L16 14.3L12.6 21.5H9.5L16 8.5Z"
                fill="#10B981"
              />
              <path d="M13 18.5H19" stroke="#06B6D4" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span className="ae-brand-text">
              ARITHMO-EDGE<span className="ae-brand-sep" aria-hidden="true"> · </span>
              <span className="ae-brand-sub">AI CORE</span>
            </span>
          </a>

          <nav ref={navRef} className="ae-nav" aria-label="Primary Navigation">
            <div className="ae-nav-item">
              <a href="#main-content" className="ae-nav-link is-active">
                Overview
              </a>
            </div>

            {/* Routing & Math Dropdown */}
            <div
              className={`ae-nav-item${openDropdown === 'routing' ? ' is-open' : ''}`}
              onMouseEnter={() => startHoverOpen('routing')}
              onMouseLeave={() => scheduleHoverClose('routing')}
            >
              <a
                href="routing.html"
                className="ae-nav-trigger"
                aria-expanded={openDropdown === 'routing'}
                aria-haspopup="true"
                onClick={(e) => {
                  e.preventDefault();
                  setOpenDropdown((prev) => (prev === 'routing' ? null : 'routing'));
                }}
              >
                <span>Routing &amp; Math</span>
                <ChevronDown className="ae-chevron" aria-hidden="true" />
              </a>
              <div className="ae-dropdown" role="region" aria-label="Routing & Math Menu">
                <div className="ae-dropdown-header">
                  <span className="ae-dropdown-title">5-Tier Hybrid Routing &amp; Symbolic Sandbox</span>
                  <a
                    href="routing.html"
                    className="ae-dropdown-all"
                    onClick={(e) => handleShellLinkClick(e, 'Routing & Math', 'routing.html')}
                  >
                    Full Pipeline <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="ae-dropdown-grid">
                  {[
                    {num: '01', tone: 'emerald' as Tone, label: 'Gemini Pro & Flash', sub: 'Easy / Socratic 1x', url: 'routing.html#tier-gemini'},
                    {num: '02', tone: 'emerald' as Tone, label: 'Groq Ultra-Fast Engine', sub: '100% Ensurance 1x', url: 'routing.html#tier-groq'},
                    {num: '03', tone: 'violet' as Tone, label: 'Qwen-Math Specialist', sub: 'Harder Proofs 2x', url: 'routing.html#tier-qwen-math'},
                    {num: '04', tone: 'violet' as Tone, label: 'Claude Frontier Fallback', sub: 'Hardest Tier · Upcoming', url: 'routing.html#tier-claude'},
                    {num: '05', tone: 'cyan' as Tone, label: 'NumPy + SymPy Sandbox', sub: 'Deterministic Core', url: 'routing.html#tier-sympy-sandbox'},
                    {num: '06', tone: 'cyan' as Tone, label: 'Client BigInt Offload', sub: 'Zero-Token Primes', url: 'routing.html#tier-bigint-offload'},
                  ].map((item) => (
                    <a
                      key={item.num}
                      href={item.url}
                      className="ae-dd-item"
                      onClick={(e) => handleShellLinkClick(e, item.label, item.url)}
                    >
                      <span className={`ae-dd-num ${getDdToneClass(item.tone)}`}>{item.num}</span>
                      <span className="ae-dd-body">
                        <span className="ae-dd-label">{item.label}</span>
                        <span className="ae-dd-sub">{item.sub}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* 42 Engines Dropdown */}
            <div
              className={`ae-nav-item${openDropdown === 'engines' ? ' is-open' : ''}`}
              onMouseEnter={() => startHoverOpen('engines')}
              onMouseLeave={() => scheduleHoverClose('engines')}
            >
              <a
                href="engines.html"
                className="ae-nav-trigger"
                aria-expanded={openDropdown === 'engines'}
                aria-haspopup="true"
                onClick={(e) => {
                  e.preventDefault();
                  setOpenDropdown((prev) => (prev === 'engines' ? null : 'engines'));
                }}
              >
                <span>42 Engines</span>
                <ChevronDown className="ae-chevron" aria-hidden="true" />
              </a>
              <div className="ae-dropdown" role="region" aria-label="42 Engines Menu">
                <div className="ae-dropdown-header">
                  <span className="ae-dropdown-title">42-Engine Matrix (2 + 2 + 24 + 12 + 1 + 1)</span>
                  <a
                    href="engines.html"
                    className="ae-dropdown-all"
                    onClick={(e) => handleShellLinkClick(e, 'All 42 Engines', 'engines.html')}
                  >
                    All 42 Engines <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="ae-dropdown-grid">
                  {[
                    {num: '01', tone: 'emerald' as Tone, label: 'Personal & Guild Mentors', sub: '2 Engines · Subsites #8–#9', url: 'engines.html#cat-mentors'},
                    {num: '02', tone: 'violet' as Tone, label: 'Hybrid Foundation Models', sub: '2 Core Tiers · Multi-LLM', url: 'engines.html#cat-foundation'},
                    {num: '03', tone: 'emerald' as Tone, label: 'QPRT-4 Integrity Guardians', sub: '24 Engines · Phase I–IV', url: 'engines.html#cat-qprt4'},
                    {num: '04', tone: 'cyan' as Tone, label: 'Question-Forge & Anti-LLM', sub: '12 Engines · Schema v1.2', url: 'engines.html#cat-forge'},
                    {num: '05', tone: 'amber' as Tone, label: 'Arithmo Alert AI', sub: '1 Engine · AES-256 Soft-Pinch', url: 'engines.html#cat-alert'},
                    {num: '06', tone: 'violet' as Tone, label: 'Supreme Headquarters AI', sub: '1 Engine · Subsite #12', url: 'engines.html#cat-headquarters'},
                  ].map((item) => (
                    <a
                      key={item.num}
                      href={item.url}
                      className="ae-dd-item"
                      onClick={(e) => handleShellLinkClick(e, item.label, item.url)}
                    >
                      <span className={`ae-dd-num ${getDdToneClass(item.tone)}`}>{item.num}</span>
                      <span className="ae-dd-body">
                        <span className="ae-dd-label">{item.label}</span>
                        <span className="ae-dd-sub">{item.sub}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Usage & Access Dropdown */}
            <div
              className={`ae-nav-item${openDropdown === 'usage' ? ' is-open' : ''}`}
              onMouseEnter={() => startHoverOpen('usage')}
              onMouseLeave={() => scheduleHoverClose('usage')}
            >
              <a
                href="usage.html"
                className="ae-nav-trigger"
                aria-expanded={openDropdown === 'usage'}
                aria-haspopup="true"
                onClick={(e) => {
                  e.preventDefault();
                  setOpenDropdown((prev) => (prev === 'usage' ? null : 'usage'));
                }}
              >
                <span>Usage &amp; Access</span>
                <ChevronDown className="ae-chevron" aria-hidden="true" />
              </a>
              <div className="ae-dropdown ae-dropdown--single" role="region" aria-label="Usage & Access Menu">
                <div className="ae-dropdown-header">
                  <span className="ae-dropdown-title">Quotas, Merit Governance &amp; Billing</span>
                  <a
                    href="usage.html"
                    className="ae-dropdown-all"
                    onClick={(e) => handleShellLinkClick(e, 'Usage & Access', 'usage.html')}
                  >
                    All Plans <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="ae-dropdown-list">
                  {[
                    {icon: BarChart3, label: 'Usage Limits', sub: 'Free, Plus, Pro & Singularity monthly query and Shadow Bot caps', url: 'usage.html#usage-limits'},
                    {icon: Star, label: 'Governance & Merit', sub: 'Free tier unlocks at 100+, 300+, 750+ & 1000+ Prime Sovereign ELO', url: 'usage.html#governance-merit'},
                    {icon: Users, label: 'Academy Quotas', sub: 'General, Premium, Supreme & Enterprise Guild AI allocations', url: 'usage.html#academy-quotas'},
                    {icon: Package, label: 'Pay-As-You-Go Packs', sub: 'Permanent token bundles, 24h Grandmaster Sprint & Shadow Bots', url: 'usage.html#payg-packs'},
                    {icon: Clock, label: 'Token Meter', sub: 'Semantic billing: 0 greeting, -1 clarify, -N multi-query, 2x Hybrid', url: 'usage.html#token-meter'},
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.url}
                        className="ae-dd-item"
                        onClick={(e) => handleShellLinkClick(e, item.label, item.url)}
                      >
                        <span className="ae-dd-icon" aria-hidden="true">
                          <Icon />
                        </span>
                        <span className="ae-dd-body">
                          <span className="ae-dd-label">{item.label}</span>
                          <span className="ae-dd-sub">{item.sub}</span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Security & Ops Dropdown */}
            <div
              className={`ae-nav-item${openDropdown === 'security' ? ' is-open' : ''}`}
              onMouseEnter={() => startHoverOpen('security')}
              onMouseLeave={() => scheduleHoverClose('security')}
            >
              <a
                href="security.html"
                className="ae-nav-trigger"
                aria-expanded={openDropdown === 'security'}
                aria-haspopup="true"
                onClick={(e) => {
                  e.preventDefault();
                  setOpenDropdown((prev) => (prev === 'security' ? null : 'security'));
                }}
              >
                <span>Security &amp; Ops</span>
                <ChevronDown className="ae-chevron" aria-hidden="true" />
              </a>
              <div className="ae-dropdown ae-dropdown--single" role="region" aria-label="Security & Ops Menu">
                <div className="ae-dropdown-header">
                  <span className="ae-dropdown-title">QPRT-4 Integrity &amp; Legal Compliance</span>
                  <a
                    href="security.html"
                    className="ae-dropdown-all"
                    onClick={(e) => handleShellLinkClick(e, 'Security & Ops', 'security.html')}
                  >
                    Security Docs <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="ae-dropdown-list">
                  {[
                    {icon: Activity, label: 'Zero-Copy Genome Distillation', sub: 'Zero-PII structural motif extraction and 24h JSONL scrubbing', url: 'security.html#zero-copy-genome'},
                    {icon: Lock, label: 'Contest T-0 Hard-Lock & Proxy', sub: 'Strict live-contest AI lockout and Cloudflare Worker proxy shield', url: 'security.html#t0-hard-lock'},
                    {icon: ShieldAlert, label: 'Soft-Pinch Warning Simulator', sub: 'AES-256-GCM blinded alerts: SP-409, SP-412 & SP-418 audio trap', url: 'security.html#soft-pinch-simulator'},
                    {icon: Hexagon, label: 'GoldenVault & Schema v1.2', sub: 'Read-only GitHub PAT & Cloudflare Worker 5x4 vault ingestion', url: 'security.html#goldenvault-schema'},
                    {icon: Shield, label: '14-Point Legal Shield', sub: 'Bangladesh Bank FX/PRC, NBR e-TIN, Lemon Squeezy MoR & COPPA', url: 'security.html#legal-shield'},
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.url}
                        className="ae-dd-item"
                        onClick={(e) => handleShellLinkClick(e, item.label, item.url)}
                      >
                        <span className="ae-dd-icon" aria-hidden="true">
                          <Icon />
                        </span>
                        <span className="ae-dd-body">
                          <span className="ae-dd-label">{item.label}</span>
                          <span className="ae-dd-sub">{item.sub}</span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </nav>

          <div className="ae-header-actions">
            <button
              type="button"
              className="ae-search-btn"
              onClick={() => handleOpenSearch('all')}
              aria-label="Search 42 Engines and Specifications (Ctrl+K)"
            >
              <Search aria-hidden="true" />
              <span className="ae-search-text-full">Search 42 Engines &amp; Specs</span>
              <span className="ae-search-text-short">Search</span>
              <kbd className="ae-kbd">Ctrl+K</kbd>
            </button>

            <button
              type="button"
              className="ae-menu-btn"
              aria-expanded={drawerOpen}
              aria-controls="ae-mobile-drawer"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <span className="ae-menu-bar" aria-hidden="true" />
              <span className="ae-menu-bar" aria-hidden="true" />
              <span className="ae-menu-bar" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
           Mobile Drawer (<960px)
           ==================================================================== */}
      <div
        id="ae-mobile-drawer"
        className={`ae-drawer${drawerOpen ? ' is-open' : ''}`}
        aria-hidden={!drawerOpen}
      >
        <div className="ae-drawer-inner">
          <a
            href="#main-content"
            className="ae-drawer-overview is-active"
            onClick={() => setDrawerOpen(false)}
          >
            <span>Overview</span>
            <span className="font-mono">00</span>
          </a>

          {[
            {
              key: 'routing' as PageKey,
              title: 'Routing & Math',
              links: [
                {title: '01. Gemini Pro & Flash', sub: 'Easy / Socratic 1x', url: 'routing.html#tier-gemini'},
                {title: '02. Groq Ultra-Fast Engine', sub: '100% Ensurance 1x', url: 'routing.html#tier-groq'},
                {title: '03. Qwen-Math Specialist', sub: 'Harder Proofs 2x', url: 'routing.html#tier-qwen-math'},
                {title: '04. Claude Frontier Fallback', sub: 'Hardest · Upcoming', url: 'routing.html#tier-claude'},
                {title: '05. NumPy + SymPy Sandbox', sub: 'Deterministic Core', url: 'routing.html#tier-sympy-sandbox'},
                {title: '06. Client BigInt Offload', sub: 'Zero-Token Primes', url: 'routing.html#tier-bigint-offload'},
              ],
            },
            {
              key: 'engines' as PageKey,
              title: '42 Engines',
              links: [
                {title: '01. Personal & Guild Mentors', sub: '2 Engines · #8–#9', url: 'engines.html#cat-mentors'},
                {title: '02. Hybrid Foundation Models', sub: '2 Core Tiers', url: 'engines.html#cat-foundation'},
                {title: '03. QPRT-4 Integrity Guardians', sub: '24 Engines', url: 'engines.html#cat-qprt4'},
                {title: '04. Question-Forge & Anti-LLM', sub: '12 Engines · v1.2', url: 'engines.html#cat-forge'},
                {title: '05. Arithmo Alert AI', sub: '1 Engine · Soft-Pinch', url: 'engines.html#cat-alert'},
                {title: '06. Supreme Headquarters AI', sub: '1 Engine · #12', url: 'engines.html#cat-headquarters'},
              ],
            },
            {
              key: 'usage' as PageKey,
              title: 'Usage & Access',
              links: [
                {title: 'Usage Limits', sub: 'Free to Singularity', url: 'usage.html#usage-limits'},
                {title: 'Governance & Merit', sub: '100+ to 1000+ ELO', url: 'usage.html#governance-merit'},
                {title: 'Academy Quotas', sub: 'Guild AI Tiers', url: 'usage.html#academy-quotas'},
                {title: 'Pay-As-You-Go Packs', sub: 'Never Expire', url: 'usage.html#payg-packs'},
                {title: 'Token Meter', sub: 'Semantic Rules', url: 'usage.html#token-meter'},
              ],
            },
            {
              key: 'security' as PageKey,
              title: 'Security & Ops',
              links: [
                {title: 'Zero-Copy Genome Distillation', sub: '24h JSONL Scrub', url: 'security.html#zero-copy-genome'},
                {title: 'Contest T-0 Hard-Lock & Proxy', sub: 'Strict Lockout', url: 'security.html#t0-hard-lock'},
                {title: 'Soft-Pinch Warning Simulator', sub: 'SP-409 · SP-412 · SP-418', url: 'security.html#soft-pinch-simulator'},
                {title: 'GoldenVault & Schema v1.2', sub: '5x4 Private Vault', url: 'security.html#goldenvault-schema'},
                {title: '14-Point Legal Shield', sub: 'FX · e-TIN · MoR', url: 'security.html#legal-shield'},
              ],
            },
          ].map((section) => {
            const isOpen = openAccordion === section.key;
            return (
              <div
                key={section.key}
                className={`ae-accordion${isOpen ? ' is-open is-active-section' : ''}`}
              >
                <button
                  type="button"
                  className="ae-accordion-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenAccordion((prev) => (prev === section.key ? null : section.key))}
                >
                  <span>{section.title}</span>
                  <ChevronDown className="ae-accordion-chevron" aria-hidden="true" />
                </button>
                <div className="ae-accordion-panel">
                  {section.links.map((link) => (
                    <a
                      key={link.title}
                      href={link.url}
                      className="ae-drawer-link"
                      onClick={(e) => handleShellLinkClick(e, link.title, link.url)}
                    >
                      <span className="ae-drawer-link-title">{link.title}</span>
                      <span className="ae-drawer-link-sub">{link.sub}</span>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
           Main Content: Global Design System & Navigation Shell Overview
           ==================================================================== */}
      <main id="main-content" className="ae-main">
        {/* Hero */}
        <section className="ae-section">
          <div className="ae-container">
            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono text-[#10B981] mb-3 tracking-wide">
                    Global Design System &amp; Navigation Shell · Prompt 1 Foundation
                  </p>
                  <h1
                    className="font-bold tracking-tight text-[#E2E8F0] mb-5"
                    style={{fontSize: 'clamp(2.1rem, 4vw, 3.35rem)', lineHeight: 1.12, textWrap: 'balance'}}
                  >
                    42-Engine Hybrid Neural &amp; Symbolic AI Core
                  </h1>
                  <p className="text-[#8FA3B0] text-base leading-relaxed max-w-2xl mb-7">
                    Shared 60-30-10 dark-emerald architecture, mega-dropdown navigation, mobile
                    accordion drawer, and live <span className="font-mono text-[#E2E8F0]">Ctrl+K</span>{' '}
                    command search across all 42 specialized engines, 5-tier hybrid routing, QPRT-4
                    integrity guardians, and merit quota governance.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    className="ae-btn-primary"
                    onClick={() => handleOpenSearch('all')}
                  >
                    <Search className="w-4 h-4" aria-hidden="true" />
                    <span>Launch Ctrl+K Search</span>
                  </button>
                  <a href="#engine-directory" className="ae-btn-secondary">
                    <Database className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                    <span>Inspect 42-Engine Index</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 ae-card flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between border-b border-[#18313C] pb-3 mb-4">
                    <span className="text-sm font-semibold text-[#E2E8F0]">
                      Canonical Engine Breakdown
                    </span>
                    <span className="font-mono text-xs text-[#10B981] tabular-nums">
                      2 + 2 + 24 + 12 + 1 + 1 = 42
                    </span>
                  </div>

                  <dl className="grid grid-cols-2 gap-3 text-sm">
                    <div className="p-3 rounded-lg bg-[#040B0E] border border-[#18313C]">
                      <dt className="text-xs text-[#8FA3B0]">01 · Mentors</dt>
                      <dd className="font-mono font-semibold text-[#E2E8F0] tabular-nums mt-1">
                        2 Engines
                      </dd>
                    </div>
                    <div className="p-3 rounded-lg bg-[#040B0E] border border-[#18313C]">
                      <dt className="text-xs text-[#8FA3B0]">02 · Foundation</dt>
                      <dd className="font-mono font-semibold text-[#8B5CF6] tabular-nums mt-1">
                        2 Core Tiers
                      </dd>
                    </div>
                    <div className="p-3 rounded-lg bg-[#040B0E] border border-[#18313C]">
                      <dt className="text-xs text-[#8FA3B0]">03 · QPRT-4</dt>
                      <dd className="font-mono font-semibold text-[#10B981] tabular-nums mt-1">
                        24 Guardians
                      </dd>
                    </div>
                    <div className="p-3 rounded-lg bg-[#040B0E] border border-[#18313C]">
                      <dt className="text-xs text-[#8FA3B0]">04 · Forge</dt>
                      <dd className="font-mono font-semibold text-[#06B6D4] tabular-nums mt-1">
                        12 Anti-LLM
                      </dd>
                    </div>
                    <div className="p-3 rounded-lg bg-[#040B0E] border border-[#18313C]">
                      <dt className="text-xs text-[#8FA3B0]">05 · Alert AI</dt>
                      <dd className="font-mono font-semibold text-[#F59E0B] tabular-nums mt-1">
                        1 Soft-Pinch
                      </dd>
                    </div>
                    <div className="p-3 rounded-lg bg-[#040B0E] border border-[#18313C]">
                      <dt className="text-xs text-[#8FA3B0]">06 · HQ AI</dt>
                      <dd className="font-mono font-semibold text-[#8B5CF6] tabular-nums mt-1">
                        1 Overlord
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#18313C] text-xs text-[#8FA3B0]">
                  <span>Search Index Entries</span>
                  <span className="font-mono text-[#E2E8F0] tabular-nums">
                    {ARITHMO_INDEX.length} Indexed Specs
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 60-30-10 Color Token System & 5-Page Shell Files */}
        <section id="shell-architecture-map" className="ae-section ae-section--alt">
          <div className="ae-container">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[#E2E8F0] mb-1">
                  60-30-10 Dark-Emerald Design Tokens
                </h2>
                <p className="text-sm text-[#8FA3B0]">
                  Click any swatch below to copy its CSS hex value from <span className="font-mono text-[#E2E8F0]">styles.css</span>.
                </p>
              </div>
              {selectedRouteTarget && (
                <div className="px-3 py-2 rounded-lg bg-[#0B181E] border border-[#10B981] text-xs text-[#E2E8F0] font-mono">
                  Shell target selected: {selectedRouteTarget}
                </div>
              )}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
              {COLOR_TOKENS.map((token) => (
                <button
                  key={token.varName}
                  type="button"
                  onClick={() => handleCopyToken(token.hex)}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0B181E] border border-[#18313C] hover:border-[#10B981] text-left transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-9 h-9 rounded-lg border border-[#234656] shrink-0"
                      style={{backgroundColor: token.hex}}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#E2E8F0] truncate">
                        {token.name}
                      </div>
                      <div className="text-xs font-mono text-[#8FA3B0] truncate">
                        {token.varName} · {token.share}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#10B981] shrink-0">
                    {copiedHex === token.hex ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 opacity-75" aria-hidden="true" /> {token.hex}
                      </>
                    )}
                  </span>
                </button>
              ))}
            </div>

            {/* Reusable Prompt 1 Artifacts & 5-Page Sitemap */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="ae-card">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#E2E8F0] mb-3">
                  <FileCode2 className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                  <span>Prompt 1 Global Shell Files</span>
                </div>
                <div className="divide-y divide-[#18313C] text-sm">
                  {[
                    {file: 'shell.html', role: 'Reusable HTML5 shell with SEO Meta, Open Graph, @graph JSON-LD, Navbar, Mobile Drawer, Search Modal, and 4-Column Footer'},
                    {file: 'styles.css', role: 'Strict 60-30-10 Dark-Emerald CSS design system, responsive <960px drawer, tabular numerals, and focus states'},
                    {file: 'app.js', role: 'Pure Vanilla JS mega-dropdown controller, mobile accordion toggles, and Ctrl+K fuzzy search across all 61 indexed specs'},
                  ].map((item) => (
                    <div key={item.file} className="py-3 first:pt-1 last:pb-1">
                      <div className="font-mono text-xs font-semibold text-[#10B981] mb-1">
                        {item.file}
                      </div>
                      <p className="text-xs text-[#8FA3B0] leading-relaxed">{item.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ae-card">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-[#E2E8F0]">
                    5-Page Multi-Route Architecture
                  </span>
                  <span className="font-mono text-xs text-[#8FA3B0]">data-page routing</span>
                </div>
                <div className="divide-y divide-[#18313C] text-sm">
                  {[
                    {page: 'index.html', title: 'Overview', group: 'engines' as SearchGroup, note: 'Hero architecture, 5-tier overview & 42-engine summary'},
                    {page: 'routing.html', title: 'Routing & Math', group: 'routing' as SearchGroup, note: 'Gemini, Groq, Qwen-Math, Claude, NumPy/SymPy & Client BigInt'},
                    {page: 'engines.html', title: '42 Engines', group: 'engines' as SearchGroup, note: 'Complete 42-engine registry (2+2+24+12+1+1)'},
                    {page: 'usage.html', title: 'Usage & Access', group: 'usage' as SearchGroup, note: 'Personal plans, Merit ELO unlocks, Guild AI, PAYG & Token Meter'},
                    {page: 'security.html', title: 'Security & Ops', group: 'security' as SearchGroup, note: 'Zero-Copy Genome, T-0 Lock, Soft-Pinch Simulator, 14-Point Shield'},
                  ].map((route) => (
                    <div
                      key={route.page}
                      className="py-2.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-[#E2E8F0]">
                            {route.page}
                          </span>
                          <span className="text-xs text-[#8FA3B0]">· {route.title}</span>
                        </div>
                        <p className="text-xs text-[#647B89] truncate">{route.note}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenSearch(route.group)}
                        className="text-xs font-mono text-[#10B981] hover:underline whitespace-nowrap shrink-0"
                      >
                        Search scope
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Canonical 42-Engine Pre-Indexed Registry Explorer */}
        <section id="engine-directory" className="ae-section">
          <div className="ae-container">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[#E2E8F0] mb-1">
                  Canonical 42-Engine Search Index
                </h2>
                <p className="text-sm text-[#8FA3B0]">
                  Every engine pre-indexed in <span className="font-mono text-[#E2E8F0]">app.js</span> for instant <span className="font-mono text-[#E2E8F0]">Ctrl+K</span> lookup.
                </p>
              </div>
              <button
                type="button"
                className="ae-btn-secondary"
                onClick={() => handleOpenSearch('engines')}
              >
                <Search className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                <span>Filter in Ctrl+K Modal</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Filter 42 engines by category">
              {ENGINE_FAMILIES.map((fam) => {
                const active = activeFamily === fam.id;
                return (
                  <button
                    key={fam.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFamily(fam.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors border ${
                      active
                        ? 'bg-[#10B981] text-[#03140E] border-[#10B981] font-semibold'
                        : 'bg-[#0B181E] text-[#8FA3B0] border-[#18313C] hover:text-[#E2E8F0] hover:border-[#234656]'
                    }`}
                  >
                    {fam.label} <span className="font-mono opacity-80">({fam.count})</span>
                  </button>
                );
              })}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {engineCatalog.map((engine) => (
                <div
                  key={engine.id}
                  className="p-4 rounded-xl bg-[#0B181E] border border-[#18313C] flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className={`ae-result-id ${getToneClass(engine.tone)}`}>
                        #{engine.badge}
                      </span>
                      <span className="text-[11px] text-[#647B89] truncate">{engine.category}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#E2E8F0] mb-1">{engine.title}</h3>
                    <p className="text-xs text-[#8FA3B0] leading-relaxed">{engine.desc}</p>
                  </div>
                  <div className="pt-2 border-t border-[#18313C] flex items-center justify-between text-[11px] font-mono text-[#647B89]">
                    <span>{engine.id}</span>
                    <span className="truncate max-w-[190px]">{engine.url}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
           4-Column Footer Sitemap
           ==================================================================== */}
      <footer className="ae-footer">
        <div className="ae-container">
          <div className="ae-footer-grid">
            <div>
              <a href="#main-content" className="ae-footer-brand">
                <svg
                  className="ae-brand-icon"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M16 2.5L27.69 9.25V22.75L16 29.5L4.31 22.75V9.25L16 2.5Z"
                    fill="#040B0E"
                    stroke="#10B981"
                    strokeWidth="2"
                  />
                  <path
                    d="M16 8.5L22.5 21.5H19.4L16 14.3L12.6 21.5H9.5L16 8.5Z"
                    fill="#10B981"
                  />
                </svg>
                <span className="ae-brand-text">ARITHMO-EDGE · AI CORE</span>
              </a>
              <p className="ae-footer-desc">
                The 42-Engine Hybrid Neural &amp; Symbolic AI Core powering Olympiad Edge across
                automated proof verification, Socratic tutoring, Question-Forge synthesis, and
                QPRT-4 competitive integrity.
              </p>
              <p className="ae-footer-founders">
                Co-founded by Rayaan Tasnim{' '}
                <span className="ae-footer-handle">@rayaantasnim</span> &amp; Jalees Habib{' '}
                <span className="ae-footer-handle">@jaleeshabib</span>
              </p>
            </div>

            <div>
              <h2 className="ae-footer-col-title">Routing &amp; Models</h2>
              <ul className="ae-footer-links">
                <li>
                  <a
                    href="routing.html#tier-gemini"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, '01. Gemini Pro & Flash (1x)', 'routing.html#tier-gemini')}
                  >
                    01. Gemini Pro &amp; Flash (1x)
                  </a>
                </li>
                <li>
                  <a
                    href="routing.html#tier-groq"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, '02. Groq Ensurance Engine (1x)', 'routing.html#tier-groq')}
                  >
                    02. Groq Ensurance Engine (1x)
                  </a>
                </li>
                <li>
                  <a
                    href="routing.html#tier-qwen-math"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, '03. Qwen-Math Specialist (2x)', 'routing.html#tier-qwen-math')}
                  >
                    03. Qwen-Math Specialist (2x)
                  </a>
                </li>
                <li>
                  <a
                    href="routing.html#tier-claude"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, '04. Claude Frontier Fallback', 'routing.html#tier-claude')}
                  >
                    04. Claude Frontier Fallback
                  </a>
                </li>
                <li>
                  <a
                    href="routing.html#tier-sympy-sandbox"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, '05. NumPy + SymPy Sandbox', 'routing.html#tier-sympy-sandbox')}
                  >
                    05. NumPy + SymPy Sandbox
                  </a>
                </li>
                <li>
                  <a
                    href="routing.html#tier-bigint-offload"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, '06. Client BigInt Offload', 'routing.html#tier-bigint-offload')}
                  >
                    06. Client BigInt Offload
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="ae-footer-col-title">Usage &amp; Access</h2>
              <ul className="ae-footer-links">
                <li>
                  <a
                    href="usage.html#usage-limits"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, 'Personal Plans', 'usage.html#usage-limits')}
                  >
                    Personal Plans (Free–Singularity)
                  </a>
                </li>
                <li>
                  <a
                    href="usage.html#governance-merit"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, 'Merit Unlocks & Prime Sovereign', 'usage.html#governance-merit')}
                  >
                    Merit Unlocks &amp; Prime Sovereign
                  </a>
                </li>
                <li>
                  <a
                    href="usage.html#academy-quotas"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, 'Academy Guild AI Quotas', 'usage.html#academy-quotas')}
                  >
                    Academy Guild AI Quotas
                  </a>
                </li>
                <li>
                  <a
                    href="usage.html#payg-packs"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, 'Permanent PAYG Token Packs', 'usage.html#payg-packs')}
                  >
                    Permanent PAYG Token Packs
                  </a>
                </li>
                <li>
                  <a
                    href="usage.html#token-meter"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, 'Semantic Token Meter', 'usage.html#token-meter')}
                  >
                    Semantic Token Meter
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="ae-footer-col-title">42 Engines &amp; QPRT-4</h2>
              <ul className="ae-footer-links">
                <li>
                  <a
                    href="engines.html#cat-mentors"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, 'Personal & Guild Mentors', 'engines.html#cat-mentors')}
                  >
                    Personal &amp; Guild Mentors (2)
                  </a>
                </li>
                <li>
                  <a
                    href="engines.html#cat-qprt4"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, 'QPRT-4 Integrity Guardians', 'engines.html#cat-qprt4')}
                  >
                    QPRT-4 Integrity Guardians (24)
                  </a>
                </li>
                <li>
                  <a
                    href="engines.html#cat-forge"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, 'Question-Forge & Anti-LLM', 'engines.html#cat-forge')}
                  >
                    Question-Forge &amp; Anti-LLM (12)
                  </a>
                </li>
                <li>
                  <a
                    href="security.html#soft-pinch-simulator"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, 'Arithmo Alert AI · Soft-Pinch', 'security.html#soft-pinch-simulator')}
                  >
                    Arithmo Alert AI · Soft-Pinch
                  </a>
                </li>
                <li>
                  <a
                    href="engines.html#cat-headquarters"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, 'Headquarters AI · Subsite #12', 'engines.html#cat-headquarters')}
                  >
                    Headquarters AI · Subsite #12
                  </a>
                </li>
                <li>
                  <a
                    href="security.html#legal-shield"
                    className="ae-footer-link"
                    onClick={(e) => handleShellLinkClick(e, '14-Point Legal Shield', 'security.html#legal-shield')}
                  >
                    14-Point Legal Shield
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="ae-footer-bottom">
            <span>&copy; 2026 Olympiad Edge · Arithmo-Edge AI Core</span>
            <span className="font-mono">2 + 2 + 24 + 12 + 1 + 1 = 42 Engines · Schema v1.2</span>
          </div>
        </div>
      </footer>

      {/* ====================================================================
           Live Ctrl+K Command Search Modal
           ==================================================================== */}
      <div
        id="ae-search-backdrop"
        className={`ae-modal-backdrop${searchOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ae-search-label"
        aria-hidden={!searchOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSearchOpen(false);
        }}
      >
        <div className="ae-modal">
          <div className="ae-modal-search-row">
            <Search className="ae-modal-search-icon" aria-hidden="true" />
            <label id="ae-search-label" htmlFor="ae-search-input" className="sr-only">
              Search 42 engines, routing tiers, quota packs, and QPRT-4 specifications
            </label>
            <input
              ref={searchInputRef}
              id="ae-search-input"
              type="text"
              className="ae-modal-input"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedIdx(0);
              }}
              placeholder="Search 42 engines, routing tiers, SP-409, SymPy, Singularity, PAYG..."
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="button"
              className="ae-modal-esc"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
            >
              ESC
            </button>
          </div>

          <div className="ae-modal-filters" role="tablist" aria-label="Filter search results">
            {[
              {id: 'all' as SearchGroup, label: 'All Specs'},
              {id: 'engines' as SearchGroup, label: '42 Engines'},
              {id: 'routing' as SearchGroup, label: 'Routing & Math'},
              {id: 'usage' as SearchGroup, label: 'Quotas & PAYG'},
              {id: 'security' as SearchGroup, label: 'Security & QPRT-4'},
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`ae-filter-tab${searchGroup === tab.id ? ' is-active' : ''}`}
                onClick={() => {
                  setSearchGroup(tab.id);
                  setSelectedIdx(0);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="ae-modal-results" role="listbox" aria-label="Search results">
            {visibleSearchResults.length === 0 ? (
              <div className="ae-modal-empty">
                No matching engines, routing tiers, or specifications for &ldquo;{searchQuery}&rdquo;.
                Try <span className="font-mono">SymPy</span>, <span className="font-mono">SP-409</span>,{' '}
                <span className="font-mono">Qwen-Math</span>, or{' '}
                <span className="font-mono">Singularity</span>.
              </div>
            ) : (
              visibleSearchResults.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.url}
                  className={`ae-result-item${idx === selectedIdx ? ' is-selected' : ''}`}
                  role="option"
                  aria-selected={idx === selectedIdx}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={(e) => {
                    e.preventDefault();
                    setSearchOpen(false);
                    setSelectedRouteTarget(`${item.title} (${item.url})`);
                  }}
                >
                  <div className="ae-result-main">
                    <span className={`ae-result-id ${getToneClass(item.tone)}`}>{item.badge}</span>
                    <div className="ae-result-copy">
                      <div className="ae-result-title">
                        <span>{item.title}</span>
                        <span className="ae-result-cat">{item.category}</span>
                      </div>
                      <div className="ae-result-desc">{item.desc}</div>
                    </div>
                  </div>
                  <span className="ae-result-route">{item.url}</span>
                </a>
              ))
            )}
          </div>

          <div className="ae-modal-footer">
            <span className="font-mono tabular-nums">
              {filteredSearchResults.length} result{filteredSearchResults.length === 1 ? '' : 's'} indexed
            </span>
            <div className="ae-modal-hints">
              <span>
                <kbd className="ae-kbd">&uarr;&darr;</kbd> Navigate
              </span>
              <span>
                <kbd className="ae-kbd">Enter</kbd> Open
              </span>
              <span>
                <kbd className="ae-kbd">Esc</kbd> Close
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";

const manifesto = [
  {
    id: "01",
    title: "Judicial Receipts",
    copy: "Verified advocates review public reasoning, conflicts, and constitutional notes before power becomes permanent.",
    metric: "100% public trail"
  },
  {
    id: "02",
    title: "Open Exam Stack",
    copy: "CBT infrastructure, audit logs, and bug bounty reports live in public view because futures deserve inspectable code.",
    metric: "Zero black boxes"
  },
  {
    id: "03",
    title: "Local Schools",
    copy: "Community bodies run schools and hospitals with transparent budgets, minimal fees, and donation-backed upgrades.",
    metric: "Ward-level control"
  },
  {
    id: "04",
    title: "Land Reset",
    copy: "A GIS resurvey maps public property and enforcement timelines so demolition cannot become selective theatre.",
    metric: "One map, one rule"
  },
  {
    id: "05",
    title: "Media Ledger",
    copy: "Funding disclosures, correction trails, and repeat-offender penalties make propaganda expensive again.",
    metric: "Source visible"
  },
  {
    id: "06",
    title: "Citizen Console",
    copy: "A single civic dashboard turns RTIs, complaints, and public works into trackable tickets with owners.",
    metric: "No vanishing files"
  }
];

const systemCards = [
  ["Paper leak", "Quarantined", 91],
  ["Nepotism", "Under review", 74],
  ["Fake news", "Spray queued", 68],
  ["File delay", "Escalated", 83]
] as const;

const roadmap = [
  ["Phase 01", "Launch public irritation dashboard", "Live metrics for exam leaks, pollution, job stress, and pending civic work."],
  ["Phase 02", "Ship accountability workflows", "Turn every complaint into a public ticket with status, owner, and deadline."],
  ["Phase 03", "Open the audit layer", "Publish reusable templates for school budgets, tribunal logs, and land survey views."]
] as const;

const characters = ["UPSC Monk", "RTI Wizard", "Angry Taxpayer", "Dashboard Vigilante"];

const litches = [
  { label: "Delay", left: "18%", top: "24%", delay: "0s" },
  { label: "Leak", left: "68%", top: "18%", delay: ".18s" },
  { label: "Spin", left: "76%", top: "58%", delay: ".36s" },
  { label: "Bias", left: "34%", top: "70%", delay: ".54s" },
  { label: "Fear", left: "48%", top: "42%", delay: ".72s" }
];

const kalaHitBottle =
  "https://gcplgoodknightstg.blob.core.windows.net/godrejhit/products/19c62c3d606375705083ab0.png";

export default function HomePage() {
  const [members, setMembers] = useState(0);
  const [joined, setJoined] = useState(false);
  const [joining, setJoining] = useState(false);
  const [sprayBurst, setSprayBurst] = useState(1);
  const [corruption, setCorruption] = useState(42);
  const [character, setCharacter] = useState(characters[1]);

  const cleaned = useMemo(() => Math.max(6, 100 - corruption), [corruption]);

  useEffect(() => {
    fetch("/api/members", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setMembers(data.count ?? 0))
      .catch(() => setMembers(0));
  }, []);

  async function joinParty() {
    setJoining(true);
    try {
      const response = await fetch("/api/members", { method: "POST" });
      const data = await response.json();
      setMembers(data.count ?? members);
      setJoined(true);
    } finally {
      setJoining(false);
    }
  }

  function spray() {
    setSprayBurst((value) => value + 1);
    setCorruption((value) => Math.max(8, value - 9));
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#eaf1f7] text-[#071225]">
      <Navigation />
      <Hero members={members} joined={joined} joining={joining} onJoin={joinParty} onSpray={spray} sprayBurst={sprayBurst} />
      <TrustBand />
      <Manifesto />
      <ControlRoom
        corruption={corruption}
        cleaned={cleaned}
        setCorruption={setCorruption}
        character={character}
        setCharacter={setCharacter}
        onSpray={spray}
        sprayBurst={sprayBurst}
      />
      <Roadmap />
      <JoinPanel members={members} joined={joined} joining={joining} onJoin={joinParty} />
      <Footer />
    </main>
  );
}

function Navigation() {
  return (
    <nav className="fixed left-1/2 top-4 z-50 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2 rounded-2xl border border-white/70 bg-white/78 px-4 py-3 shadow-[0_18px_50px_rgba(22,41,70,.12)] backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3">
        <a href="#home" className="flex items-center gap-3">
          <SprayLogo small />
          <span className="font-display text-lg font-black tracking-normal text-[#071225]">Kala Hit<span className="text-[#00b894]">.</span></span>
        </a>
        <div className="hidden items-center gap-7 text-xs font-semibold text-[#46566d] md:flex">
          <a href="#manifesto">Manifesto</a>
          <a href="#control-room">Control Room</a>
          <a href="#roadmap">Roadmap</a>
        </div>
        <a href="#join" className="rounded-xl bg-[#071225] px-4 py-2 text-xs font-bold text-white shadow-[0_10px_24px_rgba(7,18,37,.18)]">
          Join Party
        </a>
      </div>
    </nav>
  );
}

function Hero({
  members,
  joined,
  joining,
  onJoin,
  onSpray,
  sprayBurst
}: {
  members: number;
  joined: boolean;
  joining: boolean;
  onJoin: () => void;
  onSpray: () => void;
  sprayBurst: number;
}) {
  return (
    <section id="home" className="relative px-5 pb-20 pt-28 sm:px-8">
      <div className="mx-auto grid min-h-[760px] max-w-6xl items-center gap-12 lg:grid-cols-[1.02fr_.98fr]">
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#bfeae4] bg-[#f4fffd] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#008f7a]">
            <span className="h-2 w-2 rounded-full bg-[#00d6a0]" />
            Available for public cleanup
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-[clamp(3.3rem,8vw,7.25rem)] font-black leading-[.88] text-[#071225]">
            Kala Hit Party
          </h1>
          <p className="mt-5 max-w-2xl text-xl font-semibold leading-8 text-[#071225] sm:text-2xl">
            A professional civic-tech parody for spraying litches out of the system.
          </p>
          <p className="mt-5 max-w-2xl leading-8 text-[#516176]">
            The idea stays sharp: public accountability, open audits, decentralised services, and a dramatic spray-can protocol for corruption, delay, and propaganda.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onJoin}
              disabled={joining || joined}
              className="rounded-xl bg-[#071225] px-5 py-4 text-sm font-bold text-white shadow-[0_14px_30px_rgba(7,18,37,.18)] transition hover:-translate-y-0.5 disabled:opacity-60"
            >
              {joined ? "Member Registered" : joining ? "Registering..." : "Join Kala Hit Party"}
            </button>
            <button
              onClick={onSpray}
              className="rounded-xl border border-[#bfd0df] bg-white px-5 py-4 text-sm font-bold text-[#071225] shadow-[0_14px_30px_rgba(47,77,112,.1)] transition hover:-translate-y-0.5"
            >
              Run Spray Animation
            </button>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            <Stat value={members.toLocaleString()} label="Members" />
            <Stat value="0" label="VIP Immunity" />
            <Stat value="24/7" label="Audit Mode" />
          </div>
        </div>

        <div className="relative z-10">
          <div className="hero-console relative overflow-hidden rounded-[28px] border border-white/80 bg-white/70 p-5 shadow-[0_30px_80px_rgba(36,62,93,.18)] backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00a88f]">System scan</p>
                <h2 className="mt-2 font-display text-3xl font-black">Litch Removal Unit</h2>
              </div>
              <SprayLogo />
            </div>
            <div className="relative mt-6 h-[440px] overflow-hidden rounded-2xl border border-[#d6e2ed] bg-[#edf6f9]">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.9),rgba(234,246,244,.45))]" />
              <div className="absolute left-8 top-8 rounded-2xl border border-[#d6e2ed] bg-white/82 p-4 shadow-[0_18px_40px_rgba(42,77,104,.12)]">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6b788b]">Threat queue</p>
                <p className="mt-1 font-display text-4xl font-black text-[#071225]">05</p>
              </div>
              <SystemBoard burst={sprayBurst} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SprayLogo({ small = false }: { small?: boolean }) {
  return (
    <span className={`spray-logo ${small ? "spray-logo-small" : ""}`} aria-label="Kala Hit spray logo" role="img">
      <img src={kalaHitBottle} alt="" className="spray-bottle-image" />
      <span className="spray-jet" />
    </span>
  );
}

function SystemBoard({ burst }: { burst: number }) {
  return (
    <div className="absolute inset-0">
      <div key={`mist-${burst}`} className="system-mist" />
      <div className="absolute bottom-8 left-8 right-8 grid gap-3">
        {systemCards.map(([name, status, value]) => (
          <div key={name} className="rounded-2xl border border-white/80 bg-white/82 p-4 shadow-[0_14px_34px_rgba(50,80,105,.12)] backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-black text-[#071225]">{name}</p>
                <p className="mt-1 text-xs font-semibold text-[#6b788b]">{status}</p>
              </div>
              <span className="rounded-full bg-[#e7fff8] px-3 py-1 text-xs font-black text-[#009e83]">{value}%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#dfeaf2]">
              <div className="h-full rounded-full bg-[#00c89b]" style={{ width: `${value}%` }} />
            </div>
          </div>
        ))}
      </div>
      {litches.map((item) => (
        <span
          key={`${burst}-${item.label}`}
          className="litch-chip"
          style={{ left: item.left, top: item.top, animationDelay: item.delay }}
        >
          {item.label}
        </span>
      ))}
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/80 bg-white/62 p-4 shadow-[0_14px_32px_rgba(49,80,108,.1)] backdrop-blur">
      <div className="font-display text-2xl font-black text-[#071225] sm:text-3xl">{value}</div>
      <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#637287]">{label}</div>
    </div>
  );
}

function TrustBand() {
  return (
    <section className="px-5 py-4 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-3 rounded-3xl border border-white/80 bg-white/55 p-3 shadow-[0_18px_55px_rgba(54,84,112,.1)] backdrop-blur md:grid-cols-4">
        {["Receipts over rallies", "Open audits", "Local-first services", "Spray-grade satire"].map((line) => (
          <div key={line} className="rounded-2xl bg-[#f8fbfe] px-4 py-4 text-center text-sm font-bold text-[#46566d]">
            {line}
          </div>
        ))}
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section id="manifesto" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Manifesto" title="Governance, But With Product Discipline" copy="The satire is the wrapper. The operating system underneath is public records, visible workflows, and no secret immunity for powerful people." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {manifesto.map((item) => (
            <article key={item.id} className="rounded-2xl border border-[#d6e2ed] bg-white/72 p-5 shadow-[0_18px_45px_rgba(44,74,103,.1)] backdrop-blur transition hover:-translate-y-1 hover:border-[#9ee8dc]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#00a88f]">{item.id}</span>
                <span className="rounded-full bg-[#e8fff8] px-3 py-1 text-[11px] font-bold text-[#008f7a]">{item.metric}</span>
              </div>
              <h3 className="mt-8 font-display text-2xl font-black text-[#071225]">{item.title}</h3>
              <p className="mt-4 leading-7 text-[#516176]">{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ControlRoom({
  corruption,
  cleaned,
  setCorruption,
  character,
  setCharacter,
  onSpray,
  sprayBurst
}: {
  corruption: number;
  cleaned: number;
  setCorruption: (value: number) => void;
  character: string;
  setCharacter: (value: string) => void;
  onSpray: () => void;
  sprayBurst: number;
}) {
  return (
    <section id="control-room" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Control Room" title="Kala Hit Spray Protocol" copy="A polished interactive panel where corruption rises, public coverage falls, and one spray resets the mood of the system." />
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.08fr_.92fr]">
          <div className="rounded-[28px] border border-white/80 bg-white/72 p-5 shadow-[0_24px_70px_rgba(41,70,99,.14)] backdrop-blur">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00a88f]">Live simulator</p>
                <h3 className="mt-2 font-display text-3xl font-black">System Cleanliness: {cleaned}%</h3>
              </div>
              <button onClick={onSpray} className="rounded-xl bg-[#071225] px-5 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(7,18,37,.18)]">
                Spray Now
              </button>
            </div>
            <input
              aria-label="Corruption level"
              type="range"
              min="0"
              max="100"
              value={corruption}
              onChange={(event) => setCorruption(Number(event.target.value))}
              className="mt-7 w-full accent-[#00b894]"
            />
            <div className="relative mt-6 h-80 overflow-hidden rounded-3xl border border-[#d6e2ed] bg-[#edf6f9]">
              <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,#78f0da,#00b894)] transition-all duration-500" style={{ height: `${cleaned}%` }} />
              <SystemBoard burst={sprayBurst + corruption} />
              <div className="absolute bottom-5 left-5 rounded-2xl bg-white/85 px-4 py-3 text-xs font-bold text-[#46566d] shadow-[0_12px_30px_rgba(41,70,99,.12)] backdrop-blur">
                Corruption pressure: {corruption}%
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="rounded-[28px] border border-white/80 bg-white/72 p-5 shadow-[0_24px_70px_rgba(41,70,99,.12)] backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00a88f]">Character loadout</p>
              <h3 className="mt-2 font-display text-3xl font-black">Choose Operator</h3>
              <div className="mt-5 grid gap-2">
                {characters.map((name) => (
                  <button
                    key={name}
                    onClick={() => setCharacter(name)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${
                      character === name ? "border-[#00b894] bg-[#e7fff8] text-[#007c68]" : "border-[#d6e2ed] bg-white text-[#516176]"
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-[28px] border border-white/80 bg-[#071225] p-5 text-white shadow-[0_24px_70px_rgba(7,18,37,.22)]">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#72f2dc]">Selected protocol</p>
              <h3 className="mt-2 font-display text-3xl font-black">{character}</h3>
              <p className="mt-4 leading-7 text-white/70">Deploys public dashboards, calm paperwork, and one extremely symbolic spray can.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Roadmap() {
  return (
    <section id="roadmap" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Roadmap" title="From Meme To Civic Interface" copy="A clean rollout path keeps the absurdity fun while making the accountability product feel believable." />
        <div className="mt-12 border-l border-[#9fd9d0] pl-6">
          {roadmap.map(([phase, title, copy]) => (
            <article key={phase} className="relative mb-8 rounded-2xl border border-[#d6e2ed] bg-white/72 p-5 shadow-[0_18px_45px_rgba(44,74,103,.1)] backdrop-blur">
              <span className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-4 border-[#eaf1f7] bg-[#00b894]" />
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#00a88f]">{phase}</p>
              <h3 className="mt-2 font-display text-2xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-[#516176]">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function JoinPanel({
  members,
  joined,
  joining,
  onJoin
}: {
  members: number;
  joined: boolean;
  joining: boolean;
  onJoin: () => void;
}) {
  return (
    <section id="join" className="px-5 py-24 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-[32px] border border-white/80 bg-white/70 p-6 shadow-[0_30px_90px_rgba(42,70,99,.16)] backdrop-blur lg:grid-cols-[.9fr_1.1fr] lg:p-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00a88f]">Membership API</p>
          <h2 className="mt-3 font-display text-5xl font-black leading-tight">Join the cleanup queue.</h2>
          <p className="mt-5 leading-8 text-[#516176]">One click registers a hashed local membership signal and updates the public counter. No bloated form, no drama.</p>
        </div>
        <div className="rounded-[28px] bg-[#071225] p-6 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#72f2dc]">Current members</p>
          <div className="my-6 font-display text-[clamp(4rem,12vw,8rem)] font-black leading-none">{members.toLocaleString()}</div>
          <button
            onClick={onJoin}
            disabled={joining || joined}
            className="w-full rounded-xl bg-white px-5 py-4 text-sm font-black text-[#071225] transition hover:-translate-y-0.5 disabled:bg-[#dbe6ef] disabled:text-[#637287]"
          >
            {joined ? "Already Registered" : joining ? "Registering..." : "Join Kala Hit Party"}
          </button>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-[#00a88f]">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl font-black leading-tight text-[#071225] sm:text-5xl">{title}</h2>
      <p className="mt-4 leading-8 text-[#516176]">{copy}</p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="px-5 py-10 text-xs text-[#637287] sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 border-t border-[#cbd9e5] pt-6 sm:flex-row">
        <span>© 2026 Kala Hit Party</span>
        <span>Public accountability, sprayed politely.</span>
      </div>
    </footer>
  );
}

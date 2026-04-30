import React, { useState } from "react";
import { motion } from "framer-motion";

const profile = {
  name: "Felipe Cami Biagetti",
  role: "Técnico Informático | Analista de Ciberseguridad",
  location: "Barcelona, Cataluña, España",
  email: "bbiagetti0@gmail.com",
  phone: "(+34) 655 623 468",
  linkedinLabel: "Felipe Cami Biagetti",
  linkedinUrl: "https://www.linkedin.com",
};

const skills = [
  { name: "Soporte Técnico", url: "https://www.microsoft.com/en-us/microsoft-365" },
  { name: "Pentesting Web", url: "https://portswigger.net/web-security" },
  { name: "Active Directory", url: "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview" },
  { name: "Ciberseguridad", url: "https://www.cisa.gov/cybersecurity" },
  { name: "Linux / Windows", url: "https://www.linux.org" },
  { name: "Redes LAN/VLAN", url: "https://www.cisco.com" },
  { name: "Burp Suite", url: "https://portswigger.net/burp" },
  { name: "Microsoft 365", url: "https://www.microsoft.com/en-us/microsoft-365" },
  { name: "Metasploit", url: "https://www.metasploit.com" },
  { name: "TCP/IP / DNS", url: "https://www.cloudflare.com/learning/dns/what-is-dns/" },
  { name: "Microsoft Sentinel", url: "https://learn.microsoft.com/en-us/azure/sentinel/" },
  { name: "Ticketing / ITSM", url: "https://www.atlassian.com/itsm" },
  { name: "SQL / Oracle", url: "https://www.oracle.com/database/" },
  { name: "KQL", url: "https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/" },
  { name: "Azure / Cloud", url: "https://azure.microsoft.com" },
  { name: "Virtualización", url: "https://www.vmware.com" }
];

const experiences = [
  {
    role: "Cazador de Recompensas — Freelance",
    company: "Synack Red Team",
    companyUrl: "https://www.synack.com",
    period: "2025 – 2026",
    icon: "bug",
    bullets: [
      "Pentesting web en plataforma privada de bug bounty sobre activos reales de clientes.",
      "Automatización de procesos de reconocimiento y detección de vulnerabilidades.",
      "Redacción de informes técnicos de vulnerabilidades encontradas."
    ]
  },
  {
    role: "Pentester Junior — Prácticas",
    company: "Wise Security Global",
    companyUrl: "https://www.wisesecurity.com",
    period: "2023 – 2024",
    icon: "shield",
    bullets: [
      "Pruebas de intrusión web y en entornos de Active Directory.",
      "Escalada de privilegios en sistemas Linux y Windows.",
      "Explotación de vulnerabilidades web: SQL Injection, XSS y APIs.",
      "Tareas de HelpDesk y soporte técnico interno.",
      "Documentación y reporting de vulnerabilidades halladas."
    ]
  },
  {
    role: "Técnico Informático — Prácticas",
    company: "Hospital Sant Rafael",
    companyUrl: "https://www.hsr-sant-rafael.com",
    period: "2021 – 2022",
    icon: "server",
    bullets: [
      "Soporte y mantenimiento de equipos informáticos, hardware y software.",
      "Instalación y configuración de sistemas operativos Windows.",
      "Administración de redes LAN/VLAN y gestión de usuarios en Active Directory.",
      "Resolución de incidencias presencial y remota mediante herramientas de ticketing."
    ]
  }
];

const education = [
  {
    title: "Microsoft SC-200 — Security Operations Analyst Associate",
    url: "https://learn.microsoft.com/en-us/certifications/security-operations-analyst/",
    place: "Microsoft · En curso",
    placeUrl: "https://learn.microsoft.com",
    period: "2026",
    text: "Microsoft Sentinel, Defender XDR, KQL, MITRE ATT&CK y Azure Security Monitoring."
  },
  {
    title: "CPTS — Certified Penetration Testing Specialist",
    url: "https://academy.hackthebox.com/preview/certifications/htb-certified-penetration-testing-specialist",
    place: "HackTheBox",
    placeUrl: "https://academy.hackthebox.com",
    period: "2024 – 2025",
    text: "12 flags completadas, más de 130 páginas de informes. Enumeración, Metasploit, Pivoting, Burp Suite, SQL Injection y API Attacks."
  },
  {
    title: "FP Grado Superior — ASIR",
    url: "https://cicles.palcam.cat/oferta-formativa/administracion-de-sistemas-informaticos-en-red/",
    place: "Ciclos Palcam",
    placeUrl: "https://www.palcam.cat",
    period: "Sep 2022 – Jun 2024",
    text: "Administración de Sistemas Informáticos en Red. Certificaciones Cisco, Oracle Academy y Java."
  },
  {
    title: "FP Grado Medio — SMR",
    url: "https://cicles.palcam.cat/oferta-formativa/sistemas-microinformaticos-y-redes/",
    place: "Ciclos Palcam",
    placeUrl: "https://www.palcam.cat",
    period: "Sep 2021 – Jun 2022",
    text: "Sistemas Microinformáticos y Redes. Certificación IT Essentials."
  },
  {
    title: "Cambridge C1 Advanced",
    url: "https://www.cambridgeenglish.org/exams-and-tests/advanced/",
    place: "Cambridge Assessment English",
    placeUrl: "https://www.cambridgeenglish.org",
    period: "2024",
    text: "Certificado de inglés avanzado C1."
  }
];

const projects = [
  {
    title: "CPTS Notes — Knowledge Base personal",
    type: "Documentación técnica interactiva",
    period: "2024 – 2025",
    icon: "notes",
    file: "/cptsnotes.ctb.pdf",
    externalUrl: "https://academy.hackthebox.com",
    description: "Base de apuntes propia desarrollada durante la preparación del CPTS, organizada por servicios, enumeración, explotación web, Active Directory, Linux, Windows y post-explotación.",
    highlights: [
      "Más de 4.000 páginas de notas técnicas estructuradas.",
      "Metodología centrada en enumeración, razonamiento y documentación.",
      "Cobertura de protocolos, vulnerabilidades, herramientas y técnicas de pentesting."
    ],
    tags: ["CPTS", "Pentesting", "Enumeración", "Linux", "Windows"]
  },
  {
    title: "HackTheBox Writeups — Machines & Starting Points",
    type: "Writeups prácticos interactivos",
    period: "2024 – 2025",
    icon: "writeup",
    file: "/writeups.ctb.pdf",
    externalUrl: "https://www.hackthebox.com",
    description: "Colección de writeups técnicos y no técnicos de máquinas de HackTheBox, incluyendo fases de reconocimiento, explotación, obtención de user/root y análisis posterior.",
    highlights: [
      "Documentación de metodología paso a paso y aprendizajes posteriores.",
      "Comparación con writeups oficiales, comunidad e IppSec para detectar gaps.",
      "Casos prácticos sobre web exploitation, Docker, CVEs, privilegios y pivoting."
    ],
    tags: ["HackTheBox", "Writeups", "Privilege Escalation", "Web", "CVEs"]
  }
];

const certifications = [
  { name: "CPTS — Certified Penetration Testing Specialist", url: "https://academy.hackthebox.com/preview/certifications/htb-certified-penetration-testing-specialist" },
  { name: "Cambridge C1 Advanced", url: "https://www.cambridgeenglish.org/exams-and-tests/advanced/" },
  { name: "CyberOps Associate", url: "https://www.netacad.com/courses/cyberops-associate" },
  { name: "CCNAV7", url: "https://www.netacad.com/courses/networking" },
  { name: "Network Security", url: "https://www.netacad.com/courses/network-security" },
  { name: "Oracle Academy", url: "https://academy.oracle.com" },
  { name: "IT Essentials", url: "https://www.netacad.com/courses/it-essentials" },
  { name: "Synack Red Team", url: "https://www.synack.com/red-team/" }
];

const iconPaths = {
  shield: "M12 3l7 3v5c0 5-3.3 9.7-7 11-3.7-1.3-7-6-7-11V6l7-3z",
  terminal: "M4 7l5 5-5 5M12 17h8",
  mail: "M4 6h16v12H4z M4 7l8 6 8-6",
  phone: "M6 4h4l2 5-3 2c1.3 2.7 3.3 4.7 6 6l2-3 5 2v4c0 1-1 2-2 2C10 22 2 14 2 6c0-1 1-2 2-2h2z",
  pin: "M12 21s7-5.4 7-11a7 7 0 10-14 0c0 5.6 7 11 7 11z M12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  linkedin: "M5 8h3v11H5z M6.5 5.5a1.8 1.8 0 110-3.6 1.8 1.8 0 010 3.6z M11 8h3v1.7c.6-1 1.7-2 3.5-2 2.5 0 4.5 1.6 4.5 5.1V19h-3v-5.6c0-1.5-.6-2.6-2-2.6-1.1 0-1.8.7-2.1 1.5-.1.3-.1.6-.1.9V19h-3V8z",
  external: "M14 4h6v6 M20 4l-9 9 M20 14v6H4V4h6",
  server: "M4 5h16v6H4z M4 13h16v6H4z M7 8h.01 M7 16h.01",
  bug: "M8 8h8v10a4 4 0 01-8 0V8z M9 4l2 3M15 4l-2 3M4 13h4M16 13h4M5 19l3-2M19 19l-3-2",
  graduation: "M3 8l9-4 9 4-9 4-9-4z M7 11v4c2 2 8 2 10 0v-4 M21 8v6",
  award: "M12 15a6 6 0 100-12 6 6 0 000 12z M9 14l-1 7 4-2 4 2-1-7",
  briefcase: "M9 6V4h6v2 M4 7h16v12H4z M4 12h16",
  code: "M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14",
  notes: "M5 4h11l3 3v13H5z M16 4v4h4 M8 10h8 M8 14h8 M8 18h5",
  writeup: "M4 5h16v14H4z M8 9h8 M8 13h8 M8 17h5",
  close: "M6 6l12 12M18 6L6 18",
  eye: "M2 12s4-7 10-7 10-7 10-7-4-7-10-7S2 12 2 12z M12 15a3 3 0 100-6 3 3 0 000 6z",
  link: "M10 13a5 5 0 007.1 0l2-2a5 5 0 00-7.1-7.1l-1 1M14 11a5 5 0 00-7.1 0l-2 2A5 5 0 0012 20.1l1-1"
};

function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={iconPaths[name] || iconPaths.code} />
    </svg>
  );
}

function SectionTitle({ eyebrow, title }) {
  return (
    <div className="mb-8">
      <p className="mb-2 text-sm uppercase tracking-[0.35em] text-cyan-300/80">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
    </div>
  );
}

function GlassCard({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 backdrop-blur transition hover:border-cyan-300/30 ${className}`}>
      {children}
    </div>
  );
}

function ExternalLink({ href, children, className = "" }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1.5 transition hover:text-cyan-200 ${className}`}>
      {children}
      <Icon name="external" className="h-3.5 w-3.5" />
    </a>
  );
}

function DocumentModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
      <div className="relative h-[92vh] w-full max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-[#070b1d] shadow-2xl shadow-black">
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-5 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-300/80">Documento interactivo</p>
            <h3 className="mt-1 text-lg font-semibold text-white">{project.title}</h3>
          </div>
          <button onClick={onClose} className="rounded-full border border-white/10 p-3 text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-200" aria-label="Cerrar visor">
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>
        <iframe title={project.title} src={project.file} className="h-[calc(92vh-73px)] w-full bg-white" />
      </div>
    </div>
  );
}

function runPortfolioDataTests() {
  const tests = [
    { name: "skills are loaded", pass: skills.length >= 10 },
    { name: "experience entries are loaded", pass: experiences.length === 3 },
    { name: "education entries are loaded", pass: education.length >= 5 },
    { name: "project entries are loaded", pass: projects.length === 2 },
    { name: "certification links are loaded", pass: certifications.every((item) => item.url) },
    { name: "project files exist as strings", pass: projects.every((item) => typeof item.file === "string" && item.file.endsWith(".pdf")) },
    { name: "project icons exist", pass: projects.every((item) => Boolean(iconPaths[item.icon])) },
    { name: "experience links exist", pass: experiences.every((item) => Boolean(item.companyUrl)) }
  ];

  if (typeof console !== "undefined") {
    tests.forEach((test) => console.assert(test.pass, `Portfolio test failed: ${test.name}`));
  }

  return tests;
}

runPortfolioDataTests();

export default function PortfolioFelipeCami() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <main className="min-h-screen overflow-hidden bg-[#050816] text-slate-200">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[-12rem] top-[-12rem] h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-10rem] top-40 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute bottom-[-14rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-blue-700/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:44px_44px] opacity-20" />
      </div>

      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 ring-1 ring-cyan-300/30">
            <Icon name="terminal" className="h-5 w-5 text-cyan-300" />
          </div>
          <span className="text-sm font-semibold tracking-widest text-white">FELIPE CAMI</span>
        </div>
        <div className="hidden gap-3 md:flex">
          <a href="#experiencia" className="rounded-full border border-white/10 px-5 py-2 text-sm text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-200">Experiencia</a>
          <a href="#proyectos" className="rounded-full border border-white/10 px-5 py-2 text-sm text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-200">Proyectos</a>
          <ExternalLink href={profile.linkedinUrl} className="rounded-full border border-white/10 px-5 py-2 text-sm text-slate-200 hover:border-cyan-300/60">LinkedIn</ExternalLink>
        </div>
      </nav>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:pt-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-200">
            <Icon name="shield" className="h-4 w-4" /> {profile.role}
          </div>
          <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-white md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Técnico Informático con experiencia en soporte IT y ciberseguridad ofensiva. Perfil orientado a HelpDesk, administración de sistemas y progresión hacia Blue Team, con formación práctica en entornos defensivos y ofensivos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-200">
              <Icon name="mail" className="h-4 w-4" /> Enviar email
            </a>
            <a href="#proyectos" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 font-medium text-white transition hover:border-violet-300/60 hover:text-violet-200">
              Ver proyectos <Icon name="external" className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <GlassCard className="relative overflow-hidden">
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-cyan-300/20 blur-2xl" />
            <div className="relative">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300/20 to-violet-400/20 ring-1 ring-white/10">
                <Icon name="code" className="h-10 w-10 text-cyan-200" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Contacto</h3>
              <div className="mt-5 space-y-4 text-sm text-slate-300">
                <p className="flex items-center gap-3"><Icon name="pin" className="h-4 w-4 text-cyan-300" /> {profile.location}</p>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-3 transition hover:text-cyan-200"><Icon name="mail" className="h-4 w-4 text-cyan-300" /> {profile.email}</a>
                <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-3 transition hover:text-cyan-200"><Icon name="phone" className="h-4 w-4 text-cyan-300" /> {profile.phone}</a>
                <ExternalLink href={profile.linkedinUrl} className="text-slate-300"><Icon name="linkedin" className="h-4 w-4 text-cyan-300" /> LinkedIn: {profile.linkedinLabel}</ExternalLink>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <ExternalLink href="https://learn.microsoft.com/en-us/certifications/security-operations-analyst/" className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/10 hover:ring-cyan-300/40">
                  <span><span className="block text-2xl font-bold text-white">2026</span><span className="mt-1 block text-xs uppercase tracking-widest text-slate-400">SC-200 en curso</span></span>
                </ExternalLink>
                <ExternalLink href="https://www.cambridgeenglish.org/exams-and-tests/advanced/" className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/10 hover:ring-cyan-300/40">
                  <span><span className="block text-2xl font-bold text-white">C1</span><span className="mt-1 block text-xs uppercase tracking-widest text-slate-400">Inglés avanzado</span></span>
                </ExternalLink>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </section>

      <section id="experiencia" className="relative z-10 mx-auto max-w-7xl px-6 py-16">
        <SectionTitle eyebrow="Trayectoria" title="Experiencia profesional" />
        <div className="grid gap-5">
          {experiences.map((item, index) => (
            <motion.div key={item.role} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }}>
              <GlassCard>
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-4">
                    <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 ring-1 ring-cyan-300/20">
                      <Icon name={item.icon} className="h-6 w-6 text-cyan-300" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                      <ExternalLink href={item.companyUrl} className="mt-1 text-cyan-200">{item.company}</ExternalLink>
                      <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-300">
                        {item.bullets.map((bullet) => <li key={bullet}>• {bullet}</li>)}
                      </ul>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300">{item.period}</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <SectionTitle eyebrow="Stack" title="Habilidades técnicas" />
          <GlassCard>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <ExternalLink key={skill.name} href={skill.url} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-200 hover:border-cyan-300/40">
                  {skill.name}
                </ExternalLink>
              ))}
            </div>
          </GlassCard>
        </div>

        <div>
          <SectionTitle eyebrow="Formación" title="Educación y certificaciones" />
          <div className="space-y-4">
            {education.map((item) => (
              <GlassCard key={item.title}>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-400/10 ring-1 ring-violet-300/20">
                    <Icon name="graduation" className="h-5 w-5 text-violet-200" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                      <ExternalLink href={item.url} className="font-semibold text-white">{item.title}</ExternalLink>
                      <span className="text-sm text-cyan-200">{item.period}</span>
                    </div>
                    <ExternalLink href={item.placeUrl} className="mt-1 text-sm text-slate-400">{item.place}</ExternalLink>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section id="proyectos" className="relative z-10 mx-auto max-w-7xl px-6 py-16">
        <SectionTitle eyebrow="Portfolio técnico" title="Proyectos y documentación interactiva" />
        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }}>
              <GlassCard className="h-full">
                <div className="flex h-full flex-col">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 ring-1 ring-cyan-300/20">
                        <Icon name={project.icon} className="h-6 w-6 text-cyan-300" />
                      </div>
                      <div>
                        <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/80">{project.type}</p>
                        <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300">{project.period}</span>
                  </div>
                  <p className="text-sm leading-6 text-slate-300">{project.description}</p>
                  <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-300">
                    {project.highlights.map((item) => <li key={item}>• {item}</li>)}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <button onClick={() => setActiveProject(project)} className="inline-flex w-fit items-center gap-2 rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-medium text-slate-950 transition hover:bg-cyan-200">
                      <Icon name="eye" className="h-4 w-4" /> Leer documento
                    </button>
                    <ExternalLink href={project.externalUrl} className="rounded-full border border-white/10 px-5 py-2.5 text-sm text-slate-200 hover:border-cyan-300/60">Ver referencia</ExternalLink>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-16">
        <SectionTitle eyebrow="Reconocimiento" title="Logros destacados" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert) => (
            <ExternalLink key={cert.name} href={cert.url} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 backdrop-blur hover:border-cyan-300/40">
              <span>
                <Icon name="award" className="mb-4 h-6 w-6 text-cyan-300" />
                <span className="block text-sm font-medium leading-6 text-white">{cert.name}</span>
              </span>
            </ExternalLink>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-10">
        <div className="rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-cyan-300/10 via-white/[0.04] to-violet-500/10 p-8 text-center shadow-2xl shadow-black/30 md:p-12">
          <Icon name="briefcase" className="mx-auto mb-5 h-10 w-10 text-cyan-200" />
          <h2 className="text-3xl font-semibold text-white md:text-4xl">Disponible para oportunidades HelpDesk, Técnico IT y ciberseguridad junior</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Perfil técnico con base sólida en soporte, redes, sistemas y seguridad ofensiva, actualmente ampliando competencias hacia operaciones de seguridad y Blue Team.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-100">
              <Icon name="mail" className="h-4 w-4" /> Contactar ahora
            </a>
            <ExternalLink href={profile.linkedinUrl} className="rounded-full border border-white/10 px-6 py-3 font-medium text-white hover:border-cyan-300/60">LinkedIn</ExternalLink>
          </div>
        </div>
      </section>

      <DocumentModal project={activeProject} onClose={() => setActiveProject(null)} />
    </main>
  );
}

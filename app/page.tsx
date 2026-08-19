'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  FileText, 
  Download, 
  Linkedin, 
  Github, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Trophy, 
  Award, 
  Cpu, 
  BarChart3, 
  ShieldCheck, 
  Layers, 
  ExternalLink, 
  X, 
  CheckCircle2, 
  ChevronRight,
  Sparkles,
  Bot,
  Database,
  Code
} from 'lucide-react';

export default function PortfolioPage() {
  const [isCoverLetterOpen, setIsCoverLetterOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-200 relative selection:bg-teal-500 selection:text-white">
      {/* Glow Backdrop Effects */}
      <div className="fixed top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="fixed bottom-1/3 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#090d16]/80 border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#hero" className="font-bold text-xl tracking-tight text-white flex items-center gap-1.5 group">
            <span className="text-teal-400 font-mono">&lt;</span>
            <span>Raghav Magalur</span>
            <span className="text-teal-400 font-mono">/&gt;</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-teal-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-teal-400 transition-colors">Skills</a>
            <a href="#experience" className="hover:text-teal-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-teal-400 transition-colors">Projects</a>
            <a href="#certifications" className="hover:text-teal-400 transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-teal-400 transition-colors">Contact</a>
          </nav>

          <a 
            href="./BusinessDeveloper_RaghavMagalur_CV.pdf" 
            download 
            className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 transition-all transform hover:-translate-y-0.5 shadow-md shadow-teal-500/20"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 space-y-24 py-12">
        {/* HERO / INTRO SECTION */}
        <section id="hero" className="pt-8 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Available for Opportunities</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm <span className="gradient-text">Raghav Magalur</span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-300">
                AI Generalist &amp; Business Developer
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
              Creative engineer with over <strong>8 years of experience</strong> in analytics, operations, and intelligent automation. 
              Specializing in Power Platform, custom AI agents, Power BI dashboards, and data-driven process optimization.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="./BusinessDeveloper_RaghavMagalur_CV.pdf" 
                download 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-sm transition-all transform hover:-translate-y-0.5 shadow-lg shadow-teal-500/25"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>

              <button 
                onClick={() => setIsCoverLetterOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-white font-semibold text-sm transition-all transform hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4 text-teal-400" />
                <span>Read Cover Letter</span>
              </button>
            </div>

            <div className="flex items-center gap-5 pt-4 text-slate-400">
              <a 
                href="https://www.linkedin.com/in/raghavmagalur/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60 hover:text-teal-400 hover:border-teal-500/40 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://github.com/Raghavmagalur" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60 hover:text-teal-400 hover:border-teal-500/40 transition-all"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="mailto:raghavmagalur@gmail.com" 
                className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60 hover:text-teal-400 hover:border-teal-500/40 transition-all"
                aria-label="Email Raghav"
              >
                <Mail className="w-5 h-5" />
              </a>
              <span className="text-xs text-slate-500 flex items-center gap-1.5 ml-2">
                <MapPin className="w-3.5 h-3.5 text-teal-400" /> Bengaluru, India
              </span>
            </div>
          </div>

          {/* Profile Photo Display */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-blue-600 rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border-2 border-slate-700/80 bg-slate-900 shadow-2xl">
                <img 
                  src="/Profile_Photo.JPG" 
                  alt="Raghav Magalur Profile Photo"
                  className="w-full h-full object-cover object-top filter contrast-[1.03] transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT ME SECTION */}
        <section id="about" className="space-y-8 scroll-mt-20">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xl">01.</span> About Me
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 space-y-4 text-slate-300 leading-relaxed">
              <p className="text-base sm:text-lg text-white font-medium">
                I am a goal-oriented, responsible, and determined engineer with an entrepreneurial mindset. 
                I bridge the gap between business processes and technical automated solutions.
              </p>
              <p className="text-sm sm:text-base text-slate-400">
                Over the past 8+ years across Amazon, Swiggy, and Omnicom Global Solutions, I've transformed raw data into strategic insights, built instant/scheduled workflows using Microsoft Power Platform (Power Apps, Power Automate), created AI agents in Copilot Studio, and conducted in-depth website and risk audits.
              </p>
              
              {/* Highlight Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                  <span className="block text-2xl sm:text-3xl font-extrabold text-teal-400">8+</span>
                  <span className="text-xs text-slate-400">Years Experience</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                  <span className="block text-2xl sm:text-3xl font-extrabold text-teal-400">50%</span>
                  <span className="text-xs text-slate-400">Manual Hours Saved</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                  <span className="block text-2xl sm:text-3xl font-extrabold text-teal-400">18%</span>
                  <span className="text-xs text-slate-400">Sales Growth Boosted</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 space-y-4">
              <h3 className="text-lg font-semibold text-white mb-2">Core Focus Areas</h3>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 mt-0.5">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-white">Intelligent Automation &amp; AI</h4>
                    <p className="text-xs text-slate-400 mt-1">Copilot Studio AI agents, Power Platform workflows, and instant notifications.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 mt-0.5">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-white">Data Analytics &amp; Reporting</h4>
                    <p className="text-xs text-slate-400 mt-1">Real-time Power BI dashboards, SQL querying, and business intelligence models.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 mt-0.5">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-white">Operations &amp; Compliance</h4>
                    <p className="text-xs text-slate-400 mt-1">Risk identification, website audits, SOP creation, and process improvement.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="space-y-8 scroll-mt-20">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xl">02.</span> Skills &amp; Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* AI & Automation */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 hover:border-teal-500/40 transition-all">
              <div className="flex items-center gap-3 text-teal-400">
                <Bot className="w-5 h-5" />
                <h3 className="font-semibold text-white text-base">AI &amp; Automation</h3>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {['AI Agents', 'Copilot Studio', 'PowerApps', 'Power Automate', 'Workflows', 'Chatbots'].map((skill) => (
                  <span key={skill} className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-xs text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Data & Analytics */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 hover:border-teal-500/40 transition-all">
              <div className="flex items-center gap-3 text-teal-400">
                <Database className="w-5 h-5" />
                <h3 className="font-semibold text-white text-base">Data Analytics</h3>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {['SQL', 'Power BI', 'Excel', 'Power Pivot', 'VBA / Macros', 'Python', 'Google Analytics', 'ETL'].map((skill) => (
                  <span key={skill} className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-xs text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Business Operations */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 hover:border-teal-500/40 transition-all">
              <div className="flex items-center gap-3 text-teal-400">
                <Briefcase className="w-5 h-5" />
                <h3 className="font-semibold text-white text-base">Operations</h3>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {['Business Analysis', 'Process Improvement', 'Website Audit', 'SOP Creation', 'Project Management', 'Digital Marketing'].map((skill) => (
                  <span key={skill} className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-xs text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools & Languages */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 hover:border-teal-500/40 transition-all">
              <div className="flex items-center gap-3 text-teal-400">
                <Code className="w-5 h-5" />
                <h3 className="font-semibold text-white text-base">Tools &amp; Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {['Jira', 'Salesforce CRM', 'Azure Cloud', 'AWS Cloud', 'Agile Scrum', 'English', 'Hindi', 'Kannada', 'Telugu'].map((skill) => (
                  <span key={skill} className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-xs text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="space-y-8 scroll-mt-20">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xl">03.</span> Work Experience
            </h2>
          </div>

          <div className="relative border-l-2 border-slate-800 pl-6 ml-2 sm:ml-4 space-y-10">
            {/* Omnicom 1 */}
            <div className="relative group">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-teal-400 group-hover:bg-teal-400 transition-colors" />
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">Production Developer (Intelligent Automation)</h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20">
                    Mar 2024 – Present
                  </span>
                </div>
                <div className="text-sm font-medium text-teal-400">Omnicom Global Solutions • Bengaluru, India</div>
                <ul className="text-xs sm:text-sm text-slate-400 space-y-2 list-disc list-inside pt-1">
                  <li>Creating automations using Microsoft Power Platform (Power Apps and Power Automate) and building visual dashboards in Power BI.</li>
                  <li>Collaborating with cross-functional stakeholders to gather requirements, clean data, and deliver end-to-end analytics.</li>
                  <li>Built AI agents in Copilot Studio to extract required data from SharePoint lists across enterprise use cases.</li>
                </ul>
              </div>
            </div>

            {/* Omnicom 2 */}
            <div className="relative group">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-teal-400 group-hover:bg-teal-400 transition-colors" />
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">Business Operations Analyst</h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                    Jul 2022 – Mar 2024
                  </span>
                </div>
                <div className="text-sm font-medium text-teal-400">Omnicom Global Solutions • Bengaluru, India</div>
                <ul className="text-xs sm:text-sm text-slate-400 space-y-2 list-disc list-inside pt-1">
                  <li>Managed end-to-end digital marketing campaign planning across offline and online channels.</li>
                  <li>Performed predictive and descriptive analysis on KPIs using Agile methodology to improve marketing efficiency.</li>
                  <li>Worked closely with project managers and developers to refine business processes.</li>
                </ul>
              </div>
            </div>

            {/* Amazon 1 */}
            <div className="relative group">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-teal-400 group-hover:bg-teal-400 transition-colors" />
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">Senior Operations Analyst</h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                    Oct 2019 – Jul 2022
                  </span>
                </div>
                <div className="text-sm font-medium text-teal-400">Amazon • Bengaluru, India</div>
                <ul className="text-xs sm:text-sm text-slate-400 space-y-2 list-disc list-inside pt-1">
                  <li>Identified business risks for Amazon operations across US, Canada, Australia, and UAE marketplaces.</li>
                  <li><strong>Boosted sales by 18%</strong> through in-depth competitor website analysis and pricing trend monitoring.</li>
                  <li>Wrote SQL queries for data classification and developed SOPs for internal regulatory updates.</li>
                </ul>
              </div>
            </div>

            {/* Swiggy */}
            <div className="relative group">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-teal-400 group-hover:bg-teal-400 transition-colors" />
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">Operations Executive</h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                    Nov 2018 – Oct 2019
                  </span>
                </div>
                <div className="text-sm font-medium text-teal-400">Swiggy • Bengaluru, India</div>
                <ul className="text-xs sm:text-sm text-slate-400 space-y-2 list-disc list-inside pt-1">
                  <li>Revamped reporting processes using VBA macros and visualization tools, <strong>cutting manual hours by 50%</strong>.</li>
                  <li>Managed Swiggy Instamart stores and helped launch Swiggy Dash by performing store image, quality, and price audits.</li>
                  <li>Trained new joiners in data ingestion, taxonomy, and image tagging teams.</li>
                </ul>
              </div>
            </div>

            {/* Amazon 2 */}
            <div className="relative group">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-teal-400 group-hover:bg-teal-400 transition-colors" />
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">Process Associate</h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                    Aug 2017 – Nov 2018
                  </span>
                </div>
                <div className="text-sm font-medium text-teal-400">Amazon • Bengaluru, India</div>
                <ul className="text-xs sm:text-sm text-slate-400 space-y-2 list-disc list-inside pt-1">
                  <li>Audited and maintained quality metrics for assigned pricing and operations tasks.</li>
                  <li>Collected competitor marketing data to inform strategic sales initiatives across Dubai, Australia, and Singapore.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS SECTION */}
        <section id="projects" className="space-y-8 scroll-mt-20">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xl">04.</span> Featured Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project 1 */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 hover:border-teal-500/40 transition-all flex flex-col justify-between">
              <div className="space-y-3">
                <div className="p-3 w-fit rounded-xl bg-teal-500/10 text-teal-400">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Pipeline Dashboard</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Developed a Power BI dashboard that assists executive leadership in decision-making by recommending high-impact projects through data-driven insights and capacity analysis.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-xs text-teal-300">Power BI</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-xs text-slate-300">Data Analytics</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-xs text-slate-300">Process Optimization</span>
              </div>
            </div>

            {/* Project 2 */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 hover:border-teal-500/40 transition-all flex flex-col justify-between">
              <div className="space-y-3">
                <div className="p-3 w-fit rounded-xl bg-teal-500/10 text-teal-400">
                  <Code className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">QueryX</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  An automated database query generation tool designed for data mining and web product scraping, significantly boosting team productivity and operational output.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-xs text-teal-300">SQL</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-xs text-slate-300">Web Scraping</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-xs text-slate-300">Automation</span>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS & AWARDS */}
        <section id="certifications" className="space-y-8 scroll-mt-20">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xl">05.</span> Certifications &amp; Awards
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Certifications List */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-teal-400" />
                <span>Professional Credentials</span>
              </h3>

              <div className="space-y-2.5">
                {[
                  { name: 'Microsoft Certified: Power Platform Fundamentals', tag: 'PL-900' },
                  { name: 'Microsoft Certified: Azure Fundamentals', tag: 'AZ-900' },
                  { name: 'Agile Scrum Certification', tag: 'Scrum' },
                  { name: 'PowerBI for Business Intelligence', tag: 'PowerBI' },
                  { name: 'SQL for Data Analytics & Business Intelligence', tag: 'SQL' },
                  { name: 'Advanced Google Analytics', tag: 'Analytics' },
                  { name: 'Generative AI Fundamentals', tag: 'GenAI' },
                ].map((cert) => (
                  <div key={cert.name} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-slate-200">{cert.name}</span>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 border border-teal-500/20">
                      {cert.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards List */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-teal-400" />
                <span>Honors &amp; Awards</span>
              </h3>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Award className="w-4 h-4 text-teal-400" /> OG-Star
                    </h4>
                    <span className="text-xs text-slate-400">2024</span>
                  </div>
                  <p className="text-xs text-teal-400 font-medium">Omnicom Global Solutions</p>
                  <p className="text-xs text-slate-400">Awarded in Q2 2024 for setting performance benchmarks and team efficiency.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Award className="w-4 h-4 text-teal-400" /> Ace of Spades
                    </h4>
                    <span className="text-xs text-slate-400">2021</span>
                  </div>
                  <p className="text-xs text-teal-400 font-medium">Amazon</p>
                  <p className="text-xs text-slate-400">Received in both Q3 &amp; Q4 2021 for team governance &amp; high performance.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Award className="w-4 h-4 text-teal-400" /> Process Expert
                    </h4>
                    <span className="text-xs text-slate-400">2019</span>
                  </div>
                  <p className="text-xs text-teal-400 font-medium">Swiggy</p>
                  <p className="text-xs text-slate-400">Awarded for process improvement &amp; top score in knowledge quiz.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Award className="w-4 h-4 text-teal-400" /> Performer of the Month
                    </h4>
                    <span className="text-xs text-slate-400">2018</span>
                  </div>
                  <p className="text-xs text-teal-400 font-medium">Amazon</p>
                  <p className="text-xs text-slate-400">Exceeded monthly targets with 100% quality audit scores.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="space-y-8 scroll-mt-20 pt-6">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Get In Touch</h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
              I am open to discuss business development, intelligent automation, and analytics leadership roles.
            </p>

            <div className="flex flex-wrap justify-center gap-6 pt-2">
              <a 
                href="mailto:raghavmagalur@gmail.com" 
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>raghavmagalur@gmail.com</span>
              </a>

              <a 
                href="https://www.linkedin.com/in/raghavmagalur/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-all"
              >
                <Linkedin className="w-4 h-4 text-teal-400" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <p>&copy; 2026 Raghav Magalur. Built with Next.js &amp; Tailwind CSS.</p>
      </footer>

      {/* COVER LETTER MODAL */}
      {isCoverLetterOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
              <h3 className="font-bold text-white text-lg flex items-center gap-2">
                <FileText className="w-5 h-5 text-teal-400" /> Cover Letter
              </h3>
              <button 
                onClick={() => setIsCoverLetterOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <div className="text-slate-400 space-y-0.5 border-b border-slate-800 pb-3">
                <p className="font-bold text-white text-base">Raghavendra Maagalur</p>
                <p>Business Operations &amp; Engineering Analyst • Bangalore, India</p>
                <p>raghavmagalur@gmail.com • +91 6360069644</p>
              </div>

              <p className="font-semibold text-white">Dear Hiring Manager,</p>

              <p>
                With over 8 years of hands-on experience in business analysis, SQL querying, team management and building automated dashboards at Omnicom and Amazon, I am excited to apply for this role. My proven ability to conduct root cause analysis, prioritize issues using data insights and deliver scalable technical solutions directly aligns with owning end-to-end discrepancy resolution in a fast-paced environment.
              </p>

              <h4 className="font-bold text-white pt-2 text-sm text-teal-400">Technical Expertise, Stakeholder Management &amp; Root Cause Analysis:</h4>
              <p>
                At Omnicom (2022–Present), I developed Power BI dashboards for real-time data monitoring and automated workflows using Power Automate, streamlining operations and enhancing decision-making for cross-functional stakeholders. Skills I honed by creating AI agents in Copilot Studio to extract SharePoint data across enterprise use cases. Previously at Amazon (2019–2022), I proactively identified business risks across US, Canada, Australia, and UAE operations through SQL-driven analysis and data warehousing, creating SOPs and presenting them to stakeholders.
              </p>

              <h4 className="font-bold text-white pt-2 text-sm text-teal-400">Scalable Solutions, Operational Efficiency &amp; Process Improvements:</h4>
              <p>
                Collaborating with product, engineering and operations teams to gather requirements and present actionable insights that secure leadership buy-in. For instance, my competitive analysis at Amazon boosted sales by 18% via trend monitoring and pricing optimization, while at Swiggy (2018–2019), I revamped reporting processes with visualization tools, cutting manual hours by 50% and transforming raw data into predictive models.
              </p>

              <p>
                Thank you for considering my application. My proven track record of translating data insights into operational improvements, combined with strong organizational and stakeholder management skills, positions me to effectively lead operations initiatives and project management in your team.
              </p>

              <p className="pt-2 text-slate-400">
                Sincerely,<br />
                <strong className="text-white">Raghavendra Maagalur</strong>
              </p>
            </div>

            <div className="p-4 border-t border-slate-800 bg-slate-950/50 flex justify-end">
              <a 
                href="./_RM_CoverLetter.pdf" 
                download 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

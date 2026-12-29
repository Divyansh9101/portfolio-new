import React, { useEffect, useRef } from 'react';
import DigitalPass from './components/DigitalPass';
import { motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Instagram,
  Twitter,
  Mail,
  ExternalLink,
  Shield,
  Code,
  MapPin,
  Cpu,
  Globe,
  FileText
} from 'lucide-react';
import gsap from 'gsap';

const App = () => {
  const containerRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.glass', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
        delay: 0.3
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#030307] text-gray-200 p-4 md:p-8 lg:p-10 font-sans selection:bg-accent-blue/30 overflow-x-hidden relative">

      {/* Dynamic Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-accent-blue/5 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[700px] h-[700px] bg-accent-magenta/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-[380px,1fr,420px] gap-8 h-full relative z-10">

        {/* LEFT PANEL: Identity & Skillset */}
        <section className="flex flex-col gap-6">
          {/* Identity Card */}
          <div className="glass p-8 rounded-[32px] border border-white/10 glow-blue">
            <span className="inline-block px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-[10px] tracking-[0.25em] uppercase font-bold mb-6">
              Security Protocol Enabled
            </span>
            <h1 className="text-5xl font-heading font-bold mb-4 leading-[1.1] tracking-tight">
              Hello! <br/>I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-cyan">Divyansh</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              BCA Cybersecurity student architecting secure digital experiences through defensive programming and intuitive UI design.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://github.com/Divyansh9101"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-accent-blue text-white py-4 rounded-2xl font-bold overflow-hidden transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-accent-blue/20 text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                Contact Me
              </a>
              <a
                href="/portfolio/Divyansh_Srivastava_CV.docx"
                download="Divyansh_Srivastava_CV.docx"
                className="border border-white/10 py-4 rounded-2xl font-bold hover:bg-white/5 transition-all text-gray-300 text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText size={18} />
                Download CV
              </a>
            </div>
          </div>

          {/* Skill Matrix */}
          <div className="glass p-8 rounded-[32px] border border-white/10">
            <h3 className="text-sm uppercase tracking-widest text-accent-cyan font-bold mb-6 flex items-center gap-2">
              <Cpu size={16} /> Skill Matrix
            </h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'Three.js', 'Cyber Security', 'Network Protocol', 'Node.js', 'UI/UX', 'Penetration Testing'].map((skill) => (
                <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-medium hover:border-accent-blue/50 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Location Badge */}
          <div className="glass px-8 py-5 rounded-[24px] border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent-cyan/10 flex items-center justify-center text-accent-cyan">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-tighter">Location</p>
                <p className="text-sm font-bold">New Delhi, India</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold text-green-500 uppercase">Available</span>
            </div>
          </div>
        </section>

        {/* CENTER PANEL: Interactive Core */}
        <main className="flex flex-col items-center justify-center relative min-h-[600px] lg:min-h-0">
          <div className="w-full h-full relative flex items-center justify-center">
            <div className="absolute w-[500px] h-[500px] border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute w-[600px] h-[600px] border border-accent-blue/10 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
            <DigitalPass />
          </div>
        </main>

        {/* RIGHT PANEL: Social Command & Intelligence */}
        <aside className="flex flex-col gap-6">
          {/* Social Hex Command */}
          <div className="glass p-8 rounded-[32px] border border-white/10">
            <h3 className="text-sm uppercase tracking-widest text-accent-magenta font-bold mb-6 flex items-center gap-2">
              <Globe size={16} /> External Links
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { Icon: Github, color: 'hover:text-[#2ea44f]', label: 'GitHub', href: 'https://github.com/Divyansh9101' },
                { Icon: Linkedin, color: 'hover:text-[#0077b5]', label: 'LinkedIn', href: 'https://www.linkedin.com/in/divyansh-srivastava-903019298/' },
                { Icon: Instagram, color: 'hover:text-[#e4405f]', label: 'Instagram', href: 'https://www.instagram.com/sri.divynxh/' },
                { Icon: Twitter, color: 'hover:text-[#1da1f2]', label: 'X', href: 'https://github.com/Divyansh9101' },
                { Icon: Mail, color: 'hover:text-[#ea4335]', label: 'GitHub', href: 'https://github.com/Divyansh9101' }
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block cursor-pointer"
                >
                  <div className="hex-clip bg-[#0a0a14] aspect-square w-full flex items-center justify-center transition-all duration-300 border border-white/5 group-hover:border-accent-blue group-hover:bg-accent-blue/15">
                    <item.Icon className={`w-6 h-6 text-gray-400 group-hover:scale-110 transition-all ${item.color}`} />
                  </div>
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[8px] font-bold opacity-0 group-hover:opacity-80 transition-opacity uppercase tracking-tighter text-cyan-300">
                    {item.label}
                  </span>
                </a>
              ))}
              <div className="hex-clip bg-white/5 aspect-square w-full flex items-center justify-center opacity-30">
                <div className="w-1 h-1 bg-white rounded-full mx-0.5" /><div className="w-1 h-1 bg-white rounded-full mx-0.5" /><div className="w-1 h-1 bg-white rounded-full mx-0.5" />
              </div>
            </div>
          </div>

          {/* Project Intelligence */}
          <div className="glass p-8 rounded-[32px] border border-white/10 flex-grow">
            <h3 className="text-sm uppercase tracking-widest text-accent-purple font-bold mb-6 flex items-center gap-2">
              <Shield size={16} /> Project Intelligence
            </h3>
            <div className="flex flex-col gap-4">
              {[
                {
                  name: 'CyberNex',
                  type: 'Security Suite',
                  desc: 'Defensive architecture for endpoint protection.',
                  color: 'from-blue-500/20 to-cyan-500/20',
                  href: 'https://github.com/Divyansh9101'
                },
                {
                  name: 'Nexora 3.0',
                  type: 'E-Commerce Engine',
                  desc: 'High-performance storefront with real-time inventory.',
                  color: 'from-purple-500/20 to-magenta-500/20',
                  href: 'https://divyansh9101.github.io/Nexora-3.0/'
                }
              ].map((proj, i) => (
                <a
                  key={i}
                  href={proj.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-5 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-white/20 transition-all cursor-pointer block"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${proj.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl`} />
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-heading font-bold text-lg group-hover:text-accent-cyan transition-colors">{proj.name}</h4>
                      <ExternalLink size={14} className="text-gray-500 group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-[10px] text-accent-cyan font-bold uppercase tracking-widest mb-2">{proj.type}</p>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {proj.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </aside>

      </div>

      {/* Footer Branding */}
      <footer className="mt-12 text-center text-[10px] font-bold text-gray-600 uppercase tracking-[0.5em] relative z-10 pb-8">
        &copy; 2026 Divyansh Srivastava &bull; All Rights Reserved &bull; Protocol V3.0
      </footer>
    </div>
  );
};

export default App;

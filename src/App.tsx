import { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  Instagram,
  ChevronDown,
  Menu,
  X,
  Award,
  BarChart2,
  Globe,
  Palette,
  Code2,
  TrendingUp,
  Send,
  ExternalLink,
  Star,
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Skills', href: '#skills' },
  { label: 'Languages', href: '#languages' },
  { label: 'Contact', href: '#contact' },
];

const CERTIFICATES = [
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    issuer: 'Google / Coursera',
    desc: 'SEO, SEM, social media strategy, content marketing, and analytics.',
    gradient: 'from-cyan-400 to-blue-500',
    bg: 'from-cyan-50 to-blue-50',
  },
  {
    icon: Palette,
    title: 'Graphics Design',
    issuer: 'Adobe / Canva',
    desc: 'Visual communication, brand identity, layout, and design principles.',
    gradient: 'from-rose-400 to-orange-400',
    bg: 'from-rose-50 to-orange-50',
  },
  {
    icon: Code2,
    title: 'Web Development',
    issuer: 'freeCodeCamp',
    desc: 'HTML, CSS, JavaScript fundamentals and modern web frameworks.',
    gradient: 'from-teal-400 to-emerald-500',
    bg: 'from-teal-50 to-emerald-50',
  },
  {
    icon: BarChart2,
    title: 'Business Analytics',
    issuer: 'IBM / Coursera',
    desc: 'Data-driven decision making, Excel, dashboards, and reporting.',
    gradient: 'from-amber-400 to-yellow-500',
    bg: 'from-amber-50 to-yellow-50',
  },
];

const SKILLS = [
  { label: 'Digital Marketing', pct: 88, gradient: 'from-cyan-400 to-blue-500' },
  { label: 'Graphic Design', pct: 80, gradient: 'from-rose-400 to-orange-400' },
  { label: 'Web Development', pct: 72, gradient: 'from-teal-400 to-emerald-500' },
  { label: 'Business Analytics', pct: 85, gradient: 'from-amber-400 to-yellow-500' },
  { label: 'Marketing Strategy', pct: 90, gradient: 'from-sky-400 to-cyan-500' },
  { label: 'Brand Management', pct: 78, gradient: 'from-pink-400 to-rose-400' },
];

const LANGUAGES = [
  { name: 'English', level: 'Professional', stars: 5, gradient: 'from-sky-400 to-blue-500', flag: '🇬🇧' },
  { name: 'Kannada', level: 'Native', stars: 5, gradient: 'from-amber-400 to-orange-500', flag: '🇮🇳' },
  { name: 'Hindi', level: 'Fluent', stars: 4, gradient: 'from-emerald-400 to-teal-500', flag: '🇮🇳' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">

      {/* NAV */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold bg-gradient-to-r from-sky-500 to-teal-400 bg-clip-text text-transparent tracking-tight">
            Tafseera
          </span>

          <nav className="hidden md:flex gap-7">
            {NAV_LINKS.map(({ label, href }) => (
              <button
                key={label}
                onClick={() => scrollTo(href)}
                className={`text-sm font-medium transition-colors hover:text-sky-500 ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <button
            className={`md:hidden transition-colors ${scrolled ? 'text-gray-700' : 'text-white'}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            {NAV_LINKS.map(({ label, href }) => (
              <button
                key={label}
                onClick={() => scrollTo(href)}
                className="block w-full text-left px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-sky-500 transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-600 via-teal-500 to-emerald-400" />
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <div className="mx-auto mb-6 w-28 h-28 rounded-full bg-white/20 backdrop-blur border-4 border-white/40 flex items-center justify-center text-5xl font-bold text-white shadow-xl">
            T
          </div>
          <p className="text-white/80 text-sm font-medium tracking-widest uppercase mb-3">
            Welcome to my portfolio
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-4 tracking-tight">
            Tafseera
          </h1>
          <div className="inline-block bg-white/20 backdrop-blur rounded-full px-5 py-1.5 text-white/90 text-sm font-medium mb-6">
            BBA Graduate&nbsp;&nbsp;|&nbsp;&nbsp;Business, Marketing &amp; Technology Enthusiast
          </div>
          <p className="text-white/85 text-lg leading-relaxed max-w-xl mx-auto mb-10">
            Passionate about blending business strategy with digital innovation. I bring
            analytical thinking and creative execution to every challenge.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollTo('#contact')}
              className="px-8 py-3.5 rounded-full bg-white text-sky-600 font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 text-sm"
            >
              Contact Me
            </button>
            <button
              onClick={() => scrollTo('#about')}
              className="px-8 py-3.5 rounded-full border-2 border-white/60 text-white font-semibold hover:bg-white/10 transition-all duration-200 text-sm"
            >
              Learn More
            </button>
          </div>
          <button
            onClick={() => scrollTo('#about')}
            className="mt-14 mx-auto flex flex-col items-center text-white/60 hover:text-white/90 transition-colors"
          >
            <span className="text-xs tracking-widest uppercase mb-1">Scroll</span>
            <ChevronDown size={18} className="animate-bounce" />
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>About Me</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 leading-tight">
            Driven by Business,<br />Inspired by Technology
          </h2>

          <div className="mt-14 grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-sky-100 to-teal-100 p-8 shadow-lg">
                <img
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Professional workspace"
                  className="rounded-xl w-full h-72 object-cover shadow"
                />
                <div className="mt-6 flex gap-3 flex-wrap">
                  {['BBA Graduate', 'Marketing', 'Technology', 'Strategy'].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white text-sky-600 text-xs font-semibold shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br from-teal-400 to-sky-500 opacity-20 blur-xl" />
            </div>

            <div>
              <p className="text-gray-600 text-lg leading-relaxed mb-5">
                I am a <span className="font-semibold text-gray-800">Bachelor of Business Administration (BBA) graduate</span> with
                a strong foundation in marketing, business strategy, and digital tools.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5">
                My academic journey has equipped me with both theoretical knowledge and practical
                skills in areas such as market research, consumer behavior, brand management, and
                data-driven decision-making.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                I am passionate about combining business knowledge with digital and technology
                skills to create impactful, modern solutions — thriving at the intersection
                of creativity and strategy.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Degree', value: 'BBA' },
                  { label: 'Focus', value: 'Marketing & Tech' },
                  { label: 'Experience', value: 'Digital Tools' },
                  { label: 'Goal', value: 'Digital Careers' },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{label}</p>
                    <p className="font-semibold text-gray-800">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section id="certificates" className="py-24 bg-gradient-to-br from-gray-50 to-sky-50/40">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Credentials</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900">
            Certificates &amp; Courses
          </h2>
          <p className="text-gray-500 text-center max-w-xl mx-auto mt-3 mb-14">
            Continuously expanding expertise through industry-recognised certifications.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATES.map(({ icon: Icon, title, issuer, desc, gradient, bg }) => (
              <div
                key={title}
                className={`group rounded-2xl bg-gradient-to-br ${bg} border border-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-5 shadow-md`}>
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{title}</h3>
                <p className="text-xs text-gray-400 mb-3 flex items-center gap-1">
                  <Award size={11} />
                  {issuer}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                <div className={`mt-5 h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${gradient} transition-all duration-500 rounded`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Expertise</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900">
            Skills &amp; Proficiency
          </h2>
          <p className="text-gray-500 text-center max-w-xl mx-auto mt-3 mb-14">
            A versatile skill-set spanning business, design, and digital technologies.
          </p>

          <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {SKILLS.map(({ label, pct, gradient }) => (
              <div key={label}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-700 text-sm">{label}</span>
                  <span className="text-xs font-semibold text-gray-500">{pct}%</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap gap-3 justify-center max-w-2xl mx-auto">
            {[
              'Microsoft Office', 'Google Analytics', 'Canva', 'Adobe Suite',
              'Social Media Marketing', 'SEO / SEM', 'Content Creation', 'Market Research',
              'CRM Tools', 'Data Visualization',
            ].map((badge) => (
              <span
                key={badge}
                className="px-4 py-1.5 rounded-full bg-gradient-to-r from-sky-50 to-teal-50 border border-sky-100 text-sky-700 text-xs font-medium shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section id="languages" className="py-24 bg-gradient-to-br from-teal-50/60 to-sky-50/40">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Communication</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900">
            Languages Known
          </h2>
          <p className="text-gray-500 text-center max-w-xl mx-auto mt-3 mb-14">
            Multilingual communication skills for a global professional environment.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {LANGUAGES.map(({ name, level, stars, gradient, flag }) => (
              <div
                key={name}
                className="group relative rounded-2xl bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center border border-gray-100 overflow-hidden"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${gradient}`} />
                <div className="text-4xl mb-4">{flag}</div>
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br ${gradient} text-white font-bold text-xl mb-4 shadow-md mx-auto`}>
                  <Globe size={22} />
                </div>
                <h3 className="font-bold text-gray-800 text-lg mb-1">{name}</h3>
                <p className="text-sm text-gray-400 mb-3">{level}</p>
                <div className="flex justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < stars ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Get In Touch</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900">
            Let's Connect
          </h2>
          <p className="text-gray-500 text-center max-w-xl mx-auto mt-3 mb-14">
            Open to opportunities, collaborations, or just a friendly conversation.
          </p>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="space-y-6">
              <h3 className="font-bold text-gray-800 text-xl mb-6">Contact Details</h3>

              {[
                {
                  icon: Mail,
                  label: 'Email',
                  value: 'tafseera@email.com',
                  href: 'mailto:tafseera@email.com',
                  gradient: 'from-sky-400 to-blue-500',
                },
                {
                  icon: Phone,
                  label: 'Phone',
                  value: '+91 98765 43210',
                  href: 'tel:+919876543210',
                  gradient: 'from-teal-400 to-emerald-500',
                },
              ].map(({ icon: Icon, label, value, href, gradient }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-gradient-to-r hover:from-sky-50 hover:to-teal-50 hover:border-sky-100 transition-all duration-200 group"
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center shadow-sm flex-shrink-0`}>
                    <Icon size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">{label}</p>
                    <p className="font-medium text-gray-800 group-hover:text-sky-600 transition-colors">{value}</p>
                  </div>
                  <ExternalLink size={14} className="text-gray-300 group-hover:text-sky-400 ml-auto transition-colors" />
                </a>
              ))}

              <div>
                <p className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-widest">Follow Me</p>
                <div className="flex gap-3">
                  {[
                    { icon: Linkedin, label: 'LinkedIn', href: '#', gradient: 'from-sky-500 to-blue-600' },
                    { icon: Instagram, label: 'Instagram', href: '#', gradient: 'from-rose-400 to-orange-400' },
                    { icon: Mail, label: 'Email', href: 'mailto:tafseera@email.com', gradient: 'from-teal-400 to-sky-500' },
                  ].map(({ icon: Icon, label, href, gradient }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200`}
                    >
                      <Icon size={17} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <h3 className="font-bold text-gray-800 text-xl mb-6">Send a Message</h3>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Smith"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100 transition-all resize-none"
                />
              </div>
              {submitted ? (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium px-4 py-3 text-center">
                  Message sent! I'll get back to you soon.
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-teal-400 text-white font-semibold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Send size={15} />
                  Send Message
                </button>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-sky-600 to-teal-500 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-white font-bold text-lg tracking-tight">Tafseera</span>
          <p className="text-white/70 text-sm">
            &copy; {new Date().getFullYear()} Tafseera. All rights reserved.
          </p>
          <div className="flex gap-4">
            {NAV_LINKS.slice(0, 4).map(({ label, href }) => (
              <button
                key={label}
                onClick={() => scrollTo(href)}
                className="text-white/70 hover:text-white text-xs transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-center mb-3">
      <span className="text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-sky-500 to-teal-400 bg-clip-text text-transparent">
        {children}
      </span>
    </div>
  );
}

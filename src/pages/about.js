// src/pages/index.js
import Link from "next/link";
import { useEffect, useState } from "react";

// ── Data ────────────────────────────────────────────────────────────────────

const STATS = [
  { value: "28+", label: "Years of Excellence" },
  { value: "1,400+", label: "Students Enrolled" },
  { value: "98%", label: "Board Pass Rate" },
  { value: "120+", label: "Qualified Faculty" },
];

const PROGRAMS = [
  {
    icon: "🌱",
    grade: "Pre-Primary",
    range: "Nursery – KG",
    desc: "Play-based learning that sparks curiosity, creativity, and foundational skills in a nurturing environment.",
  },
  {
    icon: "📖",
    grade: "Primary",
    range: "Classes I – V",
    desc: "Strong academic foundation built on conceptual thinking, language skills, and moral education.",
  },
  {
    icon: "🔬",
    grade: "Middle School",
    range: "Classes VI – VIII",
    desc: "Exploratory curriculum with science labs, coding, sports, and leadership activities.",
  },
  {
    icon: "🎓",
    grade: "Secondary",
    range: "Classes IX – X",
    desc: "CBSE board preparation with expert faculty, regular assessments, and personalised mentoring.",
  },
  {
    icon: "🏆",
    grade: "Senior Secondary",
    range: "Classes XI – XII",
    desc: "Science, Commerce & Arts streams with career counselling and competitive exam coaching.",
  },
];

const FACILITIES = [
  { icon: "🧪", title: "Smart Science Labs", desc: "State-of-the-art Physics, Chemistry & Biology labs with hands-on experiments." },
  { icon: "💻", title: "Digital Classrooms", desc: "Interactive smart boards and 1:1 device access across all classes." },
  { icon: "📚", title: "Library & Reading Hub", desc: "Over 15,000 books, digital resources, and a dedicated silent study zone." },
  { icon: "⚽", title: "Sports Complex", desc: "Football ground, basketball courts, indoor badminton & a 200m athletics track." },
  { icon: "🎨", title: "Arts & Culture Centre", desc: "Music, dance, drama, and fine arts studios for holistic development." },
  { icon: "🍱", title: "Hygienic Cafeteria", desc: "Nutritionist-approved vegetarian meals prepared fresh every day." },
];

const TESTIMONIALS = [
  {
    name: "Priya Suresh",
    role: "Parent – Class VIII",
    quote:
      "Ananta Veda gave my daughter not just education, but confidence and character. The teachers genuinely care about every child.",
  },
  {
    name: "Karthik Rajan",
    role: "Alumni – Batch 2019",
    quote:
      "The values I learned here shaped who I am today. I got into IIT Madras and I owe a huge part of it to my teachers at Ananta Veda.",
  },
  {
    name: "Meena & Arvind Pillai",
    role: "Parents – Class XI",
    quote:
      "Both our children study here. The balance of academics, sports, and tradition is exactly what we wanted for them.",
  },
];

const HIGHLIGHTS = [
  "CBSE Affiliated (School No. 1930XXX)",
  "Ranked #1 in Coimbatore District — 2024",
  "ISO 9001:2015 Certified Institution",
  "100% Scholarship for Meritorious Students",
];

// ── Component ────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const fadeIn = (delay = 0) =>
    `transition-all duration-700 ${delay ? `delay-[${delay}ms]` : ""} ${
      loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
    }`;

  return (
    <main className="bg-white text-gray-900 font-sans">

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden bg-[#120832]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/school-banner.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#120832]/85 via-[#120832]/60 to-[#120832]/95" />
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-300 to-yellow-500" />

        {/* Eyebrow */}
        <div className={`relative z-10 ${fadeIn(0)}`}>
          <span className="inline-block text-yellow-400 tracking-[0.2em] text-xs uppercase font-semibold mb-5 border border-yellow-500/40 px-5 py-1.5 rounded-full">
            ज्ञानं परमं बलम् · Knowledge is Supreme Strength
          </span>
        </div>

        {/* Heading */}
        <div className={`relative z-10 max-w-4xl px-6 ${fadeIn(150)}`}>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight mb-2">
            Ananta Veda
          </h1>
          <p className="text-2xl md:text-3xl font-light text-yellow-300 tracking-[0.3em] uppercase mb-6">
            School
          </p>
          <div className="w-16 h-px bg-yellow-400/60 mx-auto mb-7" />
          <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Nurturing young minds with modern education rooted in timeless Indian values —
            where every child is seen, heard, and helped to flourish.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/admissions"
              className="group inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-8 py-3.5 font-bold rounded-lg hover:bg-yellow-300 transition-all duration-200 shadow-lg shadow-yellow-500/20 text-sm md:text-base"
            >
              Apply for 2026–27
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-8 py-3.5 font-medium rounded-lg hover:bg-white/10 transition-all duration-200 text-sm md:text-base"
            >
              Explore the School
            </Link>
          </div>
        </div>

        {/* Stats bar */}
        <div className={`relative z-10 mt-14 w-full max-w-3xl px-6 ${fadeIn(300)}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm">
            {STATS.map(({ value, label }) => (
              <div key={label} className="py-5 text-center">
                <p className="text-2xl md:text-3xl font-bold text-yellow-300">{value}</p>
                <p className="text-xs text-gray-400 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce opacity-40">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── HIGHLIGHTS TICKER ────────────────────────────────────────────── */}
      <div className="bg-yellow-400 py-3 overflow-hidden">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...HIGHLIGHTS, ...HIGHLIGHTS].map((h, i) => (
            <span key={i} className="text-sm font-semibold text-gray-900 flex items-center gap-3">
              <span className="text-orange-600">✦</span> {h}
            </span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-3">About Us</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5 leading-snug">
              Two Decades of Shaping <br className="hidden md:block" />
              Confident, Compassionate Leaders
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in 1997, Ananta Veda School has grown from a small neighbourhood institution
              to one of Coimbatore's most trusted CBSE schools. Our philosophy is simple — academics
              and values must go hand in hand.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Every year, our students go on to top colleges, competitive exams, and careers across
              the world — carrying with them the discipline, curiosity, and empathy they built here.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-yellow-700 border-b-2 border-yellow-400 pb-0.5 hover:text-yellow-600 transition"
            >
              Read our full story →
            </Link>
          </div>

          {/* Image placeholder / actual image */}
          <div className="relative rounded-2xl overflow-hidden bg-purple-50 aspect-[4/3]">
            <img
              src="/images/about-school.jpg"
              alt="Students at Ananta Veda School"
              className="w-full h-full object-cover"
            />
            {/* Badge */}
            <div className="absolute bottom-4 left-4 bg-white rounded-xl shadow-lg px-5 py-3">
              <p className="text-xs text-gray-500">Est.</p>
              <p className="text-2xl font-extrabold text-purple-900 leading-none">1997</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ─────────────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-3">Academics</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              Programs We Offer
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMS.map(({ icon, grade, range, desc }) => (
              <div
                key={grade}
                className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
              >
                <span className="text-3xl mb-4 block">{icon}</span>
                <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-1">{range}</p>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-800 transition-colors">
                  {grade}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}

            {/* Admission CTA card */}
            <div className="bg-[#120832] rounded-2xl p-6 flex flex-col justify-between text-white">
              <div>
                <p className="text-yellow-400 text-xs font-bold tracking-widest uppercase mb-3">Admissions Open</p>
                <h3 className="text-xl font-bold mb-2">Join Us for 2026–27</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Limited seats available. Apply early to secure your child's place.
                </p>
              </div>
              <Link
                href="/admissions"
                className="mt-6 inline-block bg-yellow-400 text-gray-900 text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-yellow-300 transition text-center"
              >
                Apply Now →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FACILITIES ───────────────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-3">Campus Life</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            World-Class Facilities
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map(({ icon, title, desc }) => (
            <div key={title} className="flex gap-4 p-5 rounded-xl border border-gray-100 hover:bg-purple-50 transition">
              <span className="text-2xl mt-0.5 shrink-0">{icon}</span>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="bg-[#120832] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest text-yellow-400 uppercase mb-3">Voices</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              What Families Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, quote }) => (
              <div key={name} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <p className="text-yellow-400 text-2xl mb-3 leading-none">"</p>
                <p className="text-gray-300 text-sm leading-relaxed mb-5">{quote}</p>
                <div className="border-t border-white/10 pt-4">
                  <p className="font-bold text-white text-sm">{name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-gradient-to-br from-yellow-400 to-orange-400 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          Give Your Child the Best Start
        </h2>
        <p className="text-gray-800 max-w-xl mx-auto mb-8 leading-relaxed">
          Admissions for 2026–27 are now open. Book a school visit or speak to our
          admissions team today — we'd love to meet your family.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/admissions"
            className="inline-block bg-gray-900 text-white px-8 py-3.5 font-bold rounded-lg hover:bg-gray-800 transition text-sm md:text-base"
          >
            Apply Online
          </Link>
          <Link
            href="/contact"
            className="inline-block border-2 border-gray-900 text-gray-900 px-8 py-3.5 font-bold rounded-lg hover:bg-gray-900/10 transition text-sm md:text-base"
          >
            Book a Campus Visit
          </Link>
        </div>
      </section>

    </main>
  );
}
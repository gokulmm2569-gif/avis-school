// src/pages/about.js
import Head from "next/head";
import Link from "next/link";

// ── Data ─────────────────────────────────────────────────────────────────────

const VISION_MISSION = [
  {
    accent: "bg-yellow-400",
    label: "Our Vision",
    heading: "Education That Shapes Character",
    body: "To nurture well-rounded individuals who excel academically, think critically, and carry the timeless values of Indian culture into every walk of life.",
  },
  {
    accent: "bg-purple-800",
    label: "Our Mission",
    heading: "Holistic Growth for Every Child",
    body: "To deliver world-class CBSE education through innovative teaching, expert faculty, and an environment where every child feels safe, seen, and inspired to become their best self.",
  },
];

const TIMELINE = [
  { year: "1997", event: "Ananta Veda School founded with 3 classrooms and 120 students in Coimbatore." },
  { year: "2003", event: "Expanded to Classes I–X. First batch of Board students achieved 100% pass rate." },
  { year: "2009", event: "New campus inaugurated — sports complex, science labs, and digital classrooms added." },
  { year: "2015", event: "Introduced Senior Secondary (XI–XII) with Science, Commerce, and Arts streams." },
  { year: "2019", event: "Awarded ISO 9001:2015 certification. Ranked #1 school in Coimbatore District." },
  { year: "2024", event: "Over 1,400 students enrolled. Alumni network of 8,000+ across India and abroad." },
];

const VALUES = [
  { icon: "🕊️", title: "Integrity", desc: "We teach students to do what is right — even when no one is watching." },
  { icon: "🌍", title: "Inclusivity", desc: "Every child, regardless of background, deserves an equal opportunity to grow." },
  { icon: "🔥", title: "Excellence", desc: "We set high standards and walk alongside every student to meet them." },
  { icon: "🤝", title: "Empathy", desc: "Kindness and compassion are as important as marks and medals." },
  { icon: "🧭", title: "Leadership", desc: "We build students who take initiative, solve problems, and serve others." },
  { icon: "📿", title: "Cultural Roots", desc: "Pride in Indian heritage, language, and tradition grounds everything we do." },
];

const LEADERSHIP = [
  {
    name: "Dr. Saraswathi Rajan",
    role: "Founder & Chairperson",
    img: "/images/team/chairperson.jpg",
    bio: "PhD in Education from Anna University. 35 years in teaching and school leadership. Founded Ananta Veda with a vision that education must build people, not just scores.",
  },
  {
    name: "Mr. Venkatesh Iyer",
    role: "Principal",
    img: "/images/team/principal.jpg",
    bio: "M.Ed, M.Phil. Former state-level curriculum advisor. Joined Ananta Veda in 2008 and has led the school to national recognition.",
  },
  {
    name: "Mrs. Lakshmi Subramaniam",
    role: "Vice Principal – Academics",
    img: "/images/team/vp-academics.jpg",
    bio: "20 years of classroom and administrative experience. Architects the curriculum, teacher training, and student assessment programmes.",
  },
];

const ACCREDITATIONS = [
  { label: "CBSE Affiliated", detail: "Affiliation No. 1930XXX" },
  { label: "ISO 9001:2015", detail: "Quality Management Certified" },
  { label: "Rank #1", detail: "Coimbatore District — 2024" },
  { label: "8,000+ Alumni", detail: "Across India & 14 countries" },
];

const CONTACT_INFO = [
  {
    icon: "📍",
    title: "Address",
    lines: ["Ananta Veda School", "Saibaba Colony, Coimbatore", "Tamil Nadu – 641 011"],
  },
  {
    icon: "📞",
    title: "Phone",
    lines: ["+91 98765 43210", "+91 0422-123 4567"],
  },
  {
    icon: "✉️",
    title: "Email",
    lines: ["admissions@anantaveda.edu.in", "info@anantaveda.edu.in"],
  },
  {
    icon: "🕘",
    title: "Office Hours",
    lines: ["Mon – Sat: 8:30 AM – 4:30 PM", "Sunday: Closed"],
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us | Ananta Veda School</title>
        <meta
          name="description"
          content="Learn about Ananta Veda School — our history, vision, values, leadership, and commitment to holistic education in Coimbatore."
        />
      </Head>

      <main className="bg-white text-gray-900 font-sans">

        {/* ── HERO ───────────────────────────────────────────────────────── */}
        <section className="relative bg-[#120832] text-white py-24 px-6 text-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: "url('/images/about-banner.jpg')" }}
          />
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-300 to-yellow-500" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-block text-yellow-400 tracking-[0.2em] text-xs uppercase font-semibold mb-5 border border-yellow-500/40 px-5 py-1.5 rounded-full">
              Since 1997 · Coimbatore
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
              Two Decades of <br className="hidden md:block" />
              <span className="text-yellow-300">Purposeful Education</span>
            </h1>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Ananta Veda School was built on a single belief — that the right education
              doesn't just open doors, it shapes the person who walks through them.
            </p>
          </div>
        </section>

        {/* ── ACCREDITATIONS BAR ─────────────────────────────────────────── */}
        <section className="bg-yellow-400 py-5 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-yellow-500/40">
            {ACCREDITATIONS.map(({ label, detail }) => (
              <div key={label} className="text-center px-4 py-1">
                <p className="font-extrabold text-gray-900 text-sm md:text-base">{label}</p>
                <p className="text-gray-700 text-xs mt-0.5">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── VISION & MISSION ───────────────────────────────────────────── */}
        <section className="py-20 px-6 max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-3">What We Stand For</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Vision & Mission</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {VISION_MISSION.map(({ accent, label, heading, body }) => (
              <div key={label} className="rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition">
                <div className={`${accent} h-1.5`} />
                <div className="p-8">
                  <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">{label}</p>
                  <h3 className="text-xl font-extrabold text-gray-900 mb-3">{heading}</h3>
                  <p className="text-gray-500 leading-relaxed text-sm">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── OUR STORY / TIMELINE ───────────────────────────────────────── */}
        <section className="bg-gray-50 py-20 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-3">Our Journey</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">How We Grew</h2>
            </div>
            <div className="relative">
              <div className="absolute left-[18px] top-2 bottom-2 w-px bg-purple-200 md:left-1/2" />
              <div className="space-y-10">
                {TIMELINE.map(({ year, event }, i) => (
                  <div
                    key={year}
                    className={`relative flex gap-6 items-start md:items-center ${
                      i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className="shrink-0 w-9 h-9 rounded-full bg-purple-900 text-white text-xs font-bold flex items-center justify-center z-10 shadow-md md:absolute md:left-1/2 md:-translate-x-1/2">
                      ✦
                    </div>
                    <div className={`bg-white border border-gray-100 rounded-xl p-5 shadow-sm md:w-[44%] ${i % 2 === 0 ? "md:mr-auto md:ml-0" : "md:ml-auto md:mr-0"}`}>
                      <p className="text-yellow-600 font-extrabold text-lg mb-1">{year}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CORE VALUES ────────────────────────────────────────────────── */}
        <section className="py-20 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-3">What We Believe</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="flex gap-4 p-6 rounded-2xl border border-gray-100 hover:bg-purple-50 hover:border-purple-100 transition group"
              >
                <span className="text-2xl shrink-0 mt-0.5">{icon}</span>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-purple-900 transition-colors">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── LEADERSHIP ─────────────────────────────────────────────────── */}
        <section className="bg-[#120832] py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-bold tracking-widest text-yellow-400 uppercase mb-3">The People Behind the School</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">Our Leadership</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {LEADERSHIP.map(({ name, role, img, bio }) => (
                <div key={name} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <div className="aspect-[4/3] bg-purple-900/40 overflow-hidden">
                    <img src={img} alt={name} className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="p-6">
                    <p className="font-bold text-white text-base mb-0.5">{name}</p>
                    <p className="text-yellow-400 text-xs font-semibold mb-3">{role}</p>
                    <p className="text-gray-400 text-xs leading-relaxed">{bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* ── FINAL CTA ──────────────────────────────────────────────────── */}
        <section className="py-20 px-6 bg-gradient-to-br from-yellow-400 to-orange-400 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Come See the School for Yourself
          </h2>
          <p className="text-gray-800 max-w-xl mx-auto mb-8 leading-relaxed">
            Words can only say so much. Book a campus tour and let our students,
            teachers, and spaces show you what Ananta Veda is really about.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-gray-900 text-white px-8 py-3.5 font-bold rounded-lg hover:bg-gray-800 transition text-sm md:text-base"
            >
              Book a Campus Visit
            </Link>
            <Link
              href="/admissions"
              className="inline-block border-2 border-gray-900 text-gray-900 px-8 py-3.5 font-bold rounded-lg hover:bg-gray-900/10 transition text-sm md:text-base"
            >
              Apply for 2026–27
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}
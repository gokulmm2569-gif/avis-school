  // src/pages/index.js
  import Link from "next/link";
  import { useEffect, useState } from "react";

  export default function HomePage() {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => setLoaded(true), 100);
      return () => clearTimeout(timer);
    }, []);

    return (
      <section className="relative min-h-[85vh] flex flex-col justify-center items-center text-center overflow-hidden bg-[#1a0a3c]">

        {/* Background Image with overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/school-banner.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0a3c]/80 via-[#1a0a3c]/60 to-[#1a0a3c]/90" />

        {/* Decorative top border accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-300 to-yellow-500" />

        {/* Sanskrit / Tagline eyebrow */}
        <div
          className={`relative z-10 transition-all duration-700 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="inline-block text-yellow-400 tracking-[0.25em] text-xs md:text-sm uppercase font-semibold mb-4 border border-yellow-500/40 px-4 py-1 rounded-full">
            ज्ञानं परमं बलम् — Knowledge is Supreme Strength
          </span>
        </div>

        {/* Main content */}
        <div
          className={`relative z-10 max-w-4xl px-6 transition-all duration-700 delay-150 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight mb-2">
            Ananta Veda
          </h1>
          <h2 className="text-2xl md:text-3xl font-light text-yellow-300 tracking-widest uppercase mb-6">
            School
          </h2>

          <div className="w-16 h-px bg-yellow-400 mx-auto mb-6 opacity-60" />

          <p className="text-base md:text-lg text-gray-300 max-w-xl mx-auto mb-10 leading-relaxed">
            Where timeless values meet modern learning — nurturing every child to
            think deeply, act wisely, and grow with purpose.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/admissions"
              className="group relative inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-8 py-3.5 font-bold rounded-lg hover:bg-yellow-300 transition-all duration-200 shadow-lg shadow-yellow-500/20 text-sm md:text-base"
            >
              <span>Apply for 2026–27</span>
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-8 py-3.5 font-medium rounded-lg hover:bg-white/10 transition-all duration-200 text-sm md:text-base"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className={`relative z-10 mt-16 w-full max-w-3xl px-6 transition-all duration-700 delay-300 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="grid grid-cols-3 divide-x divide-white/10 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm">
            {[
              { value: "25+", label: "Years of Excellence" },
              { value: "1,200+", label: "Students Enrolled" },
              { value: "98%", label: "Board Pass Rate" },
            ].map(({ value, label }) => (
              <div key={label} className="py-5 text-center">
                <p className="text-2xl md:text-3xl font-bold text-yellow-300">{value}</p>
                <p className="text-xs text-gray-400 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce opacity-50">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>
    );
  }
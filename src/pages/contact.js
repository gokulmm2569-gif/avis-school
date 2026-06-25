// src/pages/admissions.js
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";

const STEPS = [
  {
    num: "01",
    icon: "📋",
    title: "Online Enquiry & Registration",
    desc: "Fill out the admission enquiry form on our website or visit our front office. Our team will contact you within 24 hours to confirm receipt.",
    tag: "Step 1",
  },
  {
    num: "02",
    icon: "📁",
    title: "Document Submission",
    desc: "Submit the required documents either in person or via email. Our admissions coordinator will verify and acknowledge each submission.",
    tag: "Step 2",
  },
  {
    num: "03",
    icon: "🤝",
    title: "Interaction Session",
    desc: "A friendly, informal meeting with the Principal and class teacher — not a test, just a chance to understand your child's interests and learning style.",
    tag: "Step 3",
  },
  {
    num: "04",
    icon: "✅",
    title: "Admission Confirmation",
    desc: "Upon selection, you'll receive an offer letter. Pay the first-term fees to confirm your child's seat. A welcome kit will be shared on joining day.",
    tag: "Step 4",
  },
];

const DOCUMENTS = [
  { doc: "Birth Certificate", note: "Original + 1 photocopy" },
  { doc: "Aadhaar Card", note: "Child's & parent's copy" },
  { doc: "Transfer Certificate (TC)", note: "From previous school — Class I onwards" },
  { doc: "Progress Report / Marksheet", note: "Last academic year" },
  { doc: "Passport-size Photographs", note: "4 recent photos of the student" },
  { doc: "Proof of Residence", note: "Utility bill or rental agreement" },
  { doc: "Community Certificate", note: "If applicable, for fee concession" },
];

const CLASSES = [
  { grade: "Nursery – KG", age: "3 – 5 years", seats: "40 seats" },
  { grade: "Class I – V", age: "6 – 10 years", seats: "35 seats per class" },
  { grade: "Class VI – VIII", age: "11 – 13 years", seats: "40 seats per class" },
  { grade: "Class IX – X", age: "14 – 15 years", seats: "45 seats per class" },
  { grade: "Class XI – XII", age: "16 – 17 years", seats: "50 seats per stream" },
];

const FAQS = [
  {
    q: "Is there an entrance exam for admission?",
    a: "No formal entrance exam. The interaction session is a casual conversation to understand your child — not a test. Every child is welcome.",
  },
  {
    q: "What are the school fee details?",
    a: "Fee structure varies by class. Please contact our admissions office for a detailed fee breakup. We also offer merit-based scholarships and sibling discounts.",
  },
  {
    q: "Can I apply mid-year?",
    a: "Mid-year admissions are considered on a seat-availability basis. Contact us to check current availability for your child's class.",
  },
  {
    q: "Is there a school bus facility?",
    a: "Yes, we operate buses across 15+ routes in Coimbatore. Route and stop details are shared upon admission confirmation.",
  },
  {
    q: "Do you offer scholarships?",
    a: "Yes. We offer 100% scholarships for meritorious students and need-based fee waivers. Ask our admissions team for eligibility criteria.",
  },
];

export default function AdmissionsPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <Head>
        <title>Admissions 2026–27 | Ananta Veda School</title>
        <meta
          name="description"
          content="Apply for admission at Ananta Veda School, Coimbatore for 2026–27. CBSE school with holistic education from Nursery to Class XII."
        />
      </Head>

      <main className="bg-white text-gray-900 font-sans">

        {/* ── HERO ───────────────────────────────────────────────────────── */}
        <section className="relative bg-[#120832] text-white py-24 px-6 text-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: "url('/images/admissions-banner.jpg')" }}
          />
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-300 to-yellow-500" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-block text-yellow-400 tracking-[0.2em] text-xs uppercase font-semibold mb-5 border border-yellow-500/40 px-5 py-1.5 rounded-full">
              Admissions Open · 2026–27
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
              Begin Your Child&apos;s <br className="hidden md:block" />
              <span className="text-yellow-300">Journey Here</span>
            </h1>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
              Limited seats available across all classes. Apply early and give your
              child a place where they&apos;ll grow, belong, and thrive.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#apply"
                className="inline-block bg-yellow-400 text-gray-900 px-8 py-3.5 font-bold rounded-lg hover:bg-yellow-300 transition text-sm md:text-base"
              >
                Apply Now →
              </a>
              <a
                href="tel:+919876543210"
                className="inline-block border border-white/30 text-white px-8 py-3.5 font-medium rounded-lg hover:bg-white/10 transition text-sm md:text-base"
              >
                Call Admissions Desk
              </a>
            </div>
          </div>
        </section>

        {/* ── AVAILABILITY BAR ───────────────────────────────────────────── */}
        <section className="bg-yellow-400 py-4 px-6">
          <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-x-8 gap-y-1 text-center">
            <p className="text-xs font-bold text-gray-900 uppercase tracking-widest">Seats Available For:</p>
            {CLASSES.map(({ grade }) => (
              <span key={grade} className="text-xs font-semibold text-gray-800">✦ {grade}</span>
            ))}
          </div>
        </section>

        {/* ── ADMISSION STEPS ────────────────────────────────────────────── */}
        <section className="py-20 px-6 max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-3">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Admission in 4 Simple Steps</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {STEPS.map(({ num, icon, title, desc, tag }) => (
              <div
                key={num}
                className="relative rounded-2xl border border-gray-100 p-7 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group overflow-hidden"
              >
                <span className="absolute top-4 right-5 text-6xl font-extrabold text-gray-50 select-none group-hover:text-purple-50 transition">
                  {num}
                </span>
                <span className="text-3xl mb-4 block">{icon}</span>
                <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-2">{tag}</p>
                <h3 className="text-lg font-extrabold text-gray-900 mb-2 group-hover:text-purple-900 transition-colors">
                  {title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CLASS & SEAT AVAILABILITY ──────────────────────────────────── */}
        <section className="bg-gray-50 py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-3">2026–27 Intake</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Class-wise Seat Availability</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#120832] text-white text-xs uppercase tracking-widest">
                    <th className="text-left px-6 py-4 font-semibold">Class / Grade</th>
                    <th className="text-left px-6 py-4 font-semibold">Age Group</th>
                    <th className="text-left px-6 py-4 font-semibold">Seats Available</th>
                    <th className="px-6 py-4" />
                  </tr>
                </thead>
                <tbody>
                  {CLASSES.map(({ grade, age, seats }, i) => (
                    <tr
                      key={grade}
                      className={`border-t border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-purple-50 transition`}
                    >
                      <td className="px-6 py-4 font-bold text-gray-900">{grade}</td>
                      <td className="px-6 py-4 text-gray-500">{age}</td>
                      <td className="px-6 py-4 text-gray-700">{seats}</td>
                      <td className="px-6 py-4 text-right">
                        <a
                          href="#apply"
                          className="text-xs font-bold text-purple-700 hover:text-yellow-600 transition"
                        >
                          Apply →
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── DOCUMENTS REQUIRED ─────────────────────────────────────────── */}
        <section className="py-20 px-6 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-3">Before You Apply</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Documents Required</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {DOCUMENTS.map(({ doc, note }) => (
              <div
                key={doc}
                className="flex items-start gap-3 bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:border-purple-100 hover:bg-purple-50 transition"
              >
                <span className="text-green-500 font-extrabold text-base shrink-0 mt-0.5">✓</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{doc}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{note}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">
            Additional documents may be requested based on class and circumstances. Contact us for details.
          </p>
        </section>

        {/* ── APPLICATION FORM ───────────────────────────────────────────── */}
        <section id="apply" className="bg-gray-50 py-20 px-6">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-3">Apply Now</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Admission Enquiry Form</h2>
              <p className="text-gray-500 text-sm mt-3">
                Fill in the details below and our admissions team will reach out within one working day.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Parent / Guardian Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Student Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Anika Kumar"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Phone Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Applying For <span className="text-red-400">*</span>
                  </label>
                  <select className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition bg-white">
                    <option value="">Select Class</option>
                    {CLASSES.map(({ grade }) => (
                      <option key={grade}>{grade}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Student Date of Birth <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="date"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                  Previous School (if any)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Sri Vidya Mandir, Coimbatore"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                  Additional Message
                </label>
                <textarea
                  rows={3}
                  placeholder="Any questions or specific requirements..."
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition resize-none"
                />
              </div>
              <button
                type="button"
                className="w-full bg-[#120832] text-white font-bold py-3.5 rounded-lg hover:bg-purple-900 active:scale-[0.98] transition-all duration-150 text-sm tracking-wide"
              >
                Submit Enquiry →
              </button>
              <p className="text-xs text-gray-400 text-center">
                Prefer to call? Reach us at{" "}
                <a href="tel:+919876543210" className="text-yellow-600 font-semibold hover:underline">
                  +91 98765 43210
                </a>{" "}
                · Mon–Sat 8:30 AM – 4:30 PM
              </p>
            </div>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────────────────────── */}
        <section className="py-20 px-6 max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase mb-3">Common Questions</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Frequently Asked</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map(({ q, a }, i) => (
              <div key={i} className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center px-6 py-4 text-left hover:bg-gray-50 transition"
                >
                  <span className="font-semibold text-gray-900 text-sm pr-4">{q}</span>
                  <span className={`text-purple-700 font-bold text-lg shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 pt-1 text-sm text-gray-500 leading-relaxed border-t border-gray-50">
                    {a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── FINAL CTA ──────────────────────────────────────────────────── */}
        <section className="py-20 px-6 bg-gradient-to-br from-yellow-400 to-orange-400 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Don&apos;t Miss the 2026–27 Intake
          </h2>
          <p className="text-gray-800 max-w-xl mx-auto mb-8 leading-relaxed">
            Seats fill up fast. Submit your enquiry today and our team will guide you
            through every step of the process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#apply"
              className="inline-block bg-gray-900 text-white px-8 py-3.5 font-bold rounded-lg hover:bg-gray-800 transition text-sm md:text-base"
            >
              Apply Online
            </a>
            <Link
              href="/about"
              className="inline-block border-2 border-gray-900 text-gray-900 px-8 py-3.5 font-bold rounded-lg hover:bg-gray-900/10 transition text-sm md:text-base"
            >
              Learn About the School
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}
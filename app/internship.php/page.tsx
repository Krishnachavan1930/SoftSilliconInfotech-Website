"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  ShieldCheck,
  Cpu,
} from "lucide-react";

export default function InternshipPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* =====================================================
          INTERNSHIP OPPORTUNITIES SECTION
      ===================================================== */}
      <section className="w-full bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">

            {/* =================================================
                LEFT SIDE
            ================================================= */}
            <div>

              {/* Small Heading */}
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.15em] text-blue-600">
                Career Boost
              </p>

              {/* Main Heading */}
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
                Internship Opportunities
              </h1>

              {/* Description */}
              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-500">
                Kickstart your professional journey with hands-on practice,
                live industrial assignments, and close support from our expert
                developers. Expand your capabilities in real world domains:
              </p>

              {/* =================================================
                  INTERNSHIP CATEGORIES
              ================================================= */}
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">

                {/* AI & Data Science */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">

                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <Code2 size={21} />
                  </div>

                  <h3 className="text-base font-bold text-slate-800">
                    AI &amp; Data Science
                  </h3>

                  <p className="mt-2 text-sm leading-5 text-slate-500">
                    Machine learning datasets &amp; analytics
                  </p>

                </div>

                {/* Cyber Security */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">

                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <ShieldCheck size={21} />
                  </div>

                  <h3 className="text-base font-bold text-slate-800">
                    Cyber Security
                  </h3>

                  <p className="mt-2 text-sm leading-5 text-slate-500">
                    Server protections &amp; system audits
                  </p>

                </div>

                {/* IoT & Embedded */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">

                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <Cpu size={21} />
                  </div>

                  <h3 className="text-base font-bold text-slate-800">
                    IoT &amp; Embedded
                  </h3>

                  <p className="mt-2 text-sm leading-5 text-slate-500">
                    Firmware setups &amp; diagnostic boards
                  </p>

                </div>

              </div>

              {/* =================================================
                  KEY BENEFITS
              ================================================= */}
              <div className="mt-10">

                <h2 className="text-lg font-bold text-slate-900">
                  Key Benefits:
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-blue-600"
                    />

                    <span className="text-sm text-slate-600">
                      Hands-on project experience
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-blue-600"
                    />

                    <span className="text-sm text-slate-600">
                      Industry-oriented training
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-blue-600"
                    />

                    <span className="text-sm text-slate-600">
                      Expert developer guidance
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-blue-600"
                    />

                    <span className="text-sm text-slate-600">
                      Real-world assignments
                    </span>
                  </div>

                </div>

              </div>

              {/* =================================================
                  BUTTONS
              ================================================= */}
              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  href="/apply.php"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:bg-blue-700"
                >
                  Apply Now
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/contactus.php"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-700 transition-all duration-300 hover:border-blue-600 hover:text-blue-600"
                >
                  Contact Us
                </Link>

              </div>

            </div>

            {/* =================================================
                RIGHT SIDE - INTERNSHIP IMAGE
            ================================================= */}
            <div className="w-full">

              <div
                className="
                  relative
                  h-[400px]
                  w-full
                  overflow-hidden
                  rounded-3xl
                  border
                  border-slate-200
                  bg-slate-50
                  shadow-sm
                  md:h-[500px]
                "
              >

                <Image
                  src="/assets/internship-opportunity.png"
                  alt="Internship opportunities, coding, learning and career development"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                 className="object-cover object-[70%_center]"
                />

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          INTERNSHIP BENEFITS SECTION
      ===================================================== */}
      <section className="border-t border-slate-100 bg-slate-50 py-16">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-10 text-center">

            <p className="text-sm font-bold uppercase tracking-[0.15em] text-blue-600">
              Build Your Future
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Learn Through Real Experience
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Work on practical assignments, develop technical skills and
              gain experience working with real-world technologies.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {/* Real Projects */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Code2 size={24} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Real Projects
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Gain practical exposure by working on projects based on
                real-world development requirements.
              </p>

            </div>

            {/* Industry Experience */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ShieldCheck size={24} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Industry Experience
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Develop your technical skills through practical assignments
                and industry-oriented development work.
              </p>

            </div>

            {/* Career Growth */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Cpu size={24} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Career Growth
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Build your portfolio, improve your technical confidence and
                prepare for professional opportunities.
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [showComingSoon, setShowComingSoon] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Image
                src="/eI-header-logo.png"
                alt="Emmanuel Innovations"
                width={240}
                height={54}
                className="h-11 sm:h-14 w-auto object-contain"
                priority
              />
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#brands"
                className="text-slate-600 hover:text-blue-600 transition-colors text-sm font-medium"
              >
                Our Brands
              </a>
              <a
                href="#about"
                className="text-slate-600 hover:text-blue-600 transition-colors text-sm font-medium"
              >
                About
              </a>
              <a
                href="#contact"
                className="text-slate-600 hover:text-blue-600 transition-colors text-sm font-medium"
              >
                Contact
              </a>
            </div>
            <a
              href="#contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-gradient-hero overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full opacity-50 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-50 rounded-full opacity-50 blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-6">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse-soft" />
              <span className="text-blue-700 text-sm font-medium">
                Multi-Brand E-commerce Company
              </span>
            </div>
          </div>

          <h1 className="animate-fade-in-up animation-delay-100 text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Emmanuel{" "}
            <span className="gradient-text">Innovations</span>
          </h1>

          <p className="animate-fade-in-up animation-delay-200 text-xl sm:text-2xl text-slate-600 mb-8 max-w-2xl mx-auto font-light">
            Innovating E-commerce, One Brand at a Time
          </p>

          <div className="animate-fade-in-up animation-delay-300 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#brands"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl text-base font-medium transition-all hover:shadow-lg hover:shadow-blue-600/25"
            >
              Explore Our Brands
            </a>
            <a
              href="#about"
              className="bg-white hover:bg-slate-50 text-slate-700 px-8 py-3.5 rounded-xl text-base font-medium transition-all border border-slate-200 hover:border-slate-300"
            >
              Learn More
            </a>
          </div>

          {/* Stats */}
          <div className="animate-fade-in-up animation-delay-400 mt-16 grid grid-cols-2 sm:grid-cols-3 gap-8 max-w-lg sm:max-w-xl mx-auto">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-slate-900">2+</div>
              <div className="text-slate-500 text-sm mt-1">Active Brands</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-slate-900">1</div>
              <div className="text-slate-500 text-sm mt-1">Trademark Registered</div>
            </div>
            <div className="text-center col-span-2 sm:col-span-1">
              <div className="text-3xl sm:text-4xl font-bold text-slate-900">100%</div>
              <div className="text-slate-500 text-sm mt-1">Customer Focused</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Brands Section */}
      <section id="brands" className="py-20 sm:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Our Brands
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              We build and scale innovative e-commerce brands that deliver exceptional
              value to customers across diverse market segments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* HolyFrames Card */}
            <a
              href="https://holyframes.in"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white rounded-2xl border border-slate-200 p-8 hover-lift cursor-pointer overflow-hidden"
            >
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                {/* Status Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
                    <span className="text-green-700 text-sm font-medium bg-green-50 px-2.5 py-0.5 rounded-full">
                      Live & Active
                    </span>
                  </div>
                  <span className="text-blue-600 text-xs font-semibold bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                    Trademarked ®
                  </span>
                </div>

                {/* Brand Logo */}
                <div className="w-16 h-16 rounded-xl bg-white border border-slate-100 flex items-center justify-center mb-5 shadow-sm overflow-hidden">
                  <Image
                    src="/holyframes-logo-web.png"
                    alt="HolyFrames Logo"
                    width={56}
                    height={56}
                    className="object-contain"
                  />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  HolyFrames
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  Premium gifts and photo frames that capture your most cherished
                  moments. Quality craftsmanship meets thoughtful design.
                </p>

                {/* Website link */}
                <div className="flex items-center text-blue-600 font-medium text-sm">
                  <span>Visit holyframes.in</span>
                  <svg
                    className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </div>
              </div>
            </a>

            {/* Harmony Academy Card */}
            <div
              onClick={() => setShowComingSoon(true)}
              className="group relative bg-white rounded-2xl border border-slate-200 p-8 hover-lift cursor-pointer overflow-hidden"
            >
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                {/* Status Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-pulse" />
                    <span className="text-amber-700 text-sm font-medium bg-amber-50 px-2.5 py-0.5 rounded-full">
                      Launching Soon
                    </span>
                  </div>
                  <span className="text-purple-600 text-xs font-semibold bg-purple-50 px-2.5 py-1 rounded-full border border-purple-100">
                    Coming Soon
                  </span>
                </div>

                {/* Brand Logo */}
                <div className="w-16 h-16 rounded-xl bg-white border border-slate-100 flex items-center justify-center mb-5 shadow-sm overflow-hidden">
                  <Image
                    src="/harmony.png"
                    alt="Harmony Academy Logo"
                    width={56}
                    height={56}
                    className="object-contain"
                  />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-purple-600 transition-colors">
                  Harmony Academy
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  Online music and instrumental courses designed to help you master
                  your craft. Learn from industry experts at your own pace.
                </p>

                {/* Coming soon indicator */}
                <div className="flex items-center text-purple-600 font-medium text-sm">
                  <span>Click for updates</span>
                  <svg
                    className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Modal */}
      {showComingSoon && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
          onClick={() => setShowComingSoon(false)}
        >
          <div
            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Coming Soon!
              </h3>
              <p className="text-slate-600 mb-6">
                Harmony Academy is currently under development. We&apos;re working hard
                to bring you the best online music learning experience. Stay tuned!
              </p>
              <button
                onClick={() => setShowComingSoon(false)}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-medium transition-colors"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* About Section */}
      <section id="about" className="py-20 sm:py-28 bg-gradient-subtle">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              About Us
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Emmanuel Innovations is a forward-thinking multi-brand e-commerce
              company dedicated to building and scaling innovative digital brands.
              We identify market opportunities and create customer-centric solutions
              that deliver exceptional value across diverse segments.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 mt-12">
              <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Innovation</h3>
                <p className="text-slate-600 text-sm">
                  Constantly exploring new ideas and opportunities in the e-commerce
                  space.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Quality</h3>
                <p className="text-slate-600 text-sm">
                  Committed to delivering premium products and services across all
                  brands.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-6 h-6 text-amber-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Customer Focus</h3>
                <p className="text-slate-600 text-sm">
                  Putting customers at the heart of everything we do across all our
                  ventures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-slate-600 mb-8">
              Have questions or interested in partnership opportunities? We&apos;d love
              to hear from you.
            </p>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-slate-600 text-sm mb-2">Email us at</p>
              <a
                href="mailto:contact@emmanuelinnovations.com"
                className="text-xl font-semibold text-blue-600 hover:text-blue-700 transition-colors break-all"
              >
                contact@emmanuelinnovations.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/918431503996"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <svg
          className="w-7 h-7 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Image
                src="/el-log-only-footer.png"
                alt="Emmanuel Innovations"
                width={64}
                height={64}
                className="w-14 h-14 object-contain"
              />
              <div>
                <div className="font-semibold">Emmanuel Innovations</div>
                <div className="text-slate-400 text-sm">
                  Innovating E-commerce
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-slate-400">
              <a href="#brands" className="hover:text-white transition-colors">
                Our Brands
              </a>
              <a href="#about" className="hover:text-white transition-colors">
                About
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} Emmanuel Innovations. All rights reserved.
            </p>
            <p className="text-slate-500 text-xs mt-3">
              Designed & Developed by{" "}
              <a
                href="https://infini8tystudio.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Infini8ty Studio
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

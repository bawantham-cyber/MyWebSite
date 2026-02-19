'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const featuredServices = [
    {
      title: 'Personalized Care',
      icon: '🌿',
      desc: 'Evidence-based resources tailored to your unique health needs.'
    },
    {
      title: 'Preventive Wellness',
      icon: '�',
      desc: 'Tips and tools to stay ahead with nutrition, fitness, and mindfulness.'
    },
    {
      title: 'Expert Insights',
      icon: '🔬',
      desc: 'Articles and advice from certified medical professionals.'
    },
    {
      title: 'Community Support',
      icon: '�',
      desc: 'A safe, inclusive space to share experiences and grow together.'
    },
    {
      title: 'Easy Access',
      icon: '📅',
      desc: 'Book appointments, track progress, and explore wellness programs—all in one place.'
    }
  ];

  return (
    <main className="min-h-screen bg-[#FDFCF9]">
      <Navbar />

      {/* Hero Section - Illustrative Feel */}
      <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FDFCF9]/40 to-[#FDFCF9] z-10" />
          <Image
            src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=2000"
            alt="Soft Nature Landscape"
            fill
            className="object-cover opacity-30 scale-105"
            unoptimized
            priority
          />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20 text-center flex flex-col items-center">
          <div className="max-w-4xl animate-fade-in-up">
            <span className="text-sm font-medium uppercase tracking-[0.5em] text-brand-sage/80 mb-8 block">
              Meadow Sun Wellness
            </span>
            <h1 className="text-6xl md:text-9xl font-serif text-brand-slate leading-[1.1] mb-10 tracking-tight">
              Your Health, <br />
              Your Wellness, <br />
              <span className="text-brand-sage italic font-medium">Your Journey.</span>
            </h1>
            <p className="text-xl md:text-2xl text-brand-slate/60 mb-14 leading-relaxed max-w-3xl mx-auto font-light">
              Discover a space dedicated to your well-being. Our medical wellness platform blends trusted healthcare guidance with holistic lifestyle support—helping you feel informed, empowered, and cared for every step of the way.
            </p>
            <div className="flex flex-wrap justify-center gap-8">
              <Link href="/appointments" className="shadow-soft hover:shadow-xl bg-brand-sage text-white px-12 py-5 rounded-full font-semibold transition-all hover:scale-105 active:scale-95">
                Start Your Journey
              </Link>
              <Link href="/services" className="border border-brand-slate/20 text-brand-slate/80 px-12 py-5 rounded-full font-semibold transition-all hover:bg-brand-slate hover:text-white active:scale-95">
                Learn More
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Decorative Orbs for illustrative feel */}
        <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-brand-sage/5 rounded-full blur-[80px]" />
        <div className="absolute bottom-[15%] right-[5%] w-96 h-96 bg-brand-coral/5 rounded-full blur-[100px]" />
      </section>

      {/* Feature Section - Key Sections to Highlight */}
      <section className="py-40 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif text-brand-slate mb-6">Designed for Your Well-being</h2>
            <div className="w-20 h-1 bg-brand-sage/30 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {featuredServices.map((service, idx) => (
              <div key={idx} className="p-10 rounded-[2.5rem] border border-brand-cream bg-brand-cream/10 hover:bg-white hover:shadow-premium transition-all duration-500 group flex flex-col items-center text-center">
                <div className="text-5xl mb-8 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif font-bold mb-4 text-brand-slate">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-light">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome Section - Visual Flourish */}
      <section className="py-32 px-6 bg-brand-cream/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24">
          <div className="flex-1">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl skew-y-1">
              <Image
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200"
                alt="Meditation Ritual"
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-brand-sage/20 rounded-[3rem]" />
            </div>
          </div>
          <div className="flex-1">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-sage mb-6 block">Our Philosophy</span>
            <h2 className="text-5xl md:text-6xl font-serif text-brand-slate mb-10 leading-tight">Trusted Care. <br />Holistic Spirit.</h2>
            <p className="text-xl text-brand-slate/50 leading-relaxed mb-12 font-light">
              We cultivate a sanctuary where clinical data meets human intuition. Every program at Healthy Wellness is designed to empower you with clarity and peace.
            </p>
            <div className="grid grid-cols-2 gap-12">
              <div className="border-l-2 border-brand-sage/20 pl-6">
                <div className="text-3xl font-serif text-brand-slate mb-1">Empowered</div>
                <p className="text-xs uppercase tracking-widest text-brand-sage font-bold">Health Guidance</p>
              </div>
              <div className="border-l-2 border-brand-sage/20 pl-6">
                <div className="text-3xl font-serif text-brand-slate mb-1">Informed</div>
                <p className="text-xs uppercase tracking-widest text-brand-sage font-bold">Wellness Community</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 px-6 bg-brand-cream/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sage mb-4 block">Our Specializations</span>
              <h2 className="text-4xl md:text-5xl font-serif text-brand-slate">Expertise for your <br />well-being</h2>
            </div>
            <Link href="/services" className="text-brand-slate font-medium border-b border-brand-slate/20 pb-1 hover:text-brand-sage hover:border-brand-sage transition-all">
              See all services
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredServices.map((service, idx) => (
              <div key={idx} className="glass-card p-10 rounded-[2.5rem] premium-shadow transition-all duration-500 hover:-translate-y-2 group">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mb-8 shadow-sm group-hover:bg-brand-sage group-hover:text-white transition-all duration-500">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4 text-brand-slate">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  {service.desc}
                </p>
                <div className="w-8 h-8 rounded-full bg-brand-sage/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-brand-sage" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto bg-brand-slate rounded-[3rem] p-12 md:p-24 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-sage/10 mix-blend-overlay rotate-12 translate-x-1/4" />
          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-10 leading-tight">Ready to begin your <br />wellness journey?</h2>
            <div className="flex flex-wrap gap-6 justify-center md:justify-start">
              <Link href="/appointments" className="bg-white text-brand-slate px-10 py-5 rounded-full font-bold text-lg hover:bg-brand-sage hover:text-white transition-all active:scale-95 shadow-xl">
                Schedule Consultation
              </Link>
              <button className="border-2 border-white/30 text-white px-10 py-5 rounded-full font-bold text-lg hover:border-white transition-all active:scale-95">
                Call our Clinic
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-brand-cream/40 border-t border-brand-sage/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div>
            <span className="text-2xl font-serif font-bold tracking-tight text-brand-slate">
              Healthy <span className="text-brand-sage">Wellness</span>
            </span>
            <p className="text-brand-slate/50 mt-4 max-w-xs">Connecting clinical excellence with mindful living since 2010.</p>
          </div>
          <div className="text-sm text-brand-slate/50">
            © 2024 Healthy Wellness Medical Center. All Rights Reserved.
          </div>
          <div className="flex gap-8">
            <Link href="#" className="text-brand-slate/60 hover:text-brand-sage transition-all">Privacy</Link>
            <Link href="#" className="text-brand-slate/60 hover:text-brand-sage transition-all">Terms</Link>
            <Link href="#" className="text-brand-slate/60 hover:text-brand-sage transition-all">Contact</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

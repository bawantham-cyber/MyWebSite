'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Image from 'next/image';

export default function AboutPage() {
    const stats = [
        { label: 'Years of Care', value: '15+' },
        { label: 'Specialized Staff', value: '45' },
        { label: 'Happy Patients', value: '12k' },
        { label: 'Clinical Awards', value: '08' }
    ];

    return (
        <main className="min-h-screen bg-brand-cream/30 pb-32">
            <Navbar />

            {/* Hero */}
            <section className="pt-40 pb-20 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
                    <div className="flex-1">
                        <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-sage mb-6 block">About Our Center</span>
                        <h1 className="text-5xl md:text-7xl font-serif text-brand-slate mb-8 leading-tight">Where Science <br />Meets Serenity</h1>
                        <p className="text-xl text-brand-slate/60 leading-relaxed mb-10">
                            Founded in 2009, Healthy Wellness was established with a singular vision:
                            to create a medical environment that feels like a home,
                            where healing is facilitated by both modern technology and peaceful surroundings.
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {stats.map((stat, idx) => (
                                <div key={idx}>
                                    <div className="text-3xl font-serif text-brand-sage mb-1">{stat.value}</div>
                                    <div className="text-xs uppercase tracking-widest text-gray-400">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex-1 w-full max-w-lg">
                        <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden premium-shadow rotate-2">
                            <div className="absolute inset-0 bg-brand-sage/20 mix-blend-overlay z-10" />
                            <Image
                                src="https://images.unsplash.com/photo-1559839734-2b71f1e3c770?auto=format&fit=crop&q=80&w=800"
                                alt="Modern Wellness Facility"
                                fill
                                className="object-cover"
                                unoptimized
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission - Enhanced with Background */}
            <section className="relative py-48 px-6 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2000"
                        alt="Serene Hospital Corridor"
                        fill
                        className="object-cover opacity-5"
                        unoptimized
                    />
                </div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <div className="h-20 w-px bg-brand-sage/30 mx-auto mb-12" />
                    <h2 className="text-4xl md:text-5xl font-serif text-brand-slate mb-10 italic leading-relaxed">
                        "Our mission is to empower every individual with the knowledge and care they need to live their most vibrant life."
                    </h2>
                    <span className="text-sm font-bold uppercase tracking-widest text-brand-sage">— Dr. Elena Thorne, Founder</span>
                </div>
            </section>

            {/* Our Approach - New Image Section */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-20">
                    <div className="flex-1">
                        <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-sage mb-6 block">Our Approach</span>
                        <h2 className="text-4xl md:text-6xl font-serif text-brand-slate mb-10 leading-tight">Patient-Centric <br />Innovation</h2>
                        <div className="space-y-12">
                            <div className="flex gap-8 items-start">
                                <div className="w-12 h-12 rounded-full bg-brand-sage/10 flex items-center justify-center flex-shrink-0">
                                    <span className="text-brand-sage font-bold">01</span>
                                </div>
                                <p className="text-gray-500 leading-relaxed pt-2">
                                    <strong className="text-brand-slate block mb-2 font-serif text-xl">Integrative Consultations</strong>
                                    We combine traditional medical science with proven alternative therapies for better outcomes.
                                </p>
                            </div>
                            <div className="flex gap-8 items-start">
                                <div className="w-12 h-12 rounded-full bg-brand-sage/10 flex items-center justify-center flex-shrink-0">
                                    <span className="text-brand-sage font-bold">02</span>
                                </div>
                                <p className="text-gray-500 leading-relaxed pt-2">
                                    <strong className="text-brand-slate block mb-2 font-serif text-xl">Long-term Maintenance</strong>
                                    Our goal isn't just to fix the problem, but to provide you with tools for long-term health maintenance.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 w-full">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden premium-shadow mt-12">
                                <Image
                                    src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800"
                                    alt="Doctor Consultation"
                                    fill
                                    className="object-cover"
                                    unoptimized
                                />
                            </div>
                            <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden premium-shadow">
                                <Image
                                    src="https://images.unsplash.com/photo-1505751172107-1678da47f631?auto=format&fit=crop&q=80&w=800"
                                    alt="Medical Tech"
                                    fill
                                    className="object-cover"
                                    unoptimized
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

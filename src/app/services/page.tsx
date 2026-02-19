'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import Image from 'next/image';

export default function ServicesPage() {
    const allServices = [
        {
            category: 'Clinical Excellence',
            image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800',
            services: [
                { title: 'General Practice', desc: 'Family medicine, preventative screenings, and acute care for all ages.', icon: '🩺' },
                { title: 'Specialized Consultations', desc: 'Expert medical advice in cardiology, dermatology, and endocrinology.', icon: '🧪' },
                { title: 'Diagnostic Imaging', desc: 'Advanced MRI, CT, and X-ray services with rapid results.', icon: '🔬' },
                { title: 'Laboratory Services', desc: 'On-site blood work and pathology for seamless diagnosis.', icon: '💉' }
            ]
        },
        {
            category: 'Holistic Wellness',
            image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
            services: [
                { title: 'Therapeutic Counseling', desc: 'Individual and group sessions focused on emotional well-being.', icon: '🧠' },
                { title: 'Physiotherapy', desc: 'Tailored rehabilitation programs to restore mobility and strength.', icon: '🧘' },
                { title: 'Nutritional Coaching', desc: 'Personalized meal planning and metabolic health support.', icon: '🥗' },
                { title: 'Massage Therapy', desc: 'Clinical massage techniques to reduce stress and physical tension.', icon: '👐' }
            ]
        },
        {
            category: 'Specialty Programs',
            image: 'https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=800',
            services: [
                { title: 'Sleep Optimization', desc: 'Comprehensive studies and treatments for restorative sleep.', icon: '🌙' },
                { title: 'Weight Management', desc: 'Medical guidance for sustainable and healthy body transformation.', icon: '⚖️' },
                { title: 'Geriatric Care', desc: 'Specialized support and management for our senior community.', icon: '👵' },
                { title: 'Pediatric Wellness', desc: 'Gentle care and developmental monitoring for children.', icon: '🧸' }
            ]
        }
    ];

    return (
        <main className="min-h-screen bg-brand-cream/30 pb-32">
            <Navbar />

            {/* Header */}
            <section className="pt-40 pb-20 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-sage mb-6 block">Our Expertise</span>
                    <h1 className="text-5xl md:text-7xl font-serif text-brand-slate mb-8">Comprehensive Care</h1>
                    <p className="text-xl text-brand-slate/60 max-w-2xl mx-auto leading-relaxed">
                        From clinical diagnostics to holistic therapies, we provide a full spectrum of
                        services designed to support your lifelong wellness journey.
                    </p>
                </div>
            </section>

            {/* Services Categories */}
            <section className="px-6">
                <div className="max-w-7xl mx-auto space-y-24">
                    {allServices.map((cat, idx) => (
                        <div key={idx} className="animate-fade-in-up">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center mb-16">
                                <div className="lg:col-span-1">
                                    <div className="relative aspect-[16/9] rounded-[2rem] overflow-hidden premium-shadow mb-6">
                                        <Image
                                            src={cat.image}
                                            alt={cat.category}
                                            fill
                                            className="object-cover"
                                            unoptimized
                                        />
                                    </div>
                                    <h2 className="text-3xl font-serif text-brand-sage uppercase tracking-widest">{cat.category}</h2>
                                    <div className="h-1 w-20 bg-brand-sage/20 mt-4" />
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {cat.services.map((service, sIdx) => (
                                        <div key={sIdx} className="glass-card p-8 rounded-3xl premium-shadow hover:bg-white transition-all duration-500 group">
                                            <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">
                                                {service.icon}
                                            </div>
                                            <h3 className="text-xl font-bold mb-3 text-brand-slate">{service.title}</h3>
                                            <p className="text-gray-500 text-sm leading-relaxed">
                                                {service.desc}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Contact Section */}
            <section className="mt-32 px-6">
                <div className="max-w-4xl mx-auto glass-card p-12 md:p-20 rounded-[3rem] text-center">
                    <h2 className="text-3xl md:text-4xl font-serif text-brand-slate mb-6">Need guidance on our services?</h2>
                    <p className="text-gray-500 mb-10 max-w-lg mx-auto">
                        Our counselors are available to help you choose the right path for your health needs.
                    </p>
                    <div className="flex flex-wrap gap-6 justify-center">
                        <Link href="/appointments" className="btn-primary">
                            Book Appointment
                        </Link>
                        <button className="btn-secondary">
                            Speak with a Counselor
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
}

'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';

export default function AppointmentsPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        service: 'General Wellness',
        date: '',
        time: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        // In a real app, this would send data to an API
    };

    const services = [
        'General Wellness',
        'Mental Health',
        'Physical Therapy',
        'Nutritional Care',
        'Specialized Consultation',
        'Sleep Optimization'
    ];

    const timeSlots = [
        '09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
    ];

    if (isSubmitted) {
        return (
            <main className="min-h-screen bg-brand-cream/30 flex items-center justify-center p-6 relative overflow-hidden">
                <Navbar />

                {/* Decorative Background Image for Success State */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <img
                        src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=1200"
                        alt="Floral Wellness Background"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="glass-card p-12 md:p-20 rounded-[3rem] max-w-2xl w-full text-center animate-fade-in relative z-10">
                    <div className="w-24 h-24 bg-brand-sage/20 rounded-full flex items-center justify-center mx-auto mb-10">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-brand-sage" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    </div>
                    <h1 className="text-4xl font-serif text-brand-slate mb-6">Booking Confirmed</h1>
                    <p className="text-xl text-brand-slate/60 leading-relaxed mb-10">
                        Thank you, <span className="text-brand-sage font-bold">{formData.name}</span>.
                        Your request for a <span className="font-bold">{formData.service}</span> appointment
                        on <span className="font-bold">{formData.date}</span> at <span className="font-bold">{formData.time}</span> has been received.
                        A counselor will reach out to you shortly.
                    </p>
                    <button
                        onClick={() => setIsSubmitted(false)}
                        className="btn-primary"
                    >
                        Return to Booking
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-brand-cream/30 pb-32">
            <Navbar />

            <section className="pt-40 pb-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-sage mb-6 block">Appointments</span>
                        <h1 className="text-5xl md:text-7xl font-serif text-brand-slate mb-8 leading-tight">Schedule Your <br />Restoration</h1>
                        <p className="text-xl text-brand-slate/60 leading-relaxed mb-12">
                            Begin your path to better health with a personalized consultation.
                            Select your preferred service and time, and our team will prepare for your arrival.
                        </p>

                        <div className="space-y-10">
                            <div className="flex gap-6">
                                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                                    <span className="text-brand-sage font-bold">1</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-serif text-brand-slate mb-2">Select Service</h3>
                                    <p className="text-gray-500 text-sm">Choose from our wide range of clinical and holistic services.</p>
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                                    <span className="text-brand-sage font-bold">2</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-serif text-brand-slate mb-2">Choose Time</h3>
                                    <p className="text-gray-500 text-sm">Pick a slot that fits your schedule. Our sanctuary is open from 9 AM to 5 PM.</p>
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                                    <span className="text-brand-sage font-bold">3</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-serif text-brand-slate mb-2">Connect</h3>
                                    <p className="text-gray-500 text-sm">Our team will confirm your details and provide pre-consultation guidance.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-10 md:p-16 rounded-[3rem] premium-shadow">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-brand-slate/60">Your Name</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="E.g. John Doe"
                                        className="w-full bg-white/50 border-b border-brand-sage/20 py-3 focus:outline-none focus:border-brand-sage transition-all text-brand-slate"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-brand-slate/60">Email Address</label>
                                    <input
                                        required
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full bg-white/50 border-b border-brand-sage/20 py-3 focus:outline-none focus:border-brand-sage transition-all text-brand-slate"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-brand-slate/60">Service Category</label>
                                <select
                                    className="w-full bg-white/50 border-b border-brand-sage/20 py-3 focus:outline-none focus:border-brand-sage transition-all text-brand-slate cursor-pointer"
                                    value={formData.service}
                                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                >
                                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-brand-slate/60">Preferred Date</label>
                                    <input
                                        required
                                        type="date"
                                        className="w-full bg-white/50 border-b border-brand-sage/20 py-3 focus:outline-none focus:border-brand-sage transition-all text-brand-slate cursor-pointer"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-brand-slate/60">Preferred Time</label>
                                    <select
                                        className="w-full bg-white/50 border-b border-brand-sage/20 py-3 focus:outline-none focus:border-brand-sage transition-all text-brand-slate cursor-pointer"
                                        value={formData.time}
                                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                    >
                                        <option value="">Select a slot</option>
                                        {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-brand-slate/60">Additional Notes (Optional)</label>
                                <textarea
                                    rows={3}
                                    placeholder="Tell us about any specific concerns or requirements..."
                                    className="w-full bg-white/50 border-b border-brand-sage/20 py-3 focus:outline-none focus:border-brand-sage transition-all text-brand-slate resize-none"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                />
                            </div>

                            <button type="submit" className="w-full btn-primary py-5 text-lg uppercase tracking-widest mt-6">
                                Confirm Booking Request
                            </button>
                            <p className="text-center text-xs text-brand-slate/40 italic mt-4">
                                * Our team will call you within 24 hours to confirm your slot.
                            </p>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
}

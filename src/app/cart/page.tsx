'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';

function CartPageContent() {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

    return (
        <main className="min-h-screen bg-background pb-20">
            <Navbar />

            <div className="max-w-4xl mx-auto px-6 pt-12 mb-10 text-left">
                <h1 className="text-4xl font-bold mb-2">Your Adventure Bag</h1>
                <p className="text-gray-500 italic">Ready to set sail with these stories?</p>
            </div>

            <div className="max-w-4xl mx-auto px-6">
                {cart.length === 0 ? (
                    <div className="bg-white rounded-[2rem] p-16 text-center soft-shadow border-2 border-dashed border-brand-accent/30 flex flex-col items-center">
                        <div className="w-24 h-24 bg-brand-accent/20 rounded-full flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#FFB7B2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.71a2 2 0 0 0 2-1.61l1.71-8.39H5.05" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-4 italic">Your bag is empty!</h2>
                        <p className="text-gray-500 mb-10 max-w-sm">
                            Don&apos;t let the adventure end here. Discover new stories and add them to your bag!
                        </p>
                        <Link href="/" className="bg-brand-secondary text-gray-800 font-bold px-10 py-4 rounded-2xl soft-shadow btn-bouncy">
                            Browse All Books
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-8">
                        <div className="bg-white rounded-[2rem] p-8 soft-shadow border border-brand-accent/20 space-y-8">
                            {cart.map(item => (
                                <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-gray-100 last:border-0 last:pb-0">
                                    <div className="w-24 h-32 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 relative">
                                        <Image src={item.image} alt={item.title} fill className="object-cover" unoptimized />
                                    </div>

                                    <div className="flex-1 text-center sm:text-left">
                                        <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                                        <p className="text-sm text-gray-400 mb-2 italic">by {item.author}</p>
                                        <p className="font-bold text-lg text-brand-primary">${item.price.toFixed(2)}</p>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-200">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-colors font-bold"
                                            >-</button>
                                            <span className="w-8 text-center font-bold text-gray-700">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-colors font-bold"
                                            >+</button>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="p-3 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-brand-purple/20 rounded-[2.5rem] p-10 border-2 border-brand-purple/30 soft-shadow">
                            <div className="flex flex-col gap-4 mb-8">
                                <div className="flex justify-between items-center text-lg">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-bold">${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between items-center text-lg">
                                    <span className="text-gray-600">Magical Delivery</span>
                                    <span className="text-brand-success font-bold uppercase text-sm tracking-widest italic">Free</span>
                                </div>
                                <div className="h-px bg-brand-purple/20 my-2" />
                                <div className="flex justify-between items-center text-2xl font-bold">
                                    <span>Grand Total</span>
                                    <span className="text-brand-primary">${cartTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={() => {
                                        alert('Hooray! Your stories are on their way to your home!');
                                        clearCart();
                                    }}
                                    className="flex-1 bg-brand-primary text-white font-bold py-5 rounded-2xl text-xl soft-shadow hover:brightness-105 active:scale-95 transition-all btn-bouncy"
                                >
                                    Checkout Now
                                </button>
                                <button
                                    onClick={clearCart}
                                    className="bg-white border-2 border-gray-200 text-gray-400 font-bold px-8 py-5 rounded-2xl hover:text-red-400 hover:border-red-100 transition-all btn-bouncy"
                                >
                                    Clear Bag
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

export default function CartPage() {
    return (
        <CartPageContent />
    );
}

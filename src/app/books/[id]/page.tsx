'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { books } from '@/data/books';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';

function BookDetailsContent() {
    const { id } = useParams();
    const router = useRouter();
    const { addToCart } = useCart();

    const book = books.find(b => b.id === id);

    if (!book) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6 text-center">
                <h1 className="text-4xl font-bold mb-4">Oops! Book Not Found</h1>
                <p className="text-gray-500 mb-8">This story seems to have wandered off into another world.</p>
                <Link href="/" className="bg-brand-primary text-white font-bold px-8 py-3 rounded-xl btn-bouncy">
                    Back to Bookstore
                </Link>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-background pb-20">
            <Navbar />

            <div className="max-w-6xl mx-auto px-6 pt-12">
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-gray-500 hover:text-brand-primary transition-colors mb-10 group"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-translate-x-1">
                        <path d="m15 18-6-6 6-6" />
                    </svg>
                    Back to all stories
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start text-left">
                    <div className="bg-white rounded-[2rem] p-6 soft-shadow border border-brand-accent/20 rotate-1 relative aspect-[3/4] overflow-hidden">
                        <Image
                            src={book.image}
                            alt={book.title}
                            fill
                            className="rounded-2xl object-cover shadow-inner"
                            unoptimized
                        />
                    </div>

                    <div className="flex flex-col h-full items-start">
                        <span className="text-sm font-bold uppercase tracking-widest text-brand-primary bg-brand-primary/10 px-4 py-2 rounded-full mb-6 inline-block">
                            {book.category}
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight italic">{book.title}</h1>
                        <p className="text-xl text-gray-500 mb-8 italic">by {book.author}</p>

                        <div className="prose prose-lg text-gray-600 mb-10 text-left">
                            <p>{book.description}</p>
                            <p className="mt-4 italic">A wonderful tale that will transport young readers to a land of imagination and learning.</p>
                        </div>

                        <div className="mt-auto p-8 bg-brand-secondary/10 rounded-3xl border-2 border-dashed border-brand-secondary/40 w-full">
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-3xl font-bold text-gray-800">${book.price.toFixed(2)}</span>
                                <span className="text-brand-success font-bold flex items-center gap-1">
                                    <span className="w-2 h-2 bg-brand-success rounded-full animate-pulse" />
                                    In Stock & Ready for Magic
                                </span>
                            </div>
                            <button
                                onClick={() => addToCart(book)}
                                className="w-full bg-brand-primary text-white font-bold py-5 rounded-2xl text-xl soft-shadow hover:brightness-105 active:scale-95 transition-all btn-bouncy"
                            >
                                Add to Adventure Bag
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default function BookDetailsPage() {
    return (
        <BookDetailsContent />
    );
}

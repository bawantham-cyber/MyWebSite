'use client';

import React from 'react';
import Link from 'next/link';
import { Book } from '@/data/books';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';

interface BookCardProps {
    book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
    const { addToCart } = useCart();

    return (
        <div className="children-card bg-white rounded-3xl p-4 soft-shadow border border-brand-accent/20 flex flex-col h-full">
            <Link href={`/books/${book.id}`} className="block mb-4 overflow-hidden rounded-2xl aspect-[3/4] relative">
                <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-110"
                    unoptimized
                />
            </Link>

            <div className="flex-1">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full mb-2 inline-block">
                    {book.category}
                </span>
                <h3 className="text-xl font-bold mb-1 leading-tight">{book.title}</h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{book.author}</p>
            </div>

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                <span className="text-lg font-bold text-gray-800">${book.price.toFixed(2)}</span>
                <button
                    onClick={() => addToCart(book)}
                    className="bg-brand-secondary hover:bg-brand-primary text-gray-800 font-bold px-4 py-2 rounded-xl transition-colors btn-bouncy"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default BookCard;

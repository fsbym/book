"use client";

import { BookOpen, Coffee } from "lucide-react";

interface TheLibraryProps {
    books?: { title: string; author: string; content: string }[];
}

export default function TheLibrary({ books = [] }: TheLibraryProps) {
    return (
        <div className="flex flex-col h-full max-w-6xl mx-auto p-6 space-y-8 animate-in fade-in duration-500">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                    The Library
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                    Explore the decentralized collection of eternal books.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Demo Book Card (since books might be empty initially) */}
                <div className="group relative bg-white dark:bg-zinc-900 rounded-2xl shadow-sm hover:shadow-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden transition-all duration-300 hover:-translate-y-1">
                    <div className="aspect-[2/3] bg-[#f8f5f2] dark:bg-[#1a1a1a] p-8 flex flex-col justify-between border-b border-zinc-100 dark:border-zinc-800">
                        <div className="space-y-2">
                            <div className="text-[10px] font-bold tracking-widest uppercase text-zinc-400">Bestseller</div>
                            <h3 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white leading-tight">
                                The Future of Web3 Publishing
                            </h3>
                        </div>
                        <div className="text-sm text-zinc-500 italic">by Satoshi Nakamoto</div>
                    </div>

                    <div className="p-4 flex items-center justify-between bg-white dark:bg-zinc-900">
                        <button className="flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 transition-colors">
                            <BookOpen className="w-4 h-4" /> Read Now
                        </button>
                        <button className="flex items-center gap-2 text-sm font-medium text-amber-600 hover:text-amber-700 transition-colors bg-amber-50 dark:bg-amber-900/20 px-3 py-1.5 rounded-full">
                            <Coffee className="w-4 h-4" /> Tip Author
                        </button>
                    </div>
                </div>

                {/* User's Mocked Book if available */}
                {books.map((book, i) => (
                    <div key={i} className="group relative bg-white dark:bg-zinc-900 rounded-2xl shadow-sm hover:shadow-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden transition-all duration-300 hover:-translate-y-1">
                        <div className="aspect-[2/3] bg-[#f8f5f2] dark:bg-[#1a1a1a] p-8 flex flex-col justify-between border-b border-zinc-100 dark:border-zinc-800">
                            <div className="space-y-2">
                                <div className="text-[10px] font-bold tracking-widest uppercase text-zinc-400">New Arrival</div>
                                <h3 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white leading-tight line-clamp-3">
                                    {book.title || "Untitled Book"}
                                </h3>
                            </div>
                            <div className="text-sm text-zinc-500 italic">by {book.author || "Anonymous"}</div>
                        </div>

                        <div className="p-4 flex items-center justify-between bg-white dark:bg-zinc-900">
                            <button className="flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 transition-colors">
                                <BookOpen className="w-4 h-4" /> Read Now
                            </button>
                            <button className="flex items-center gap-2 text-sm font-medium text-amber-600 hover:text-amber-700 transition-colors bg-amber-50 dark:bg-amber-900/20 px-3 py-1.5 rounded-full">
                                <Coffee className="w-4 h-4" /> Tip Author
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

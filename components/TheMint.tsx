"use client";

import { useState } from "react";
import { Upload, CheckCircle2, ArrowRight } from "lucide-react";

interface TheMintProps {
    content: string;
    onNext: () => void;
    onBack: () => void;
}

export default function TheMint({ content, onNext, onBack }: TheMintProps) {
    const [isMinting, setIsMinting] = useState(false);
    const [isMinted, setIsMinted] = useState(false);

    const handleMint = async () => {
        setIsMinting(true);
        // Mock minting delay
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsMinted(true);
        setIsMinting(false);
    };

    return (
        <div className="flex flex-col h-full max-w-4xl mx-auto p-6 space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                        The Mint
                    </h2>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                        Publish your work to Arweave and mint the ownership NFT on Base.
                    </p>
                </div>
            </div>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Preview Card */}
                <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-8 flex flex-col items-center justify-center text-center aspect-[2/3] transform hover:scale-[1.02] transition-transform duration-500 mx-auto w-full max-w-md">
                    <div className="w-full h-full border-4 border-double border-zinc-200 dark:border-zinc-700 p-6 flex flex-col justify-between bg-[#fdfbf7] dark:bg-[#1a1a1a]">
                        <div className="space-y-4">
                            <div className="text-xs font-bold tracking-widest uppercase text-zinc-400">Book Edition</div>
                            <h1 className="text-3xl font-serif font-bold text-zinc-900 dark:text-white line-clamp-3">
                                {content.split('\n')[0] || "Untitled Masterpiece"}
                            </h1>
                            <div className="h-1 w-20 bg-zinc-900 dark:bg-white mx-auto"></div>
                        </div>

                        <div className="text-sm font-medium text-zinc-500 italic">
                            By You
                        </div>
                    </div>
                </div>

                {/* Action Panel */}
                <div className="flex flex-col justify-center space-y-6">
                    <div className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-4">
                        <h3 className="font-semibold text-lg">Publishing Summary</h3>
                        <div className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                            <div className="flex justify-between">
                                <span>Storage (Arweave)</span>
                                <span className="text-green-600 font-medium">Permaweb</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Network</span>
                                <span className="font-medium text-blue-600">Base L2</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Gas Fee (Est.)</span>
                                <span className="font-medium">~$0.02 (Paid by Platform)</span>
                            </div>
                        </div>
                    </div>

                    {!isMinted ? (
                        <button
                            onClick={handleMint}
                            disabled={isMinting}
                            className="w-full py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-xl font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:translate-y-0"
                        >
                            {isMinting ? (
                                <>Minting...</>
                            ) : (
                                <>
                                    <Upload className="w-5 h-5" /> Publish & Mint
                                </>
                            )}
                        </button>
                    ) : (
                        <div className="space-y-4">
                            <div className="p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-xl flex items-center gap-3">
                                <CheckCircle2 className="w-6 h-6" />
                                <span className="font-medium">Successfully Minted!</span>
                            </div>
                            <button
                                onClick={onNext}
                                className="w-full py-4 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 rounded-xl font-bold text-lg hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-all flex items-center justify-center gap-3"
                            >
                                Go to Library <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    )}

                    <button onClick={onBack} className="text-sm text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 underline underline-offset-4">
                        Back to Editor
                    </button>
                </div>
            </div>
        </div>
    );
}

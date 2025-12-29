"use client";

import { useState } from "react";
import TheEditor from "@/components/TheEditor";
import TheMint from "@/components/TheMint";
import TheLibrary from "@/components/TheLibrary";
import { Book } from "lucide-react";

type Step = "editor" | "mint" | "library";

export default function Home() {
  const [step, setStep] = useState<Step>("editor");
  const [content, setContent] = useState("");
  const [books, setBooks] = useState<{ title: string; author: string; content: string }[]>([]);

  const handleEditorNext = (text: string) => {
    setContent(text);
    setStep("mint");
  };

  const handleMintNext = () => {
    // Add the new book to library (mock)
    const newBook = {
      title: content.split('\n')[0] || "Untitled Masterpiece",
      author: "You",
      content: content
    };
    setBooks([newBook, ...books]);
    setStep("library");
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#fdfbf7] dark:bg-black text-zinc-900 dark:text-zinc-100 font-sans selection:bg-indigo-100 dark:selection:bg-indigo-900/30">
      {/* Header */}
      <header className="w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div
            className="flex items-center gap-2 font-serif font-bold text-2xl tracking-tighter cursor-pointer"
            onClick={() => setStep("editor")}
          >
            <div className="w-8 h-8 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center rounded-lg">
              <span className="font-serif italic pr-0.5">B</span>
            </div>
            Book.
          </div>

          <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <button
              onClick={() => setStep("editor")}
              className={`hover:text-zinc-900 dark:hover:text-white transition-colors ${step === 'editor' ? 'text-zinc-900 dark:text-white' : ''}`}
            >
              Editor
            </button>
            <button
              onClick={() => setStep("library")}
              className={`hover:text-zinc-900 dark:hover:text-white transition-colors ${step === 'library' ? 'text-zinc-900 dark:text-white' : ''}`}
            >
              Library
            </button>
            <div className="h-4 w-px bg-zinc-300 dark:bg-zinc-700 mx-2"></div>
            <button className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-4 py-2 rounded-full hover:opacity-90 transition-opacity">
              Connect Wallet
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full flex-1 flex flex-col max-w-7xl mx-auto">
        {step === "editor" && <TheEditor onNext={handleEditorNext} />}
        {step === "mint" && (
          <TheMint
            content={content}
            onNext={handleMintNext}
            onBack={() => setStep("editor")}
          />
        )}
        {step === "library" && <TheLibrary books={books} />}
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 py-8 mt-auto bg-white dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-zinc-500">
          <p>&copy; {new Date().getFullYear()} Book Protocol. Immortalizing thoughts on-chain.</p>
        </div>
      </footer>
    </div>
  );
}

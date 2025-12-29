"use client";

import { useState } from "react";
import { Wand2, ArrowRight } from "lucide-react";

interface TheEditorProps {
  onNext: (content: string) => void;
}

export default function TheEditor({ onNext }: TheEditorProps) {
  const [content, setContent] = useState("");
  const [isPolishing, setIsPolishing] = useState(false);

  const handleAiPolish = async () => {
    setIsPolishing(true);
    // Mock AI delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setContent(
      (prev) =>
        `# The AI Polished Title\n\n${prev}\n\n*Polished by Book AI*`
    );
    setIsPolishing(false);
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto p-6 space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            The Editor
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">
            Write your masterpiece. Let AI handle the formatting.
          </p>
        </div>
        <button
          onClick={handleAiPolish}
          disabled={isPolishing || !content}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Wand2 className={`w-4 h-4 ${isPolishing ? "animate-spin" : ""}`} />
          {isPolishing ? "Polishing..." : "AI Magic Format"}
        </button>
      </div>

      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start writing here..."
          className="w-full h-full p-8 resize-none focus:outline-none text-lg leading-relaxed text-zinc-800 dark:text-zinc-200 font-serif placeholder:text-zinc-300 dark:placeholder:text-zinc-700 bg-transparent"
        />
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => onNext(content)}
          disabled={!content}
          className="flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          Proceed to Mint <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

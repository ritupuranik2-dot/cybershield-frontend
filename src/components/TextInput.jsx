import { useState } from "react";

export default function TextInput({ onAnalyze, loading }) {
  const [text, setText] = useState("");

  const examples = [
    "maar dunga tujhe 😡🔪",
    "hey how are you doing today?",
    "I will find you and hurt you badly",
    "great post keep it up!",
  ];

  return (
    <div className="space-y-4">
      <label className="text-gray-300 text-sm font-medium">Enter text to analyze</label>

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type or paste any text, message, or comment here — supports Hindi, English, Hinglish and emojis..."
        rows={6}
        className="w-full rounded-2xl p-4 text-white text-sm resize-none outline-none transition-all duration-200 placeholder-gray-600"
        style={{
          background   : "rgba(255,255,255,0.05)",
          border       : "1px solid rgba(255,255,255,0.08)",
          fontFamily   : "-apple-system, sans-serif",
        }}
        onFocus={e => e.target.style.borderColor = "rgba(124,58,237,0.5)"}
        onBlur={e  => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
      />

      {/* char count */}
      <div className="flex justify-between items-center">
        <span className="text-gray-600 text-xs">{text.length} characters</span>
        <span className="text-gray-600 text-xs">Supports 100+ languages + emojis</span>
      </div>

      {/* examples */}
      <div>
        <p className="text-gray-600 text-xs mb-2 uppercase tracking-wider">Try an example</p>
        <div className="flex flex-wrap gap-2">
          {examples.map(ex => (
            <button
              key={ex}
              onClick={() => setText(ex)}
              className="px-3 py-1.5 rounded-xl text-xs text-gray-400 border border-white/5 hover:border-violet-500/30 hover:text-violet-300 transition-all"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              {ex.length > 30 ? ex.slice(0, 30) + "…" : ex}
            </button>
          ))}
        </div>
      </div>

      {/* submit */}
      <button
        onClick={() => text.trim() && onAnalyze(text)}
        disabled={loading || !text.trim()}
        className="w-full py-3.5 rounded-2xl text-white font-semibold text-sm transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
        style={{
          background : "linear-gradient(135deg, #7c3aed, #a855f7)",
          boxShadow  : "0 8px 24px rgba(124,58,237,0.3)",
        }}
      >
        {loading ? "Analyzing…" : "Analyze Text →"}
      </button>
    </div>
  );
}

import { useState } from "react";

export default function ConversationInput({ onAnalyze, loading }) {
  const [messages, setMessages] = useState([
    { id: 1, text: "", sender: "user" },
  ]);

  const addMessage = () => {
    setMessages(prev => [
      ...prev,
      { id: Date.now(), text: "", sender: prev.length % 2 === 0 ? "user" : "other" },
    ]);
  };

  const removeMessage = (id) => {
    if (messages.length <= 1) return;
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  const updateMessage = (id, text) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, text } : m));
  };

  const handleAnalyze = () => {
    const texts = messages.map(m => m.text).filter(t => t.trim());
    if (texts.length) onAnalyze(texts);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-gray-300 text-sm font-medium">Conversation messages</label>
        <span className="text-gray-600 text-xs">Last 3 messages used for context</span>
      </div>

      <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
        {messages.map((msg, i) => (
          <div key={msg.id} className="flex gap-3 items-start">
            {/* avatar */}
            <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold mt-1"
                 style={{
                   background: msg.sender === "user"
                     ? "linear-gradient(135deg,#7c3aed,#a855f7)"
                     : "rgba(255,255,255,0.1)",
                   color: msg.sender === "user" ? "#fff" : "#9ca3af"
                 }}>
              {msg.sender === "user" ? "U" : "O"}
            </div>

            <div className="flex-1">
              <input
                value={msg.text}
                onChange={e => updateMessage(msg.id, e.target.value)}
                placeholder={`Message ${i + 1} — ${msg.sender === "user" ? "User" : "Other person"}`}
                className="w-full rounded-xl px-3 py-2.5 text-white text-sm outline-none transition-all"
                style={{
                  background : "rgba(255,255,255,0.05)",
                  border     : "1px solid rgba(255,255,255,0.08)",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(124,58,237,0.5)"}
                onBlur={e  => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
            </div>

            <button
              onClick={() => removeMessage(msg.id)}
              className="text-gray-600 hover:text-red-400 transition-colors mt-2.5"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={addMessage}
        className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add message
      </button>

      <button
        onClick={handleAnalyze}
        disabled={loading || messages.every(m => !m.text.trim())}
        className="w-full py-3.5 rounded-2xl text-white font-semibold text-sm transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
        style={{
          background : "linear-gradient(135deg, #7c3aed, #a855f7)",
          boxShadow  : "0 8px 24px rgba(124,58,237,0.3)",
        }}
      >
        {loading ? "Analyzing…" : "Analyze Conversation →"}
      </button>
    </div>
  );
}

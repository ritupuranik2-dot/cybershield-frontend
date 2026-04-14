import { useState } from "react";
import TextInput from "./TextInput";
import ConversationInput from "./ConversationInput";
import ResultDisplay from "./ResultDisplay";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Dashboard({ onBack }) {
  const [activeTab, setActive] = useState("text");
  const [result,    setResult] = useState(null);
  const [loading,   setLoad]   = useState(false);
  const [error,     setError]  = useState(null);

  const analyze = async (payload) => {
    setLoad(true); setError(null); setResult(null);
    try {
      const endpoint = payload.messages ? "/predict/conversation" : "/predict";
      const res  = await fetch(`${API_URL}${endpoint}`, {
        method  : "POST",
        headers : { "Content-Type": "application/json" },
        body    : JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Server error ${res.status}`);
      setResult(await res.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoad(false);
    }
  };

  const tabs = [
    { id: "text",         label: "Text",         icon: "✏️" },
    { id: "conversation", label: "Conversation",  icon: "💬" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>

      {/* top nav */}
      <nav className="sticky top-0 z-50 border-b border-white/5"
           style={{ background: "rgba(10,10,15,0.8)", backdropFilter: "blur(20px)" }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="text-gray-500 hover:text-white transition-colors mr-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                 style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899)" }}>
              <span className="text-white text-sm font-bold">C</span>
            </div>
            <span className="text-white font-semibold text-lg">CyberShield</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-gray-400 text-sm">Model Active</span>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* page title */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">Threat Analysis</h1>
          <p className="text-gray-500">Paste text or a conversation to analyze for threats</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* LEFT — input panel */}
          <div className="space-y-6">

            {/* tab switcher */}
            <div className="flex gap-2 p-1 rounded-2xl w-fit"
                 style={{ background: "rgba(255,255,255,0.05)" }}>
              {tabs.map(t => (
                <button
                  key={t.id}
                  onClick={() => { setActive(t.id); setResult(null); setError(null); }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                  style={activeTab === t.id
                    ? { background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff",
                        boxShadow: "0 4px 20px rgba(124,58,237,0.3)" }
                    : { color: "#6b7280" }}
                >
                  <span>{t.icon}</span> {t.label}
                </button>
              ))}
            </div>

            {/* input cards */}
            <div className="rounded-3xl p-6 border border-white/5"
                 style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)" }}>
              {activeTab === "text" && (
                <TextInput onAnalyze={(text) => analyze({ text })} loading={loading} />
              )}
              {activeTab === "conversation" && (
                <ConversationInput onAnalyze={(messages) => analyze({ messages })} loading={loading} />
              )}
            </div>

            {/* error */}
            {error && (
              <div className="rounded-2xl p-4 border border-red-500/20"
                   style={{ background: "rgba(239,68,68,0.08)" }}>
                <p className="text-red-400 text-sm">⚠️ {error}</p>
                <p className="text-gray-500 text-xs mt-1">Make sure the backend is running at {API_URL}</p>
              </div>
            )}
          </div>

          {/* RIGHT — results */}
          <div>
            {loading && <LoadingCard />}
            {!loading && result && <ResultDisplay result={result} />}
            {!loading && !result && !error && <EmptyState />}
          </div>
        </div>
      </div>
    </div>
  );
}

function LoadingCard() {
  return (
    <div className="rounded-3xl p-8 border border-white/5 flex flex-col items-center justify-center min-h-64"
         style={{ background: "rgba(255,255,255,0.03)" }}>
      <div className="w-12 h-12 rounded-full border-2 border-violet-500/30 border-t-violet-500 animate-spin mb-4" />
      <p className="text-gray-400">Analyzing content...</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-3xl p-8 border border-dashed border-white/10 flex flex-col items-center justify-center min-h-64 text-center">
      <div className="text-5xl mb-4">🔍</div>
      <p className="text-gray-400 font-medium mb-2">No analysis yet</p>
      <p className="text-gray-600 text-sm">Enter text on the left and click Analyze</p>
    </div>
  );
}

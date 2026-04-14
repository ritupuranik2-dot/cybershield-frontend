export default function ResultDisplay({ result }) {
  const isThreat = result.is_threat;

  const l2Config = {
    harassment : { color: "#f59e0b", bg: "rgba(245,158,11,0.1)",  border: "rgba(245,158,11,0.2)",  icon: "⚠️",  label: "Harassment"     },
    violent    : { color: "#ef4444", bg: "rgba(239,68,68,0.1)",   border: "rgba(239,68,68,0.2)",   icon: "⚡",  label: "Violent Threat" },
    rape       : { color: "#ec4899", bg: "rgba(236,72,153,0.1)",  border: "rgba(236,72,153,0.2)",  icon: "🚨",  label: "Rape Threat"    },
  };

  const l2 = result.level2 ? l2Config[result.level2] : null;

  return (
    <div className="space-y-4">

      {/* main verdict */}
      <div className="rounded-3xl p-6 border"
           style={{
             background   : isThreat ? "rgba(239,68,68,0.06)" : "rgba(16,185,129,0.06)",
             borderColor  : isThreat ? "rgba(239,68,68,0.2)"  : "rgba(16,185,129,0.2)",
             backdropFilter: "blur(20px)",
           }}>

        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{isThreat ? "🚨" : "✅"}</span>
              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Level 1 — Detection</div>
                <div className="text-2xl font-bold"
                     style={{ color: isThreat ? "#ef4444" : "#10b981" }}>
                  {isThreat ? "THREAT DETECTED" : "SAFE CONTENT"}
                </div>
              </div>
            </div>
          </div>

          {/* confidence ring */}
          <ConfidenceRing value={result.confidence} isThreat={isThreat} />
        </div>

        {/* confidence bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Safe</span>
            <span>Threat</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden"
               style={{ background: "rgba(255,255,255,0.08)" }}>
            <div className="h-full rounded-full transition-all duration-700"
                 style={{
                   width      : `${result.probs?.threat || (isThreat ? result.confidence : 100 - result.confidence)}%`,
                   background : "linear-gradient(90deg, #10b981, #f59e0b, #ef4444)",
                 }} />
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-green-400">{result.probs?.safe?.toFixed(1)}%</span>
            <span className="text-red-400">{result.probs?.threat?.toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* level 2 category */}
      {isThreat && l2 && (
        <div className="rounded-2xl p-5 border"
             style={{ background: l2.bg, borderColor: l2.border }}>
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Level 2 — Category</div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{l2.icon}</span>
            <div>
              <div className="font-bold text-lg" style={{ color: l2.color }}>{l2.label}</div>
              <div className="text-gray-500 text-xs mt-0.5">
                {result.level2 === "harassment" && "Abusive, demeaning, or repeated aggressive language"}
                {result.level2 === "violent"    && "Direct physical threats or violent intent"}
                {result.level2 === "rape"        && "Sexual threats or coercive sexual language"}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* harmful words */}
      {result.harmful_words?.length > 0 && (
        <div className="rounded-2xl p-5 border border-white/5"
             style={{ background: "rgba(255,255,255,0.02)" }}>
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">Flagged Words</div>
          <HighlightedText text={result.context_used} words={result.harmful_words} />
          <div className="flex flex-wrap gap-2 mt-3">
            {result.harmful_words.map((w, i) => {
              const colors = {
                violent    : { bg: "rgba(239,68,68,0.15)",  border: "rgba(239,68,68,0.3)",  color: "#ef4444" },
                sexual     : { bg: "rgba(236,72,153,0.15)", border: "rgba(236,72,153,0.3)", color: "#ec4899" },
                harassment : { bg: "rgba(245,158,11,0.15)", border: "rgba(245,158,11,0.3)", color: "#f59e0b" },
              };
              const c = colors[w.type] || colors.harassment;
              return (
                <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-medium border"
                      style={{ background: c.bg, borderColor: c.border, color: c.color }}>
                  {w.word}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* context used */}
      <div className="rounded-2xl p-4 border border-white/5"
           style={{ background: "rgba(255,255,255,0.02)" }}>
        <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Text Analyzed</div>
        <p className="text-gray-400 text-sm leading-relaxed break-words">{result.context_used}</p>
      </div>

    </div>
  );
}

function ConfidenceRing({ value, isThreat }) {
  const r   = 28;
  const c   = 2 * Math.PI * r;
  const pct = value / 100;

  return (
    <div className="relative w-20 h-20 flex-shrink-0">
      <svg className="w-20 h-20 -rotate-90" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
        <circle cx="36" cy="36" r={r} fill="none"
                stroke={isThreat ? "#ef4444" : "#10b981"}
                strokeWidth="5"
                strokeDasharray={`${c * pct} ${c * (1 - pct)}`}
                strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-white font-bold text-sm leading-none">{value.toFixed(0)}%</span>
        <span className="text-gray-500 text-xs">conf</span>
      </div>
    </div>
  );
}

function HighlightedText({ text, words }) {
  if (!words?.length) return <p className="text-gray-400 text-sm">{text}</p>;

  const sorted  = [...words].sort((a, b) => a.start - b.start);
  const parts   = [];
  let   cursor  = 0;

  sorted.forEach((w, i) => {
    if (w.start > cursor) parts.push({ text: text.slice(cursor, w.start), highlight: false });
    parts.push({ text: text.slice(w.start, w.end), highlight: true, type: w.type });
    cursor = w.end;
  });
  if (cursor < text.length) parts.push({ text: text.slice(cursor), highlight: false });

  const hlColors = {
    violent    : "#ef4444",
    sexual     : "#ec4899",
    harassment : "#f59e0b",
  };

  return (
    <p className="text-gray-400 text-sm leading-relaxed break-words">
      {parts.map((p, i) =>
        p.highlight
          ? <mark key={i} className="rounded px-0.5 font-medium"
                  style={{ background: (hlColors[p.type] || "#f59e0b") + "25", color: hlColors[p.type] || "#f59e0b" }}>
              {p.text}
            </mark>
          : <span key={i}>{p.text}</span>
      )}
    </p>
  );
}

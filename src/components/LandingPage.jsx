import { useEffect, useRef } from "react";

export default function LandingPage({ onEnter }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext("2d");
    let   frame  = 0;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 60 }, () => ({
      x   : Math.random() * window.innerWidth,
      y   : Math.random() * window.innerHeight,
      r   : Math.random() * 1.5 + 0.3,
      dx  : (Math.random() - 0.5) * 0.3,
      dy  : (Math.random() - 0.5) * 0.3,
      o   : Math.random() * 0.5 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139,92,246,${p.o})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width)  p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* animated background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
           style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-15"
           style={{ background: "radial-gradient(circle, #ec4899, transparent)" }} />

      {/* content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">

        {/* badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border border-violet-500/30"
             style={{ background: "rgba(124,58,237,0.15)", backdropFilter: "blur(12px)" }}>
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-violet-300 text-sm font-medium tracking-wider">AI-POWERED THREAT DETECTION</span>
        </div>

        {/* headline */}
        <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-6 leading-none"
            style={{ fontFamily: "'SF Pro Display', -apple-system, sans-serif" }}>
          <span className="text-white">Cyber</span>
          <span style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            {" "}Shield
          </span>
        </h1>

        <p className="text-gray-400 text-xl md:text-2xl mb-4 font-light leading-relaxed">
          Multilingual threat detection powered by
        </p>
        <p className="text-gray-300 text-lg md:text-xl mb-12 font-light">
          <span className="text-violet-400">95% accuracy</span> · Emoji-aware · Real-time analysis
        </p>

        {/* stats */}
        <div className="flex flex-wrap justify-center gap-8 mb-14">
          {[
            { label: "Accuracy",    value: "95%"   },
            { label: "Languages",   value: "100+"  },
            { label: "Categories",  value: "3"     },
            { label: "Response",    value: "<1s"   },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-bold text-white">{s.value}</div>
              <div className="text-gray-500 text-sm mt-1 tracking-wider uppercase">{s.label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={onEnter}
          className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-2xl text-white font-semibold text-lg transition-all duration-300 hover:scale-105 active:scale-95"
          style={{
            background     : "linear-gradient(135deg, #7c3aed, #a855f7)",
            boxShadow      : "0 0 40px rgba(124,58,237,0.4), 0 20px 40px rgba(0,0,0,0.3)",
          }}
        >
          <span>Launch Dashboard</span>
          <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>

        {/* categories */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {[
            { label: "Harassment", color: "#f59e0b" },
            { label: "Violent Threat", color: "#ef4444" },
            { label: "Rape Threat", color: "#ec4899" },
            { label: "Safe Content", color: "#10b981" },
          ].map(c => (
            <span key={c.label}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border"
                  style={{ color: c.color, borderColor: c.color + "40", background: c.color + "15" }}>
              {c.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

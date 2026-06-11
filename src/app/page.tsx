// import Image from "next/image";

export default function Home() {
  return (
     <main className="min-h-screen bg-slate-900 flex items-center justify-center overflow-hidden">
      <div className="text-center px-6" style={{fontFamily: "Arial, sans-serif"}}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.12),transparent_60%)] pointer-events-none" />

        <h1 className="font-arial relative text-5xl md:text-7xl font-extrabold tracking-tight text-white">
          Site{" "}
          <span className="text-blue-500 drop-shadow-[0_0_20px_rgba(59,130,246,0.7)]">
            Under Construction
          </span>
        </h1>

        <p className="mt-6 text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
          BrainForge is currently being built. New AI-powered tools, automation,
          and developer utilities are on the way.
        </p>

        <div className="mt-10 flex justify-center">
          <div className="px-6 py-3 border border-blue-500/50 rounded-xl bg-cyan-400/10 backdrop-blur-sm text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.25)]">
            🚀 Coming Soon
          </div>
        </div>
      </div>
    </main>
  );
}
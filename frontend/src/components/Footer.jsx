import { ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="fixed bottom-6 right-6 z-[100] animate-fade-in pointer-events-none sm:pointer-events-auto">
      <div className="glass px-5 py-3 rounded-2xl border-white/5 bg-slate-900/60 backdrop-blur-xl flex items-center gap-3 shadow-2xl">
        <div className="p-2 bg-blue-500/10 rounded-xl text-blue-400">
          <ShieldCheck size={18} />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Deployed & Verified by</span>
          <span className="text-sm font-black text-white tracking-tight leading-none uppercase">MYZAS Technologies Pvt Ltd</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

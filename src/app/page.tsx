import Link from "next/link";
import { Activity, ShieldCheck, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-6">
      <div className="max-w-4xl w-full glass-card rounded-[3rem] p-12 lg:p-20 text-center space-y-10">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-[2rem] bg-primary-600 shadow-2xl shadow-primary-600/40 mb-4 animate-bounce-slow">
          <Activity className="text-white w-12 h-12" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            Puthal <span className="text-primary-600">Admin</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Welcome to the professional activities management dashboard. 
            Monitor, create, and refine therapeutic content with ease.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link 
            href="/admin/activities"
            className="group inline-flex items-center justify-center px-10 py-5 rounded-[2rem] bg-primary-600 text-white text-xl font-bold shadow-2xl shadow-primary-600/30 hover:bg-primary-700 transition-all hover:scale-105 active:scale-95"
          >
            Enter Dashboard
            <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <div className="flex items-center gap-3 px-8 py-5 rounded-[2rem] border border-slate-200 dark:border-slate-800 text-slate-500 font-bold">
            <ShieldCheck className="w-6 h-6 text-emerald-500" />
            Secure Access
          </div>
        </div>

        <div className="pt-10 grid grid-cols-3 gap-8 border-t border-slate-100 dark:border-slate-800">
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">Professional</div>
            <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Design</div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">Intuitive</div>
            <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Workflow</div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">Responsive</div>
            <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Layout</div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Settings,
  Users,
  Activity,
  ClipboardList,
  ChevronRight,
  LogOut,
  Bell,
  Search,
  Menu,
  X
} from "lucide-react";

// 👉 Pages import
import ActivitiesPage from "./ActivitiesPage";
import QuaPage from "./Qua";
import Quepage from "../que/page";
import PrescriptionAdmin from "./PrescriptionPage";
import BreathingTechnique from "../BreathingTechnique/Page";
import JournalPage from "../journal/page";


const MENU_ITEMS = [

  { icon: Activity, label: "Activities", id: "activities" },

  { icon: ClipboardList, label: "Prescriptions", id: "prescriptions" },

  { icon: Settings, label: "Question", id: "Question" },
  { icon: Settings, label: "Breathing", id: "Breathing" },
  { icon: Settings, label: "Journal", id: "Journal" },
];

export default function activites() {
  const [current, setCurrent] = useState("activities");
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAFC] dark:bg-[#0F172A] selection:bg-indigo-500/30 font-sans text-slate-800 dark:text-slate-200">

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-900/40 z-40 backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white dark:bg-[#1E293B] border-r border-slate-200 dark:border-slate-800/60 flex flex-col transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none`}
      >
        {/* Logo Area */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-slate-100 dark:border-slate-800/60 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/20 text-white">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300">
              Puthal Admin
            </span>
          </div>
          <button
            className="lg:hidden p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          <div className="px-3 mb-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Main Menu
          </div>
          {MENU_ITEMS.map((item) => {
            const isActive = current === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrent(item.id);
                  if (window.innerWidth < 1024) setSidebarOpen(false);
                }}
                className={`w-full group flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-200 ${isActive
                  ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 font-semibold shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100"
                  }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={`w-5 h-5 transition-colors ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                    }`} />
                  <span>{item.label}</span>
                </div>
                {isActive && (
                  <div className="w-1.5 h-5 bg-indigo-600 dark:bg-indigo-400 rounded-full shadow-[0_0_8px_rgba(79,70,229,0.5)]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* User / Bottom Area */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800/60 shrink-0">
          <div className="flex items-center gap-3 p-3 mb-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-500 flex items-center justify-center text-white font-bold shadow-md shrink-0">
              PA
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">Admin User</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Administrator</p>
            </div>
          </div>
          <button className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors">
            <LogOut className="w-4 h-4" />
            Logout Account
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-transparent">

        {/* Header */}
        <header className="h-20 flex items-center justify-between px-4 sm:px-8 bg-white/60 dark:bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/60 z-10 sticky top-0 shrink-0">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2.5 -ml-2 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white capitalize hidden sm:block tracking-tight">
              {current.replace('-', ' ')}
            </h1>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search resources..."
                className="w-64 pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/50 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 dark:focus:ring-indigo-400/20 dark:focus:border-indigo-400 dark:text-white transition-all shadow-sm shadow-slate-200/50 dark:shadow-none placeholder-slate-400"
              />
            </div>

            <button className="relative p-2.5 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full hover:shadow-md transition-all group">
              <Bell className="w-5 h-5 group-hover:animate-swing" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 border-2 border-white dark:border-slate-800 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto h-full">


            {current === "activities" && <ActivitiesPage />}



            {current === "prescriptions" && (
              <PrescriptionAdmin />
            )}



            {current === "Question" && <Quepage />}
            {current === "Breathing" && <BreathingTechnique />}
            {current === "Journal" && <JournalPage />}

          </div>
        </div>

      </main>
    </div>
  );
}

"use client";

import React from "react";
import { XCircle, ArrowRight, Layers } from "lucide-react";

interface OptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  questionText?: string;
  questions: any[];
  onSave: (option: { label: string; text: string; score: string; nextQuestionId?: string; optionId: string }) => void;
  optionData: { label: string; text: string; score: string; nextQuestionId?: string; optionId: string };
  setOptionData: (data: any) => void;
}

export default function OptionModal({
  isOpen, onClose, questionText, questions, onSave, optionData, setOptionData
}: OptionModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300">
      <div
        className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[40px] shadow-2xl border border-white/20 overflow-hidden animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-10 py-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-2xl border border-blue-500/20"><Layers size={24} /></div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">Set Answer Flow</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-0.5 text-ellipsis overflow-hidden">
                {optionData.text ? `Option: ${optionData.text.substring(0, 30)}...` : "Link to next question"}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 transition-colors"><XCircle size={24} /></button>
        </div>

        <div className="p-10 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 flex items-center gap-2"><ArrowRight size={12} /> Target Question</label>
            <p className="text-[10px] text-slate-500 ml-2 mb-2 font-medium">Select which question should follow this answer</p>
            <select
              value={optionData.nextQuestionId || ""}
              onChange={(e) => setOptionData({ ...optionData, nextQuestionId: e.target.value })}
              className="w-full px-6 py-4 rounded-3xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium dark:text-white appearance-none cursor-pointer"
            >
              <option value="">End Questionnaire (No Flow)</option>
              {questions.map((q) => (
                <option key={q.id} value={q.id}>{q.text.substring(0, 60)}...</option>
              ))}
            </select>
          </div>

          <div className="p-6 rounded-2xl bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100/50 dark:border-blue-900/20">
            <h4 className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-2">Flow Logic</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium transition-all">
              {optionData.nextQuestionId
                ? `If the user selects "${optionData.text}", they will be redirected to the chosen target question.`
                : `This option will end the questionnaire process for the user.`}
            </p>
          </div>
        </div>

        <div className="px-10 py-8 border-t border-slate-50 dark:border-slate-800 flex gap-4">
          <button onClick={onClose} className="flex-1 px-8 py-4 rounded-3xl border border-slate-100 dark:border-slate-800 text-sm font-black text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all uppercase tracking-widest">Discard</button>
          <button onClick={() => onSave(optionData)} className="flex-2 px-8 py-4 rounded-3xl bg-blue-600 text-white text-sm font-black shadow-2xl shadow-blue-500/40 hover:bg-blue-700 transition-all active:scale-95 uppercase tracking-widest">Save Flow</button>
        </div>
      </div>
    </div>
  );
}

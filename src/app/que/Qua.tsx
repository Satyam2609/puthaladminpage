"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, Plus, HelpCircle, Layers, ArrowRight, XCircle, Layout } from "lucide-react";
import OptionModal from "./OptionModel";

export default function QuePage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
  const [isOptionModalOpen, setIsOptionModalOpen] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<any>(null);
  const [newQuestionText, setNewQuestionText] = useState("");
  const [newQuestionOrder, setNewQuestionOrder] = useState<number>(1);
  const [tempOptions, setTempOptions] = useState<any[]>([]);
  const [optionData, setOptionData] = useState({ label: "", text: "", score: "", nextQuestionId: "", optionId: "" });

  const fetchQuestions = async () => {
    try {
      const res = await axios.get("http://localhost:4000/qAndA/getQuestions");
      setQuestions(res.data);
      console.log(res.data)
    } catch (err) {
      console.error("Failed to fetch questions:", err);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const addQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;
    try {
      await axios.post("http://localhost:4000/qAndA/createQuestion", {
        text: newQuestionText,
        order: Number(newQuestionOrder),
        options: tempOptions
      });
      setNewQuestionText("");
      setNewQuestionOrder(questions.length + 2);
      setTempOptions([]);
      setIsQuestionModalOpen(false);
      fetchQuestions();
    } catch (err) {
      console.error("Failed to add question:", err);
    }
  };

  const deleteQuestion = async (id: string) => {
    if (!confirm("Delete this question?")) return;
    try {
      await axios.delete(`http://localhost:4000/qAndA/deleteQuestion/${id}`);
      fetchQuestions();
    } catch (err) {
      console.error("Failed to delete question:", err);
    }
  };

  const openOptionModal = (question: any, option?: any) => {
    setSelectedQuestion(question);
    if (option) {
      setOptionData({ 
        label: option.label, 
        text: option.text, 
        score: option.score, 
        nextQuestionId: option.nextFlow?.nextQuestionId || "",
        optionId: option.id
      });
    } else {
      setOptionData({ label: "", text: "", score: "", nextQuestionId: "", optionId: "" });
    }
    setIsOptionModalOpen(true);
  };

  const handleSaveFlow = async (data: any) => {
    if (!data.nextQuestionId || !data.optionId) return;
    try {
      await axios.post("http://localhost:4000/qAndA/answerQuestion", {
        optionId: data.optionId,
        nextQuestionId: data.nextQuestionId,
      });
      setIsOptionModalOpen(false);
      fetchQuestions();
    } catch (err) {
      console.error("Failed to create answer flow:", err);
    }
  };

  const deleteOption = async (id: string) => {
    try {
      await axios.delete(`http://localhost:4000/options/${id}`);
      fetchQuestions();
    } catch (err) {
      console.error("Failed to delete option:", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-2">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Question Architect</h1>
            <p className="text-slate-500 font-medium">Design and structure your interactive questionnaire.</p>
          </div>
          <button
            onClick={() => setIsQuestionModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 active:scale-95 text-sm"
          >
            <Plus size={20} />
            New Question
          </button>
        </header>

        {/* Content Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {questions.length === 0 ? (
            <div className="md:col-span-2 py-32 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[3rem] bg-white dark:bg-slate-900/50">
              <HelpCircle className="mx-auto mb-6 text-slate-300" size={64} strokeWidth={1} />
              <h3 className="text-2xl font-bold text-slate-400">No questions found</h3>
              <p className="text-slate-500 mt-2">Start by creating your first architected question.</p>
            </div>
          ) : (
            questions.map((q, idx) => (
              <div
                key={q.id}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
              >
                {/* Question Header */}
                <div className="flex justify-between items-start gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-blue-50 text-blue-600 text-[10px] font-black border border-blue-100">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {q.text}
                    </h2>
                  </div>
                  <button
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl transition-all active:scale-90"
                    onClick={() => deleteQuestion(q.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                {/* Options List */}
                <div className="flex-1 space-y-3 mb-8">
                  {q.options?.map((o: any) => (
                    <div
                      key={o.id}
                      className="group/item flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900/50 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <span className="w-7 h-7 flex items-center justify-center rounded-lg bg-white dark:bg-slate-800 text-[10px] font-black text-slate-400 border border-slate-100 dark:border-slate-700">
                          {o.label}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{o.text}</p>
                           <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mt-0.5 flex flex-wrap gap-2 items-center">
                             Points: {o.score} 
                             {o.nextFlow?.nextQuestionId && (
                               <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800 flex items-center gap-1">
                                 <ArrowRight size={10} />
                                 <span className="truncate max-w-[150px]">
                                   Next: {questions.find(q => q.id === o.nextFlow.nextQuestionId)?.text || "Linked"}
                                 </span>
                               </span>
                             )}
                             <button 
                               onClick={() => openOptionModal(q, o)}
                               className="text-[10px] text-slate-400 hover:text-blue-500 font-black uppercase tracking-widest transition-colors flex items-center gap-1 ml-auto"
                             >
                               <Layers size={10} /> {o.nextFlow ? "Edit Flow" : "Set Flow"}
                             </button>
                           </p>
                        </div>
                      </div>
                      <button
                        className="p-2 opacity-0 group-hover/item:opacity-100 text-slate-400 hover:text-rose-600 transition-all"
                        onClick={() => deleteOption(o.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                  {(!q.options || q.options.length === 0) && (
                    <div className="flex flex-col items-center justify-center py-8 px-4 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900/30">
                      <Layout size={24} className="text-slate-300 mb-2" />
                      <p className="text-xs text-slate-400 font-medium italic">No options defined</p>
                    </div>
                  )}
                </div>

                {/* Footer Action */}
                <div className="pt-6 border-t border-slate-50 dark:border-slate-800 mt-auto flex justify-between items-center">
                  <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                    <Layers size={14} className="text-blue-500" />
                    {q.options?.length || 0} Options
                  </div>
                  <button
                    onClick={() => openOptionModal(q)}
                    className="group/add flex items-center gap-2 text-blue-600 text-[10px] font-black uppercase tracking-widest bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-xl border border-blue-100 dark:border-blue-900/30 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                  >
                    Add Option <ArrowRight size={14} className="group-hover/add:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* New Question Modal */}
      {isQuestionModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[40px] shadow-2xl border border-white/20 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="px-10 py-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">New Question</h2>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-0.5">Architect your questionnaire</p>
              </div>
              <button
                onClick={() => { setIsQuestionModalOpen(false); setNewQuestionText(""); setTempOptions([]); }}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 transition-colors"
              >
                <XCircle size={24} />
              </button>
            </div>

            <form onSubmit={addQuestion} className="p-10 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-4 gap-4">
                <div className="col-span-3 space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Question Content</label>
                  <textarea
                    required
                    placeholder="e.g. How often do you feel overwhelmed?"
                    rows={2}
                    value={newQuestionText}
                    onChange={(e) => setNewQuestionText(e.target.value)}
                    className="w-full px-6 py-4 rounded-3xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium dark:text-white resize-none"
                  />
                </div>
                <div className="col-span-1 space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Order</label>
                  <input
                    type="number"
                    value={newQuestionOrder}
                    onChange={(e) => setNewQuestionOrder(Number(e.target.value))}
                    className="w-full px-6 py-4 rounded-3xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium dark:text-white"
                  />
                </div>
              </div>

              {/* Options Section in New Question */}
              <div className="space-y-4">
                <div className="flex justify-between items-center px-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Options ({tempOptions.length})</label>
                  <button
                    type="button"
                    onClick={() => setTempOptions([...tempOptions, { label: String.fromCharCode(65 + tempOptions.length), text: "", score: "0" }])}
                    className="flex items-center gap-1 text-[10px] font-black text-blue-600 uppercase tracking-widest hover:bg-blue-50 dark:hover:bg-blue-900/20 px-3 py-1.5 rounded-lg transition-all"
                  >
                    <Plus size={14} /> Add Option
                  </button>
                </div>

                <div className="space-y-3">
                  {tempOptions.map((opt, index) => (
                    <div key={index} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-3">
                      <div className="flex gap-3">
                        <input
                          placeholder="Label (A, B...)"
                          value={opt.label}
                          onChange={(e) => {
                            const updated = [...tempOptions];
                            updated[index].label = e.target.value;
                            setTempOptions(updated);
                          }}
                          className="w-20 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold dark:text-white"
                        />
                        <input
                          placeholder="Option text..."
                          value={opt.text}
                          onChange={(e) => {
                            const updated = [...tempOptions];
                            updated[index].text = e.target.value;
                            setTempOptions(updated);
                          }}
                          className="flex-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium dark:text-white"
                        />
                        <input
                          type="number"
                          placeholder="Score"
                          value={opt.score}
                          onChange={(e) => {
                            const updated = [...tempOptions];
                            updated[index].score = e.target.value;
                            setTempOptions(updated);
                          }}
                          className="w-20 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold dark:text-white"
                        />
                        <button
                          type="button"
                          onClick={() => setTempOptions(tempOptions.filter((_, i) => i !== index))}
                          className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {tempOptions.length === 0 && (
                    <div className="text-center py-6 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">No options added yet</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-4 pt-8">
                <button
                  type="button"
                  onClick={() => { setIsQuestionModalOpen(false); setNewQuestionText(""); setTempOptions([]); }}
                  className="flex-1 px-8 py-4 rounded-3xl border border-slate-100 dark:border-slate-800 text-sm font-black text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all uppercase tracking-widest"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  className="flex-2 px-8 py-4 rounded-3xl bg-blue-600 text-white text-sm font-black shadow-2xl shadow-blue-500/40 hover:bg-blue-700 transition-all active:scale-95 uppercase tracking-widest"
                >
                  Create Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <OptionModal
        isOpen={isOptionModalOpen}
        onClose={() => setIsOptionModalOpen(false)}
        questionText={selectedQuestion?.text}
        questions={questions}
        onSave={handleSaveFlow}
        optionData={optionData}
        setOptionData={setOptionData}
      />
    </div>
  );
}
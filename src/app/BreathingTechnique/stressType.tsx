"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { Plus, Edit2, Trash2, Activity, Clock, XCircle, ChevronRight, Save, Thermometer } from "lucide-react";

type Technique = {
  id: string;
  _id?: string;
  name: string;
  description?: string;
  inhaleSec: number;
  holdSec: number;
  exhaleSec: number;
  stressLevel: string;
};

type Stress = {
  id: string;
  _id?: string;
  name: string;
  description: string;
  techniques?: Technique[];
};

export default function StressAdminPanel() {
  const [stressTypes, setStressTypes] = useState<Stress[]>([]);
  const [selectedStress, setSelectedStress] = useState<Stress | null>(null);
  const [isStressModalOpen, setIsStressModalOpen] = useState(false);
  const [isTechniqueModalOpen, setIsTechniqueModalOpen] = useState(false);

  const [editingStress, setEditingStress] = useState<Stress | null>(null);
  const [stressFormData, setStressFormData] = useState<Partial<Stress>>({
    name: "",
    description: "",
  });

  const [techniqueFormData, setTechniqueFormData] = useState<Partial<Technique>>({
    name: "",
    inhaleSec: 4,
    holdSec: 4,
    exhaleSec: 4,
    stressLevel: "Medium",
  });

  // Fetch Stress Types
  const fetchStress = async () => {
    try {
      const res = await axios.get("http://localhost:4000/breathing/getstress", {
        withCredentials: true,
      });

      const normalizedData = (res.data.data || res.data).map((item: any) => ({
        ...item,
        id: item._id || item.id,
        techniques: (item.techniques || []).map((t: any) => ({
          ...t,
          id: t._id || t.id
        }))
      }));

      setStressTypes(normalizedData);
    } catch (error: any) {
      console.log(error.response?.data?.message || "Error fetching stress types");
    }
  };

  useEffect(() => {
    fetchStress();
  }, []);

  const handleOpenStressModal = (stress: Stress | null = null) => {
    setEditingStress(stress);
    setStressFormData(stress || { name: "", description: "" });
    setIsStressModalOpen(true);
  };

  const handleStressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingStress) {
        // Update endpoint - assumed pattern from ActivitiesPage
        await axios.put(`http://localhost:4000/breathing/updatestress/${editingStress.id}`, stressFormData, {
          withCredentials: true
        });
      } else {
        await axios.post("http://localhost:4000/breathing/createstress", stressFormData, {
          withCredentials: true
        });
      }
      setIsStressModalOpen(false);
      fetchStress();
    } catch (error: any) {
      console.log(error.response?.data?.message || "Error saving stress type");
    }
  };

  const handleDeleteStress = async (id: string) => {
    if (!confirm("Delete this stress type?")) return;
    try {
      await axios.delete(`http://localhost:4000/breathing/deletestress/${id}`, {
        withCredentials: true
      });
      fetchStress();
    } catch (error: any) {
      console.log(error.response?.data?.message || "Error deleting stress type");
    }
  };

  const handleOpenTechniqueModal = (stress: Stress) => {
    setSelectedStress(stress);
    setTechniqueFormData({
      name: "",
      inhaleSec: 4,
      holdSec: 4,
      exhaleSec: 4,
      stressLevel: "Medium",
    });
    setIsTechniqueModalOpen(true);
  };

  const handleTechniqueSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStress) return;

    try {
      // Assuming techniques are added via a specific endpoint or by updating the stress object
      // Based on user feedback "I cannot give technique", I'll implement the adding logic.
      // If there's an addtechnique endpoint:
      await axios.post(`http://localhost:4000/breathing/addtechnique/${selectedStress.id}`, techniqueFormData, {
        withCredentials: true
      });

      setIsTechniqueModalOpen(false);
      fetchStress();
    } catch (error: any) {
      console.log(error.response?.data?.message || "Error adding technique");
      // Fallback: If no dedicated endpoint, maybe update the whole stress object?
      // For now, I'll stick with the dedicated endpoint assumption as it's cleaner.
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-8">
      <div className="max-w-6xl mx-auto space-y-10">

        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="space-y-1">
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Stress & Techniques</h1>
            <p className="text-slate-500 font-medium">Manage therapeutic breathing patterns for different stress levels.</p>
          </div>
          <button
            onClick={() => handleOpenStressModal()}
            className="flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black font-bold rounded-2xl hover:scale-105 transition-all shadow-lg active:scale-95"
          >
            <Plus size={20} />
            New Stress Type
          </button>
        </header>

        {/* Stress Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stressTypes.map((item) => (
            <div
              key={item.id}
              className={`group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col ${selectedStress?.id === item.id ? 'ring-2 ring-black dark:ring-white' : ''}`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl">
                  <Activity size={24} className="text-blue-500" />
                </div>
                <div className="flex gap-1">
                  <button onClick={() => handleOpenStressModal(item)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"><Edit2 size={16} /></button>
                  <button onClick={() => handleDeleteStress(item.id)} className="p-2 hover:bg-rose-50 dark:hover:bg-rose-900/30 hover:text-rose-600 rounded-xl transition-colors"><Trash2 size={16} /></button>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6 line-clamp-2">{item.description}</p>

              <div className="mt-auto pt-6 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <Clock size={14} className="text-emerald-500" />
                  {item.techniques?.length || 0} Techniques
                </div>
                <button
                  onClick={() => setSelectedStress(item)}
                  className="flex items-center gap-1 text-[10px] font-black text-blue-600 uppercase tracking-widest hover:translate-x-1 transition-transform"
                >
                  View <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Techniques Section */}
        {selectedStress && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-500 shadow-2xl">
            <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Techniques for <span className="text-blue-600">{selectedStress.name}</span>
                </h2>
                <p className="text-sm text-slate-500 font-medium mt-1">Configure specific breathing patterns for this stress type.</p>
              </div>
              <button
                onClick={() => handleOpenTechniqueModal(selectedStress)}
                className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-xs font-black rounded-xl hover:bg-blue-700 transition-all shadow-md active:scale-95 uppercase tracking-widest"
              >
                <Plus size={16} /> Add Technique
              </button>
            </div>

            <div className="p-8">
              {selectedStress.techniques?.length ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedStress.techniques.map((t) => (
                    <div key={t.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-blue-200 transition-all">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-bold text-slate-900 dark:text-white">{t.name}</h4>
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter ${t.stressLevel === 'High' ? 'bg-rose-100 text-rose-600' :
                            t.stressLevel === 'Hard' ? 'bg-rose-100 text-rose-600' :
                              t.stressLevel === 'Medium' ? 'bg-amber-100 text-amber-600' :
                                'bg-emerald-100 text-emerald-600'
                          }`}>
                          {t.stressLevel}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                        <div className="flex items-center gap-1.5"><Thermometer size={14} className="text-blue-500" /> {t.inhaleSec} IN</div>
                        <div className="flex items-center gap-1.5"><Clock size={14} className="text-amber-500" /> {t.holdSec} HOLD</div>
                        <div className="flex items-center gap-1.5"><Activity size={14} className="text-emerald-500" /> {t.exhaleSec} OUT</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl">
                  <Activity className="mx-auto mb-4 text-slate-200" size={48} />
                  <p className="text-slate-400 font-medium">No techniques found for this category.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Stress Modal */}
      {isStressModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2.5rem] shadow-2xl border border-white/20 overflow-hidden">
            <div className="px-10 py-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">{editingStress ? "Update" : "Create"} Stress Type</h2>
              <button onClick={() => setIsStressModalOpen(false)} className="text-slate-300 hover:text-slate-500 transition-colors"><XCircle size={28} /></button>
            </div>

            <form onSubmit={handleStressSubmit} className="p-10 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Category Name</label>
                <input
                  type="text" required placeholder="e.g. Work Anxiety" value={stressFormData.name}
                  onChange={(e) => setStressFormData({ ...stressFormData, name: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Description</label>
                <textarea
                  placeholder="Describe the context..." rows={3} value={stressFormData.description}
                  onChange={(e) => setStressFormData({ ...stressFormData, description: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsStressModalOpen(false)} className="flex-1 px-8 py-4 rounded-2xl border border-slate-100 text-xs font-black text-slate-400 hover:bg-slate-50 transition-all uppercase tracking-widest">Discard</button>
                <button type="submit" className="flex-2 px-8 py-4 rounded-2xl bg-black dark:bg-white text-white dark:text-black text-xs font-black shadow-xl hover:scale-[1.02] transition-all active:scale-95 uppercase tracking-widest flex items-center justify-center gap-2">
                  <Save size={18} /> Save Settings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Technique Modal */}
      {isTechniqueModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2.5rem] shadow-2xl border border-white/20 overflow-hidden">
            <div className="px-10 py-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">Add Technique</h2>
                <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest mt-1">For {selectedStress?.name}</p>
              </div>
              <button onClick={() => setIsTechniqueModalOpen(false)} className="text-slate-300 hover:text-slate-500 transition-colors"><XCircle size={28} /></button>
            </div>

            <form onSubmit={handleTechniqueSubmit} className="p-10 space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Technique Name</label>
                <input
                  type="text" required placeholder="e.g. 4-4-4 Box Breathing" value={techniqueFormData.name}
                  onChange={(e) => setTechniqueFormData({ ...techniqueFormData, name: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 dark:bg-slate-800 outline-none transition-all font-medium"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 text-center block">Inhale (s)</label>
                  <input
                    type="number" required value={techniqueFormData.inhaleSec}
                    onChange={(e) => setTechniqueFormData({ ...techniqueFormData, inhaleSec: parseInt(e.target.value) })}
                    className="w-full px-4 py-4 rounded-2xl border border-slate-100 bg-slate-50 dark:bg-slate-800 text-center font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 text-center block">Hold (s)</label>
                  <input
                    type="number" required value={techniqueFormData.holdSec}
                    onChange={(e) => setTechniqueFormData({ ...techniqueFormData, holdSec: parseInt(e.target.value) })}
                    className="w-full px-4 py-4 rounded-2xl border border-slate-100 bg-slate-50 dark:bg-slate-800 text-center font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 text-center block">Exhale (s)</label>
                  <input
                    type="number" required value={techniqueFormData.exhaleSec}
                    onChange={(e) => setTechniqueFormData({ ...techniqueFormData, exhaleSec: parseInt(e.target.value) })}
                    className="w-full px-4 py-4 rounded-2xl border border-slate-100 bg-slate-50 dark:bg-slate-800 text-center font-bold"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Intensity / Difficulty</label>
                <select
                  value={techniqueFormData.stressLevel}
                  onChange={(e) => setTechniqueFormData({ ...techniqueFormData, stressLevel: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 dark:bg-slate-800 appearance-none font-bold"
                >
                  <option value="Low">Low Intensity</option>
                  <option value="Medium">Moderate Intensity</option>
                  <option value="High">High Intensity</option>
                </select>
              </div>

              <div className="flex gap-4 pt-6">
                <button type="button" onClick={() => setIsTechniqueModalOpen(false)} className="flex-1 px-8 py-4 rounded-2xl border border-slate-100 text-xs font-black text-slate-400 hover:bg-slate-50 transition-all uppercase tracking-widest">Cancel</button>
                <button type="submit" className="flex-2 px-8 py-4 rounded-2xl bg-blue-600 text-white text-xs font-black shadow-xl hover:bg-blue-700 transition-all active:scale-95 uppercase tracking-widest">Apply Technique</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
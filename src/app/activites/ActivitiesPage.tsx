"use client";

import React, { useEffect, useState } from "react";
import { Plus, XCircle, Clock, Activity as ActivityIcon, Edit2, Trash2 } from "lucide-react";
import axios from "axios";

export type Activity = {
  id: string;
  _id?: string;
  title: string;
  description: string;
  type: string;
  defaultDurationMin: number;
  difficulty: "Easy" | "Medium" | "Hard";
  isActive: boolean;
};

const INITIAL_ACTIVITIES: Activity[] = [
  {
    id: "1",
    title: "Guided Meditation",
    description: "A 15-minute mindfulness session to reduce anxiety and improve focus.",
    type: "Mindfulness",
    defaultDurationMin: 15,
    difficulty: "Easy",
    isActive: true
  },
  {
    id: "2",
    title: "Cognitive Reframing",
    description: "Identify and challenge negative thought patterns through written exercise.",
    type: "CBT",
    defaultDurationMin: 30,
    difficulty: "Medium",
    isActive: true
  }
];

export default function ActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>(INITIAL_ACTIVITIES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  const [formData, setFormData] = useState<Partial<Activity>>({});

  const handleOpenModal = (activity: Activity | null = null) => {
    setEditingActivity(activity);
    setFormData(activity || {
      title: "",
      description: "",
      type: "",
      defaultDurationMin: 15,
      difficulty: "Easy"
    });
    setIsModalOpen(true);
  };



  const handleDelete = (id: string) => {
    if (confirm("Delete this activity?")) {
      setActivities(activities.filter(a => a.id !== id));
    }
  };

  const handleToggleActive = (id: string) => {
    setActivities(activities.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a));
  };

  const handlechanges = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? parseInt(value) || 0 : value
    }));
  }
  const handleCreateActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/activity/activityCreate", formData, {
        withCredentials: true
      });
      const newActivity = res.data.data || res.data;
      if (newActivity._id) newActivity.id = newActivity._id;
      setActivities([...activities, newActivity]);
      setIsModalOpen(false);
    } catch (error: any) {
      console.log(error.response?.data?.message);
    }
  }

  const handleUpdateActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = editingActivity?.id;
    console.log(id);
    try {
      const res = await axios.put(`http://localhost:4000/activity/updateactivity/${id}`, formData, {
        withCredentials: true
      });
      const updatedActivity = res.data.data || res.data;
      if (updatedActivity._id) updatedActivity.id = updatedActivity._id;
      setActivities(activities.map(a => (a._id === id || a.id === id) ? updatedActivity : a));
      setIsModalOpen(false);
    } catch (error: any) {
      console.log(error.response?.data?.message);
    }
  }

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await axios.get("http://localhost:4000/activity/getactivites", {
          withCredentials: true
        });
        const normalizedData = res.data.data?.map((a: any) => ({
          ...a,
          id: a._id || a.id
        })) || [];
        setActivities(normalizedData);
        console.log("Fetched and normalized data:", normalizedData);
      } catch (error: any) {
        console.log(error.response?.data?.message);
      }
    }
    fetchActivities();
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-2">
      <div className="max-w-6xl mx-auto space-y-10">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Activities</h1>
            <p className="text-slate-500 font-medium">Manage and organize your therapeutic templates.</p>
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 active:scale-95"
          >
            <Plus size={20} />
            New Activity
          </button>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((a) => (
            <div key={a.id} className={`group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 ${!a.isActive ? 'grayscale opacity-60' : ''}`}>
              <div className="flex justify-between items-start mb-6">
                <span className={`px-3 py-1 rounded-xl text-[10px] font-black tracking-widest uppercase ${a.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                  a.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-rose-50 text-rose-600 border border-rose-100'
                  }`}>
                  {a.difficulty}
                </span>
                <div className="flex gap-2">
                  <button onClick={() => handleOpenModal(a)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"><Edit2 size={14} /></button>
                  <button onClick={() => handleDelete(a.id)} className="p-2 hover:bg-rose-50 dark:hover:bg-rose-900/30 hover:text-rose-600 rounded-xl transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{a.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-8 line-clamp-3">{a.description}</p>

              <div className="flex items-center justify-between pt-6 border-t border-slate-50 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400">
                    <Clock size={14} className="text-blue-500" />
                    {a.defaultDurationMin || 0}M
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400">
                    <ActivityIcon size={14} />
                    {a.type?.toUpperCase() || "N/A"}
                  </div>
                </div>
                <button
                  onClick={() => handleToggleActive(a.id)}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-black transition-all ${a.isActive ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"}`}
                >
                  {a.isActive ? "ACTIVE" : "HIDDEN"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[40px] shadow-2xl border border-white/20 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="px-10 py-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
              <h2 className="text-2xl font-black text-slate-900">{editingActivity ? "Update" : "Create"} Activity</h2>
              <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-50 text-slate-400 transition-colors"><XCircle size={24} /></button>
            </div>

            <form onSubmit={editingActivity ? handleUpdateActivity : handleCreateActivity} className="p-10 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Activity Name</label>
                <input
                  type="text" required placeholder="Session Title" value={formData.title}
                  onChange={handlechanges}
                  name="title"
                  className="w-full px-6 py-4 rounded-3xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Description</label>
                <textarea
                  placeholder="Tell the patient what to do..." rows={3} value={formData.description}
                  onChange={handlechanges}
                  name="description"
                  className="w-full px-6 py-4 rounded-3xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Category</label>
                  <input
                    type="text" required placeholder="e.g. CBT" value={formData.type}
                    onChange={handlechanges}
                    name="type"
                    className="w-full px-6 py-4 rounded-3xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Mins</label>
                  <input
                    type="number" value={formData.defaultDurationMin}
                    onChange={handlechanges}
                    name="defaultDurationMin"
                    className="w-full px-6 py-4 rounded-3xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Difficulty</label>
                <select
                  value={formData.difficulty}
                  onChange={handlechanges}
                  name="difficulty"
                  className="w-full px-6 py-4 rounded-3xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium appearance-none"
                >
                  <option value="Easy">Beginner</option>
                  <option value="Medium">Intermediate</option>
                  <option value="Hard">Advanced</option>
                </select>
              </div>

              <div className="flex gap-4 pt-8">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-8 py-4 rounded-3xl border border-slate-100 text-sm font-black text-slate-400 hover:bg-slate-50 transition-all uppercase tracking-widest">Discard</button>
                <button type="submit" className="flex-2 px-8 py-4 rounded-3xl bg-blue-600 text-white text-sm font-black shadow-2xl shadow-blue-500/40 hover:bg-blue-700 transition-all active:scale-95 uppercase tracking-widest">Save Activity</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { Plus, XCircle, FileText, Edit2, Trash2 } from "lucide-react";
import axios from "axios";

export type JournalEntry = {
  id?: number | string;
  _id?: string;
  userId: number | string;
  title: string;
  content: string;
  picture?: string;
  createdAt?: string;
  user?: any;
};

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);
  const [formData, setFormData] = useState<Partial<JournalEntry>>({});

  const API_BASE_URL = "http://localhost:4000/journal"; // Ensure this matches your backend route prefix

  const handleOpenModal = (entry: JournalEntry | null = null) => {
    setEditingEntry(entry);
    setFormData(entry || {
      userId: "",
      title: "",
      content: "",
      picture: ""
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number | string) => {
    if (confirm("Delete this journal entry?")) {
      try {
        await axios.delete(`${API_BASE_URL}/${id}`, { withCredentials: true });
        setEntries(entries.filter((e) => e.id !== id && e._id !== id));
      } catch (error: any) {
        console.error(error?.response?.data || error.message);
      }
    }
  };

  const handleChanges = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? parseInt(value) || 0 : value
    }));
  };

  const handleCreateEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        userId: Number(formData.userId)
      };
      
      const res = await axios.post(`${API_BASE_URL}`, payload, {
        withCredentials: true
      });
      const newEntry = res.data.data || res.data;
      if (newEntry._id && !newEntry.id) newEntry.id = newEntry._id;
      setEntries([newEntry, ...entries]);
      setIsModalOpen(false);
    } catch (error: any) {
      console.log(error.response?.data?.message || error.message);
    }
  };

  const handleUpdateEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = editingEntry?.id || editingEntry?._id;
    try {
      const res = await axios.put(`${API_BASE_URL}/${id}`, formData, {
        withCredentials: true
      });
      const updatedEntry = res.data.data || res.data;
      if (updatedEntry._id && !updatedEntry.id) updatedEntry.id = updatedEntry._id;
      
      setEntries(entries.map((a) => (a.id === id || a._id === id ? updatedEntry : a)));
      setIsModalOpen(false);
    } catch (error: any) {
      console.log(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}`, {
          withCredentials: true
        });
        const fetchedData = res.data.data || res.data;
        const normalizedData = Array.isArray(fetchedData) ? fetchedData.map((a: any) => ({
          ...a,
          id: a.id || a._id
        })) : [];
        setEntries(normalizedData);
      } catch (error: any) {
        console.log(error.response?.data?.message || error.message);
      }
    };
    fetchEntries();
  }, [API_BASE_URL]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-2">
      <div className="max-w-6xl mx-auto space-y-10">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Journal Entries</h1>
            <p className="text-slate-500 font-medium">Manage user journal entries.</p>
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 active:scale-95"
          >
            <Plus size={20} />
            New Entry
          </button>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {entries.map((entry) => (
            <div key={entry.id} className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="flex justify-between items-start mb-6">
                <span className="px-3 py-1 rounded-xl text-[10px] font-black tracking-widest uppercase bg-indigo-50 text-indigo-600 border border-indigo-100">
                  User ID: {entry.userId}
                </span>
                <div className="flex gap-2">
                  <button onClick={() => handleOpenModal(entry)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors text-slate-500"><Edit2 size={14} /></button>
                  <button onClick={() => handleDelete(entry.id as number)} className="p-2 hover:bg-rose-50 dark:hover:bg-rose-900/30 hover:text-rose-600 rounded-xl transition-colors text-slate-500"><Trash2 size={14} /></button>
                </div>
              </div>

              {entry.picture && (
                <div className="mb-4 h-32 w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                  <img src={entry.picture} alt="Journal" className="object-cover w-full h-full" />
                </div>
              )}

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{entry.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6 line-clamp-3">{entry.content}</p>

              <div className="flex items-center justify-between pt-6 border-t border-slate-50 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400">
                    <FileText size={14} className="text-blue-500" />
                    TEXT
                  </div>
                  {entry.createdAt && (
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400">
                      {new Date(entry.createdAt).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {entries.length === 0 && (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-400">
              <FileText size={48} className="mb-4 opacity-20" />
              <p>No journal entries found</p>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[40px] shadow-2xl border border-white/20 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="px-10 py-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
              <h2 className="text-2xl font-black text-slate-900">{editingEntry ? "Update" : "Create"} Entry</h2>
              <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-50 text-slate-400 transition-colors"><XCircle size={24} /></button>
            </div>

            <form onSubmit={editingEntry ? handleUpdateEntry : handleCreateEntry} className="p-10 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Title</label>
                  <input
                    type="text" placeholder="Entry Title" value={formData.title || ""}
                    onChange={handleChanges}
                    name="title"
                    className="w-full px-6 py-4 rounded-3xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">User ID *</label>
                  <input
                    type="number" required placeholder="User ID" value={formData.userId || ""}
                    onChange={handleChanges}
                    name="userId"
                    className="w-full px-6 py-4 rounded-3xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Picture URL</label>
                  <input
                    type="text" placeholder="https://..." value={formData.picture || ""}
                    onChange={handleChanges}
                    name="picture"
                    className="w-full px-6 py-4 rounded-3xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Content *</label>
                <textarea
                  placeholder="Journal content..." rows={4} required value={formData.content || ""}
                  onChange={handleChanges}
                  name="content"
                  className="w-full px-6 py-4 rounded-3xl border border-slate-100 bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium resize-none"
                />
              </div>

              <div className="flex gap-4 pt-8">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-8 py-4 rounded-3xl border border-slate-100 text-sm font-black text-slate-400 hover:bg-slate-50 transition-all uppercase tracking-widest">Cancel</button>
                <button type="submit" className="flex-2 px-8 py-4 rounded-3xl bg-blue-600 text-white text-sm font-black shadow-2xl shadow-blue-500/40 hover:bg-blue-700 transition-all active:scale-95 uppercase tracking-widest">Save Entry</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

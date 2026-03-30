"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, Plus } from "lucide-react";

export default function PrescriptionPage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [newQuestionText, setNewQuestionText] = useState("");
  const [optionInputs, setOptionInputs] = useState<any>({});

  const fetchQuestions = async () => {
    try {
      const res = await axios.get("http://localhost:4000/questions");
      setQuestions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const addQuestion = async () => {
    if (!newQuestionText.trim()) return;
    await axios.post("http://localhost:4000/questions", { text: newQuestionText });
    setNewQuestionText("");
    fetchQuestions();
  };

  const deleteQuestion = async (id: string) => {
    if (!confirm("Delete this question?")) return;
    await axios.delete(`http://localhost:4000/questions/${id}`);
    fetchQuestions();
  };

  const handleOptionChange = (qId: string, field: string, value: string) => {
    setOptionInputs((prev: any) => ({
      ...prev,
      [qId]: {
        ...prev[qId],
        [field]: value,
      },
    }));
  };

  const addOption = async (qId: string) => {
    const option = optionInputs[qId];
    if (!option?.label || !option?.text) return;

    await axios.post("http://localhost:4000/options", {
      ...option,
      questionId: qId,
    });

    setOptionInputs((prev: any) => ({
      ...prev,
      [qId]: { label: "", text: "", score: "" },
    }));

    fetchQuestions();
  };

  const deleteOption = async (id: string) => {
    await axios.delete(`http://localhost:4000/options/${id}`);
    fetchQuestions();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-slate-800 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center tracking-wide">Admin Dashboard</h1>

        {/* Add Question */}
        <div className="bg-white/10 border border-white/20 backdrop-blur-xl p-5 rounded-2xl shadow-xl mb-10">
          <h2 className="text-lg mb-3 font-semibold">Add New Question</h2>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Type your question here..."
              className="flex-1 p-3 rounded-xl bg-white/20 focus:ring-2 focus:ring-blue-400 outline-none"
              value={newQuestionText}
              onChange={(e) => setNewQuestionText(e.target.value)}
            />
            <button
              className="bg-blue-500 hover:bg-blue-600 px-6 rounded-xl flex items-center gap-2 font-medium"
              onClick={addQuestion}
            >
              <Plus size={18} /> Add
            </button>
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-8">
          {questions.map((q) => (
            <div
              key={q.id}
              className="bg-white/10 border border-white/20 backdrop-blur-xl p-6 rounded-2xl shadow-xl hover:shadow-2xl transition"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">{q.text}</h2>
                <button
                  className="text-red-400 hover:text-red-600"
                  onClick={() => deleteQuestion(q.id)}
                >
                  <Trash2 size={20} />
                </button>
              </div>

              {/* Options List */}
              <div className="grid md:grid-cols-2 gap-3">
                {q.options.map((o: any) => (
                  <div
                    key={o.id}
                    className="flex justify-between items-center bg-white/5 border border-white/10 p-3 rounded-xl"
                  >
                    <div>
                      <p className="font-medium">{o.label}: {o.text}</p>
                      <p className="text-sm text-gray-300">Score: {o.score}</p>
                    </div>
                    <button
                      className="text-red-400 hover:text-red-600"
                      onClick={() => deleteOption(o.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Option Form */}
              <div className="mt-6 border-t border-white/10 pt-4">
                <h3 className="text-sm mb-3 text-gray-300">Add Option</h3>

                <div className="grid md:grid-cols-4 gap-3">
                  <input
                    type="text"
                    placeholder="Label (A/B)"
                    className="p-2 rounded-lg bg-white/20 outline-none"
                    value={optionInputs[q.id]?.label || ""}
                    onChange={(e) => handleOptionChange(q.id, "label", e.target.value)}
                  />

                  <input
                    type="text"
                    placeholder="Option text"
                    className="p-2 rounded-lg bg-white/20 outline-none col-span-2"
                    value={optionInputs[q.id]?.text || ""}
                    onChange={(e) => handleOptionChange(q.id, "text", e.target.value)}
                  />

                  <input
                    type="number"
                    placeholder="Score"
                    className="p-2 rounded-lg bg-white/20 outline-none"
                    value={optionInputs[q.id]?.score || ""}
                    onChange={(e) => handleOptionChange(q.id, "score", e.target.value)}
                  />
                </div>

                <button
                  className="mt-3 bg-green-500 hover:bg-green-600 px-5 py-2 rounded-lg font-medium"
                  onClick={() => addOption(q.id)}
                >
                  Add Option
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
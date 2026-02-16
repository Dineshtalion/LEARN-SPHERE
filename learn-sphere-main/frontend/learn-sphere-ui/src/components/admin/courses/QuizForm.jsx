// components/admin/courses/QuizForm.jsx
import React, { useState, useEffect } from "react";
import { courseApi } from "../../../api/courseApi";

export default function QuizForm({
  courseId,
  existingQuiz = null,
  onSave,
  onCancel,
  onClose,
}) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    timeLimit: 30,
    passingScore: 70,
    questions: [],
  });
  const [currentQuestion, setCurrentQuestion] = useState({
    question: "",
    options: ["", "", "", ""],
    correctAnswer: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (existingQuiz && Object.keys(existingQuiz).length > 0) {
      setForm({
        title: existingQuiz.title || "",
        description: existingQuiz.description || "",
        timeLimit: existingQuiz.timeLimit || 30,
        passingScore: existingQuiz.passingScore || 70,
        questions:
          typeof existingQuiz.questions === "string"
            ? JSON.parse(existingQuiz.questions)
            : existingQuiz.questions || [],
      });
    }
  }, [existingQuiz]);

  const validateForm = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Quiz title is required";
    if (form.timeLimit < 1 || form.timeLimit > 300)
      newErrors.timeLimit = "Time limit must be between 1 and 300 minutes";
    if (form.passingScore < 0 || form.passingScore > 100)
      newErrors.passingScore = "Passing score must be between 0 and 100";
    if (form.questions.length === 0)
      newErrors.questions = "Add at least one question";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddQuestion = () => {
    if (!currentQuestion.question.trim()) {
      setError("Question text is required");
      return;
    }
    if (currentQuestion.options.some((opt) => !opt.trim())) {
      setError("All options must be filled");
      return;
    }
    if (!currentQuestion.correctAnswer) {
      setError("Please select a correct answer");
      return;
    }

    setForm((prev) => ({
      ...prev,
      questions: [
        ...prev.questions,
        { ...currentQuestion, options: currentQuestion.options.map((o) => o) },
      ],
    }));
    setCurrentQuestion({
      question: "",
      options: ["", "", "", ""],
      correctAnswer: "",
    });
    setError(null);
  };

  const handleRemoveQuestion = (idx) => {
    setForm((prev) => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setError(null);
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        timeLimit: parseInt(form.timeLimit),
        passingScore: parseInt(form.passingScore),
        questions: JSON.stringify(form.questions),
        courseId: parseInt(courseId),
      };

      if (existingQuiz?.id) {
        await courseApi.updateQuiz(existingQuiz.id, payload);
      } else {
        await courseApi.createQuiz(payload);
      }

      if (onSave) onSave();
      if (onClose) onClose();
    } catch (err) {
      console.error("Error saving quiz:", err);
      setError(err.message || "Failed to save quiz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[100vh] overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700 bg-slate-900/80">
          <h2 className="text-2xl font-bold text-white">
            {existingQuiz?.id ? "Edit Quiz" : "Create Quiz"}
          </h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-red-600/20 hover:text-red-400 rounded-md transition text-slate-400"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-900 space-y-6">
          {error && (
            <div className="bg-red-600/20 border border-red-500/50 rounded-lg p-3 text-red-200 text-sm">
              {error}
            </div>
          )}

          {/* Title and Description */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-2">
                Quiz Title *
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) =>
                  setForm((p) => ({ ...p, title: e.target.value }))
                }
                placeholder="e.g., Chapter 1 Quiz"
                className="w-full rounded-lg px-3 py-2 bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500"
              />
              {errors.title && (
                <p className="text-red-400 text-xs mt-1">{errors.title}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-2">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                placeholder="Brief description of this quiz"
                className="w-full rounded-lg px-3 py-2 bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 h-20 resize-none"
              />
            </div>

            {/* Time Limit and Passing Score */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-2">
                  Time Limit (minutes) *
                </label>
                <input
                  type="number"
                  min="1"
                  max="300"
                  value={form.timeLimit}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      timeLimit: parseInt(e.target.value) || 30,
                    }))
                  }
                  className="w-full rounded-lg px-3 py-2 bg-slate-800 border border-slate-700 text-slate-100"
                />
                {errors.timeLimit && (
                  <p className="text-red-400 text-xs mt-1">{errors.timeLimit}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-2">
                  Passing Score (%) *
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={form.passingScore}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      passingScore: parseInt(e.target.value) || 70,
                    }))
                  }
                  className="w-full rounded-lg px-3 py-2 bg-slate-800 border border-slate-700 text-slate-100"
                />
                {errors.passingScore && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.passingScore}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Questions List */}
          {form.questions.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-100 mb-4">
                Questions ({form.questions.length})
              </h3>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {form.questions.map((q, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-800 p-4 rounded-lg border border-slate-700"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-slate-100">
                          Q{idx + 1}: {q.question}
                        </p>
                        <div className="mt-2 space-y-1 text-xs text-slate-300">
                          {q.options.map((opt, optIdx) => (
                            <p
                              key={optIdx}
                              className={`ml-3 ${
                                opt === q.correctAnswer
                                  ? "text-green-400 font-semibold"
                                  : ""
                              }`}
                            >
                              {optIdx + 1}. {opt}
                              {opt === q.correctAnswer && " ✓"}
                            </p>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveQuestion(idx)}
                        className="px-2 py-1 text-xs bg-red-600/20 text-red-400 rounded hover:bg-red-600/40"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add Question Form */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-slate-100 mb-4">
              Add Question
            </h4>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Question Text *
                </label>
                <input
                  type="text"
                  value={currentQuestion.question}
                  onChange={(e) =>
                    setCurrentQuestion((p) => ({
                      ...p,
                      question: e.target.value,
                    }))
                  }
                  placeholder="Enter the question"
                  className="w-full rounded-md px-3 py-2 bg-slate-700 border border-slate-600 text-slate-100 placeholder-slate-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Options *
                </label>
                <div className="space-y-2">
                  {currentQuestion.options.map((opt, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <span className="text-xs text-slate-400">{idx + 1}.</span>
                      <input
                        type="text"
                        value={opt}
                        onChange={(e) => {
                          const newOptions = [...currentQuestion.options];
                          newOptions[idx] = e.target.value;
                          setCurrentQuestion((p) => ({
                            ...p,
                            options: newOptions,
                          }));
                        }}
                        placeholder={`Option ${idx + 1}`}
                        className="flex-1 rounded-md px-3 py-2 bg-slate-700 border border-slate-600 text-slate-100 placeholder-slate-500 text-sm"
                      />
                      <input
                        type="radio"
                        name="correctAnswer"
                        value={opt}
                        checked={currentQuestion.correctAnswer === opt}
                        onChange={(e) =>
                          setCurrentQuestion((p) => ({
                            ...p,
                            correctAnswer: e.target.value,
                          }))
                        }
                        className="cursor-pointer"
                        title="Mark as correct answer"
                      />
                      <span className="text-xs text-slate-400">Correct</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleAddQuestion}
                className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition"
              >
                Add Question
              </button>
            </div>
          </div>

          {errors.questions && (
            <p className="text-red-400 text-xs">{errors.questions}</p>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-700 p-6 flex gap-3 justify-end bg-slate-900/80">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-slate-600 text-slate-200 hover:bg-slate-700 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Quiz"}
          </button>
        </div>
      </div>
    </div>
  );
}

// components/admin/courses/CourseEditModal.jsx
import React, { useState, useEffect } from "react";
import { courseApi } from "../../../api/courseApi";
import CourseForm from "./CourseForm";
import AssessmentForm from "./AssessmentForm";
import QuizForm from "./QuizForm";

export default function CourseEditModal({
  course,
  onClose,
  onSave,
  categoryOptions,
}) {
  const [activeTab, setActiveTab] = useState("details");
  const [formData, setFormData] = useState(course || {});
  const [assessments, setAssessments] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showAssessmentForm, setShowAssessmentForm] = useState(false);
  const [showQuizForm, setShowQuizForm] = useState(false);
  const [editingAssessment, setEditingAssessment] = useState(null);
  const [editingQuiz, setEditingQuiz] = useState(null);
  const [canSave, setCanSave] = useState(false);
  const titleRef = React.useRef(null);

  // Fetch assessments and quizzes when course loads
  useEffect(() => {
    if (course?.id) {
      fetchAssessmentsAndQuizzes();
    }
  }, [course?.id]);

  const fetchAssessmentsAndQuizzes = async () => {
    setLoading(true);
    try {
      const [assessmentData, quizzesData] = await Promise.all([
        courseApi.getAssessmentsByCourse(course.id),
        courseApi.getQuizzesByCourse(course.id),
      ]);
      setAssessments(assessmentData || []);
      setQuizzes(quizzesData || []);
    } catch (err) {
      console.error("Error fetching assessments/quizzes:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (newForm) => {
    setFormData(newForm);
    setCanSave(newForm.title?.trim() && newForm.slug?.trim());
  };

  const handleSaveCourse = async () => {
    try {
      await courseApi.update(course.id, formData);
      if (onSave) onSave();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteAssessment = async (assessmentId) => {
    if (!window.confirm("Delete this assessment?")) return;
    try {
      await courseApi.deleteAssessment(assessmentId);
      setAssessments((prev) =>
        prev.filter((a) => a.id !== assessmentId)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteQuiz = async (quizId) => {
    if (!window.confirm("Delete this quiz?")) return;
    try {
      await courseApi.deleteQuiz(quizId);
      setQuizzes((prev) => prev.filter((q) => q.id !== quizId));
    } catch (err) {
      setError(err.message);
    }
  };

  const parseQuestions = (questionsString) => {
    if (!questionsString) return [];
    try {
      return typeof questionsString === "string"
        ? JSON.parse(questionsString)
        : questionsString;
    } catch {
      return [];
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full max-h-[100vh] overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700 bg-slate-900/80">
          <div>
            <h2 className="text-2xl font-bold text-white">Edit Course</h2>
            <p className="text-sm text-slate-400 mt-1">{course?.title}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-red-600/20 hover:text-red-400 rounded-md transition text-slate-400"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-slate-800 border-b border-slate-700 overflow-x-auto p-2 gap-2">
          <button
            onClick={() => setActiveTab("details")}
            className={`px-6 py-3 text-sm font-semibold whitespace-nowrap rounded-lg transition ${
              activeTab === "details"
                ? "bg-blue-600 text-white"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            Course Details
          </button>
          <button
            onClick={() => setActiveTab("assessment")}
            className={`px-6 py-3 text-sm font-semibold whitespace-nowrap rounded-lg transition flex items-center gap-2 ${
              activeTab === "assessment"
                ? "bg-indigo-600 text-white"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            Assessment
            {assessments.length > 0 && (
              <span className="bg-green-600 text-white text-xs px-2 py-0.5 rounded">
                ✓
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("quizzes")}
            className={`px-6 py-3 text-sm font-semibold whitespace-nowrap rounded-lg transition flex items-center gap-2 ${
              activeTab === "quizzes"
                ? "bg-indigo-600 text-white"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            Quizzes
            {quizzes.length > 0 && (
              <span className="bg-green-600 text-white text-xs px-2 py-0.5 rounded">
                {quizzes.length}
              </span>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-900">
          {error && (
            <div className="mb-4 bg-red-600/20 border border-red-500/50 rounded-lg p-3 text-red-200 text-sm">
              {error}
            </div>
          )}

          {activeTab === "details" && (
            <CourseForm
              form={formData}
              setForm={handleFormChange}
              errors={{}}
              editing={course?.id ? "edit" : "new"}
              onSave={handleSaveCourse}
              onCancel={onClose}
              categoryOptions={categoryOptions}
              canSave={canSave}
              titleRef={titleRef}
            />
          )}

          {activeTab === "assessment" && (
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-12">
                  <p className="text-slate-400">Loading assessment...</p>
                </div>
              ) : assessments.length > 0 ? (
                <>
                  {assessments.map((assessment, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-800 border border-slate-700 rounded-lg p-6"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-slate-100">
                            {assessment.title}
                          </h3>
                          {assessment.description && (
                            <p className="text-sm text-slate-400 mt-1">
                              {assessment.description}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingAssessment(assessment);
                              setShowAssessmentForm(true);
                            }}
                            className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteAssessment(assessment.id)}
                            className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="bg-slate-700 p-3 rounded-lg">
                          <p className="text-xs text-slate-400">Questions</p>
                          <p className="text-lg font-semibold text-blue-400">
                            {parseQuestions(assessment.questions).length}
                          </p>
                        </div>
                        <div className="bg-slate-700 p-3 rounded-lg">
                          <p className="text-xs text-slate-400">Created</p>
                          <p className="text-sm text-slate-100">
                            {new Date(assessment.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="bg-slate-700 p-3 rounded-lg">
                          <p className="text-xs text-slate-400">Updated</p>
                          <p className="text-sm text-slate-100">
                            {new Date(assessment.updatedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      {(() => {
                        const questions = parseQuestions(assessment.questions);
                        return (
                          questions.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-slate-700">
                              <p className="text-sm font-semibold text-slate-200 mb-3">
                                Questions Preview
                              </p>
                              <div className="space-y-2 max-h-32 overflow-y-auto">
                                {questions.slice(0, 3).map((q, qIdx) => (
                                  <div
                                    key={qIdx}
                                    className="text-xs text-slate-300 bg-slate-700/50 p-2 rounded"
                                  >
                                    <p className="font-semibold">
                                      {qIdx + 1}. {q.question}
                                    </p>
                                  </div>
                                ))}
                                {questions.length > 3 && (
                                  <p className="text-xs text-slate-500">
                                    +{questions.length - 3} more questions
                                  </p>
                                )}
                              </div>
                            </div>
                          )
                        );
                      })()}
                    </div>
                  ))}

                  <button
                    onClick={() => {
                      setEditingAssessment(null);
                      setShowAssessmentForm(true);
                    }}
                    className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
                  >
                    Add New Assessment
                  </button>
                </>
              ) : (
                <div className="text-center py-12">
                  <p className="text-slate-400 text-lg mb-4">
                    No assessment created yet
                  </p>
                  <button
                    onClick={() => {
                      setEditingAssessment(null);
                      setShowAssessmentForm(true);
                    }}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
                  >
                    Create Assessment
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "quizzes" && (
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-12">
                  <p className="text-slate-400">Loading quizzes...</p>
                </div>
              ) : quizzes.length > 0 ? (
                <>
                  {quizzes.map((quiz, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-800 border border-slate-700 rounded-lg p-6"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-slate-100">
                            {quiz.title}
                          </h3>
                          {quiz.description && (
                            <p className="text-sm text-slate-400 mt-1">
                              {quiz.description}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingQuiz(quiz);
                              setShowQuizForm(true);
                            }}
                            className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteQuiz(quiz.id)}
                            className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4 mb-4">
                        <div className="bg-slate-700 p-3 rounded-lg">
                          <p className="text-xs text-slate-400">Questions</p>
                          <p className="text-lg font-semibold text-blue-400">
                            {parseQuestions(quiz.questions).length}
                          </p>
                        </div>
                        <div className="bg-slate-700 p-3 rounded-lg">
                          <p className="text-xs text-slate-400">Time Limit</p>
                          <p className="text-lg font-semibold text-slate-100">
                            {quiz.timeLimit}m
                          </p>
                        </div>
                        <div className="bg-slate-700 p-3 rounded-lg">
                          <p className="text-xs text-slate-400">Pass Score</p>
                          <p className="text-lg font-semibold text-slate-100">
                            {quiz.passingScore}%
                          </p>
                        </div>
                        <div className="bg-slate-700 p-3 rounded-lg">
                          <p className="text-xs text-slate-400">Updated</p>
                          <p className="text-sm text-slate-100">
                            {new Date(quiz.updatedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      {(() => {
                        const questions = parseQuestions(quiz.questions);
                        return (
                          questions.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-slate-700">
                              <p className="text-sm font-semibold text-slate-200 mb-3">
                                Questions Preview
                              </p>
                              <div className="space-y-2 max-h-32 overflow-y-auto">
                                {questions.slice(0, 3).map((q, qIdx) => (
                                  <div
                                    key={qIdx}
                                    className="text-xs text-slate-300 bg-slate-700/50 p-2 rounded"
                                  >
                                    <p className="font-semibold">
                                      {qIdx + 1}. {q.question}
                                    </p>
                                  </div>
                                ))}
                                {questions.length > 3 && (
                                  <p className="text-xs text-slate-500">
                                    +{questions.length - 3} more questions
                                  </p>
                                )}
                              </div>
                            </div>
                          )
                        );
                      })()}
                    </div>
                  ))}

                  <button
                    onClick={() => {
                      setEditingQuiz(null);
                      setShowQuizForm(true);
                    }}
                    className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
                  >
                    Add New Quiz
                  </button>
                </>
              ) : (
                <div className="text-center py-12">
                  <p className="text-slate-400 text-lg mb-4">
                    No quizzes created yet
                  </p>
                  <button
                    onClick={() => {
                      setEditingQuiz(null);
                      setShowQuizForm(true);
                    }}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
                  >
                    Create Quiz
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-700 p-6 flex justify-end gap-3 bg-slate-900/80">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg border border-slate-600 text-slate-200 hover:bg-slate-700 transition font-semibold"
          >
            Close
          </button>
        </div>

        {/* Assessment Form Modal */}
        {showAssessmentForm && (
          <AssessmentForm
            courseId={course?.id}
            existingAssessment={editingAssessment}
            onSave={() => {
              setShowAssessmentForm(false);
              fetchAssessmentsAndQuizzes();
            }}
            onCancel={() => {
              setShowAssessmentForm(false);
              setEditingAssessment(null);
            }}
            onClose={() => {
              setShowAssessmentForm(false);
              setEditingAssessment(null);
            }}
          />
        )}

        {/* Quiz Form Modal */}
        {showQuizForm && (
          <QuizForm
            courseId={course?.id}
            existingQuiz={editingQuiz}
            onSave={() => {
              setShowQuizForm(false);
              fetchAssessmentsAndQuizzes();
            }}
            onCancel={() => {
              setShowQuizForm(false);
              setEditingQuiz(null);
            }}
            onClose={() => {
              setShowQuizForm(false);
              setEditingQuiz(null);
            }}
          />
        )}
      </div>
    </div>
  );
}

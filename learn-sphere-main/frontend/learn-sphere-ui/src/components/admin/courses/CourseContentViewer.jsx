// components/admin/courses/CourseContentViewer.jsx
import React, { useEffect, useState } from "react";
import { courseApi } from "../../../api/courseApi";

// Simple display component - shows assessment and quiz info without editing

export default function CourseContentViewer({ course, onClose }) {
  const [activeTab, setActiveTab] = React.useState("details");
  const [assessment, setAssessment] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch assessments and quizzes when course changes
  useEffect(() => {
    if (!course || !course.id) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch assessments
        const assessmentData = await courseApi.getAssessmentsByCourse(course.id);
        console.log("Assessments fetched:", assessmentData);
        setAssessment(assessmentData && assessmentData.length > 0 ? assessmentData[0] : null);

        // Fetch quizzes
        const quizzesData = await courseApi.getQuizzesByCourse(course.id);
        console.log("Quizzes fetched:", quizzesData);
        setQuizzes(quizzesData || []);
      } catch (err) {
        console.error("Error fetching course content:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [course?.id]);

  if (!course) return null;

  // Helper function to parse questions JSON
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
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[100vh] overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700 bg-slate-900/80">
          <div>
            <h2 className="text-2xl font-bold text-white">{course.title}</h2>
            <p className="text-sm text-slate-300 mt-1">{course.summary}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-red-600/20 hover:text-red-400 rounded-md transition text-slate-400"
            title="Close"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-slate-800 border-b border-slate-700 overflow-x-auto p-2">
          <button
            onClick={() => setActiveTab("details")}
            className={`px-6 py-3 text-sm font-semibold whitespace-nowrap transition-none ${
              activeTab === "details"
                ? "text-blue-400 border-b-2 border-blue-500 bg-slate-800"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            Course Details
          </button>
          <button
            onClick={() => setActiveTab("assessment")}
            className={`px-6 py-3 text-sm font-semibold whitespace-nowrap transition-none ${
              activeTab === "assessment"
                ? "text-blue-400 border-b-2 border-blue-500 bg-slate-800"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            Assessment
          </button>
          <button
            onClick={() => setActiveTab("quizzes")}
            className={`px-6 py-3 text-sm font-semibold whitespace-nowrap transition-none ${
              activeTab === "quizzes"
                ? "text-blue-400 border-b-2 border-blue-500 bg-slate-800"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            Quizzes
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-900">
          {activeTab === "details" && (
            <div className="space-y-6">
              {/* Course Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400 uppercase tracking-wide">
                    Level
                  </p>
                  <p className="text-lg font-semibold mt-1 capitalize text-slate-100">
                    {course.level}
                  </p>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400 uppercase tracking-wide">
                    Duration
                  </p>
                  <p className="text-lg font-semibold mt-1 text-slate-100">
                    {course.duration}
                  </p>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400 uppercase tracking-wide">
                    Status
                  </p>
                  <p
                    className={`text-lg font-semibold mt-1 capitalize ${
                      course.status === "published"
                        ? "text-green-400"
                        : course.status === "draft"
                          ? "text-yellow-400"
                          : "text-gray-400"
                    }`}
                  >
                    {course.status}
                  </p>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400 uppercase tracking-wide">
                    Price
                  </p>
                  <p className="text-lg font-semibold mt-1 text-slate-100">
                    {course.price === 0 ? "Free" : `$${course.price}`}
                  </p>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400 uppercase tracking-wide">
                    Students
                  </p>
                  <p className="text-lg font-semibold mt-1 text-slate-100">
                    {course.students}
                  </p>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400 uppercase tracking-wide">
                    Slug
                  </p>
                  <p className="text-sm font-mono mt-1 truncate text-slate-100">
                    {course.slug}
                  </p>
                </div>
              </div>

              {/* Categories */}
              {course.categories && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wide mb-3">
                    Categories
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {(typeof course.categories === "string"
                      ? course.categories.split(",").map(c => c.trim())
                      : course.categories
                    ).map((cat, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-600 border border-blue-500 rounded-full text-sm text-blue-100"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Thumbnail */}
              {course.thumbnail && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wide mb-3">
                    Thumbnail
                  </h3>
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full max-h-48 object-cover rounded-lg border border-slate-700"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                </div>
              )}

              {/* Description */}
              <div>
                <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wide mb-3">
                  Description
                </h3>
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 text-sm text-slate-200 whitespace-pre-wrap font-mono text-xs max-h-48 overflow-y-auto">
                  {course.description || "No description provided"}
                </div>
              </div>
            </div>
          )}

          {activeTab === "assessment" && (
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-12">
                  <p className="text-slate-400">Loading assessment...</p>
                </div>
              ) : assessment && Object.keys(assessment).length > 0 ? (
                <>
                  <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <p className="text-sm text-slate-400 uppercase tracking-wide">
                      Assessment Title
                    </p>
                    <p className="text-lg font-semibold mt-1 text-slate-100">
                      {assessment.title || "Untitled Assessment"}
                    </p>
                  </div>

                  {assessment.description && (
                    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                      <p className="text-sm text-slate-400 uppercase tracking-wide mb-2">
                        Description
                      </p>
                      <p className="text-sm text-slate-200">
                        {assessment.description}
                      </p>
                    </div>
                  )}

                  {(() => {
                    const questions = parseQuestions(assessment.questions);
                    const qCount = questions?.length || 0;
                    return (
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                          <p className="text-sm text-slate-400 uppercase tracking-wide">Questions</p>
                          <p className="text-lg font-semibold mt-1 text-slate-100">{qCount}</p>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                          <p className="text-sm text-slate-400 uppercase tracking-wide">Time Limit</p>
                          <p className="text-lg font-semibold mt-1 text-slate-100">{assessment.timeLimit ?? assessment.time ?? 'N/A'} mins</p>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                          <p className="text-sm text-slate-400 uppercase tracking-wide">Passing Score</p>
                          <p className="text-lg font-semibold mt-1 text-slate-100">{assessment.passingScore ?? assessment.minScore ?? 'N/A'}%</p>
                        </div>
                      </div>
                    );
                  })()}
                </>
              ) : (
                <div className="text-center py-12">
                  <p className="text-slate-400 text-lg">
                    No assessment created yet
                  </p>
                  <p className="text-slate-500 text-sm mt-1">
                    Create an assessment in the edit view
                  </p>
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
              ) : quizzes && quizzes.length > 0 ? (
                <div className="space-y-4">
                  {quizzes.map((quiz, quizIdx) => (
                    <div key={quizIdx} className="border border-slate-700 rounded-lg p-4 bg-slate-800/50">
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                          <p className="text-sm text-slate-400 uppercase tracking-wide">
                            Quiz Title
                          </p>
                          <p className="text-lg font-semibold mt-1 text-slate-100">
                            {quiz.title}
                          </p>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                          <p className="text-sm text-slate-400 uppercase tracking-wide">
                            Time Limit
                          </p>
                          <p className="text-lg font-semibold mt-1 text-slate-100">
                            {quiz.timeLimit} mins
                          </p>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                          <p className="text-sm text-slate-400 uppercase tracking-wide">
                            Passing Score
                          </p>
                          <p className="text-lg font-semibold mt-1 text-slate-100">
                            {quiz.passingScore}%
                          </p>
                        </div>
                      </div>

                      {quiz.description && (
                        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 mb-4">
                          <p className="text-sm text-slate-400 uppercase tracking-wide mb-2">
                            Description
                          </p>
                          <p className="text-sm text-slate-200">
                            {quiz.description}
                          </p>
                        </div>
                      )}

                      {(() => {
                        const questions = parseQuestions(quiz.questions);
                        const qCount = questions?.length || 0;
                        return (
                          <div className="grid grid-cols-3 gap-4">
                            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                              <p className="text-sm text-slate-400 uppercase tracking-wide">Questions</p>
                              <p className="text-lg font-semibold mt-1 text-slate-100">{qCount}</p>
                            </div>
                            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                              <p className="text-sm text-slate-400 uppercase tracking-wide">Time Limit</p>
                              <p className="text-lg font-semibold mt-1 text-slate-100">{quiz.timeLimit ?? 'N/A'} mins</p>
                            </div>
                            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                              <p className="text-sm text-slate-400 uppercase tracking-wide">Passing Score</p>
                              <p className="text-lg font-semibold mt-1 text-slate-100">{quiz.passingScore ?? 'N/A'}%</p>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-slate-400 text-lg">
                    No quizzes created yet
                  </p>
                  <p className="text-slate-500 text-sm mt-1">
                    Create quizzes in the edit view
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-[var(--border)] p-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

import { http } from "./http";

const BASE_URL = "courses";

export const courseApi = {
  // Fetch all courses (public)
  getAll: async () => {
    try {
      const res = await http.get(BASE_URL);
      return res.data;
    } catch (e) {
      console.error("Failed to fetch courses", e);
      throw e;
    }
  },

  // Fetch single course by ID (public)
  getById: async (id) => {
    try {
      const res = await http.get(`${BASE_URL}/${id}`);
      return res.data;
    } catch (e) {
      console.error(`Failed to fetch course ${id}`, e);
      throw e;
    }
  },

  // Create course (admin/instructor only)
  // Validates: title, slug, summary (required)
  // Returns 201 Created or throws error (403 if not admin, 400 if validation fails)
  create: async (payload) => {
    // Client-side validation
    if (!payload.title || !payload.title.trim()) {
      throw new Error("Title is required");
    }
    if (!payload.slug || !payload.slug.trim()) {
      throw new Error("Slug is required");
    }
    if (!payload.summary || !payload.summary.trim()) {
      throw new Error("Summary is required");
    }

    try {
      const res = await http.post(BASE_URL, payload);
      return res.data;
    } catch (err) {
      // Handle specific error responses from backend
      if (err.response?.status === 403) {
        throw new Error("You must be an admin to create courses");
      }
      if (err.response?.status === 400) {
        throw new Error(err.response.data?.error || "Invalid course data");
      }
      if (err.response?.status === 401) {
        throw new Error("Unauthorized. Please login as admin.");
      }
      throw new Error(err.response?.data?.error || "Failed to create course");
    }
  },

  // Update course (admin only)
  update: async (id, payload) => {
    try {
      const res = await http.put(`${BASE_URL}/${id}`, payload);
      return res.data;
    } catch (err) {
      if (err.response?.status === 403) {
        throw new Error("Only admins can update courses");
      }
      if (err.response?.status === 404) {
        throw new Error("Course not found");
      }
      throw new Error(err.response?.data?.error || "Failed to update course");
    }
  },

  // Delete course (admin only)
  delete: async (id) => {
    try {
      await http.delete(`${BASE_URL}/${id}`);
      return true;
    } catch (err) {
      if (err.response?.status === 403) {
        throw new Error("Only admins can delete courses");
      }
      if (err.response?.status === 404) {
        throw new Error("Course not found");
      }
      throw new Error(err.response?.data?.error || "Failed to delete course");
    }
  },

  // ==================== ASSESSMENT METHODS ====================

  // Get all assessments for a course
  getAssessmentsByCourse: async (courseId) => {
    try {
      const res = await http.get(`${BASE_URL}/${courseId}/assessments`);
      return res.data;
    } catch (e) {
      console.error(`Failed to fetch assessments for course ${courseId}`, e);
      throw e;
    }
  },

  // Get specific assessment by ID
  getAssessmentById: async (id) => {
    try {
      const res = await http.get(`${BASE_URL}/assessment/${id}`);
      return res.data;
    } catch (e) {
      console.error(`Failed to fetch assessment ${id}`, e);
      throw e;
    }
  },

  // Create assessment (admin only)
  createAssessment: async (payload) => {
    if (!payload.title || !payload.title.trim()) {
      throw new Error("Assessment title is required");
    }
    try {
      const res = await http.post(`${BASE_URL}/assessment`, payload);
      return res.data;
    } catch (err) {
      if (err.response?.status === 403) {
        throw new Error("Only admins can create assessments");
      }
      throw new Error(err.response?.data?.error || "Failed to create assessment");
    }
  },

  // Update assessment (admin only)
  updateAssessment: async (id, payload) => {
    try {
      const res = await http.put(`${BASE_URL}/assessment/${id}`, payload);
      return res.data;
    } catch (err) {
      if (err.response?.status === 403) {
        throw new Error("Only admins can update assessments");
      }
      if (err.response?.status === 404) {
        throw new Error("Assessment not found");
      }
      throw new Error(err.response?.data?.error || "Failed to update assessment");
    }
  },

  // Delete assessment (admin only)
  deleteAssessment: async (id) => {
    try {
      await http.delete(`${BASE_URL}/assessment/${id}`);
      return true;
    } catch (err) {
      if (err.response?.status === 403) {
        throw new Error("Only admins can delete assessments");
      }
      if (err.response?.status === 404) {
        throw new Error("Assessment not found");
      }
      throw new Error(err.response?.data?.error || "Failed to delete assessment");
    }
  },

  // ==================== QUIZ METHODS ====================

  // Get all quizzes for a course
  getQuizzesByCourse: async (courseId) => {
    try {
      const res = await http.get(`${BASE_URL}/${courseId}/quizzes`);
      return res.data;
    } catch (e) {
      console.error(`Failed to fetch quizzes for course ${courseId}`, e);
      throw e;
    }
  },

  // Get specific quiz by ID
  getQuizById: async (id) => {
    try {
      const res = await http.get(`${BASE_URL}/quiz/${id}`);
      return res.data;
    } catch (e) {
      console.error(`Failed to fetch quiz ${id}`, e);
      throw e;
    }
  },

  // Create quiz (admin only)
  createQuiz: async (payload) => {
    if (!payload.title || !payload.title.trim()) {
      throw new Error("Quiz title is required");
    }
    try {
      const res = await http.post(`${BASE_URL}/quiz`, payload);
      return res.data;
    } catch (err) {
      if (err.response?.status === 403) {
        throw new Error("Only admins can create quizzes");
      }
      throw new Error(err.response?.data?.error || "Failed to create quiz");
    }
  },

  // Update quiz (admin only)
  updateQuiz: async (id, payload) => {
    try {
      const res = await http.put(`${BASE_URL}/quiz/${id}`, payload);
      return res.data;
    } catch (err) {
      if (err.response?.status === 403) {
        throw new Error("Only admins can update quizzes");
      }
      if (err.response?.status === 404) {
        throw new Error("Quiz not found");
      }
      throw new Error(err.response?.data?.error || "Failed to update quiz");
    }
  },

  // Delete quiz (admin only)
  deleteQuiz: async (id) => {
    try {
      await http.delete(`${BASE_URL}/quiz/${id}`);
      return true;
    } catch (err) {
      if (err.response?.status === 403) {
        throw new Error("Only admins can delete quizzes");
      }
      if (err.response?.status === 404) {
        throw new Error("Quiz not found");
      }
      throw new Error(err.response?.data?.error || "Failed to delete quiz");
    }
  },
};

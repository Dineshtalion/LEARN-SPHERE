# Assessment & Quiz Management for Published Courses

## Overview

This document outlines the new features for managing assessments and quizzes for published courses in the LearnSphere platform.

## Key Features Implemented

### 1. **Course Editing with Assessment & Quiz Management**

When you click "Edit" on a **published course**, you now get access to:

- **Course Details Tab**: Edit course information
- **Assessment Tab**: Create, edit, or delete assessments for the course
- **Quizzes Tab**: Create, edit, or delete quizzes for the course

### 2. **CourseEditModal Component**

**Location**: `components/admin/courses/CourseEditModal.jsx`

This modal appears when you edit a published course and provides:

- Three main tabs: Details, Assessment, Quizzes
- Display of existing assessments/quizzes with preview
- Inline forms for creating/editing assessments and quizzes
- Quick summary of assessment/quiz metadata (questions count, time limit, passing score)

### 3. **AssessmentForm Component**

**Location**: `components/admin/courses/AssessmentForm.jsx`

Features:

- Create new assessments or edit existing ones
- Add multiple questions with 4 options each
- Set correct answer for each question
- Validate all required fields
- Save directly to database with course association

**Form Fields**:

- Title (required)
- Description
- Questions (at least 1 required)
  - Question text
  - 4 multiple choice options
  - Mark correct answer

### 4. **QuizForm Component**

**Location**: `components/admin/courses/QuizForm.jsx`

Features:

- Create new quizzes or edit existing ones
- Configure time limit (1-300 minutes)
- Set passing score (0-100%)
- Add multiple questions with options
- Same question structure as assessments

**Form Fields**:

- Title (required)
- Description
- Time Limit (1-300 minutes, default: 30)
- Passing Score (0-100%, default: 70)
- Questions (at least 1 required)

### 5. **Enhanced CourseContentViewer**

**Location**: `components/admin/courses/CourseContentViewer.jsx`

Updates:

- Shows assessment/quiz status badges in tabs
- Displays quick summary of assessments and quizzes in Course Details tab
- Shows:
  - Number of questions in assessment
  - Number of quizzes
  - Time limit for each quiz
  - Passing score for each quiz
  - Question count for each quiz

### 6. **Updated CourseCardMenu**

**Location**: `components/admin/courses/CourseCardMenu.jsx`

Changes:

- For **published courses**: "📚 Edit Assessments & Quizzes"
- For **draft/new courses**: "✎ Edit Course"
- Provides context-aware options based on course status

## Workflow

### Creating a Course with Assessments & Quizzes

1. **Click "Create Course"** in Course Management
2. **Fill in Course Details**:
   - Title, slug, summary, description
   - Duration, level, categories
   - Thumbnail, status (choose "published")
3. **Click "Next: Setup Assessment"**
4. **Add Assessment**:
   - Enter title and description
   - Add questions with multiple choice options
   - Mark correct answers
5. **Move to Quizzes Tab**
6. **Add Quiz(zes)**:
   - Enter title and description
   - Set time limit and passing score
   - Add questions
7. **Click "Finalize & Publish Everything"**

### Editing a Published Course

1. **In Course Management, find your published course**
2. **Click the menu (⋮) and select "📚 Edit Assessments & Quizzes"**
3. **CourseEditModal opens with tabs**:
   - **Details Tab**: Edit course information and save
   - **Assessment Tab**:
     - View existing assessment
     - Click "Edit" to modify
     - Click "Delete" to remove
     - Click "Add New Assessment" to create
   - **Quizzes Tab**:
     - View all quizzes
     - Edit, delete, or add new ones

### Quick View of Course Content

1. **Click on a course card** (not the menu) to open `CourseContentViewer`
2. **View tabs**:
   - **Course Details**: Shows summary of assessments/quizzes
   - **Assessment**: Full assessment details and questions
   - **Quizzes**: All quizzes with metadata and questions
3. **Status Badges**: Shows ✓ if assessment exists and ✓ with count for quizzes

## Data Flow

```
CourseEditModal
├── Assessment Tab
│   ├── Fetch assessments via courseApi.getAssessmentsByCourse(courseId)
│   ├── Show existing assessments with summary
│   └── AssessmentForm (for create/edit)
│       └── Save via courseApi.createAssessment() or updateAssessment()
├── Quizzes Tab
│   ├── Fetch quizzes via courseApi.getQuizzesByCourse(courseId)
│   ├── Show existing quizzes with summary
│   └── QuizForm (for create/edit)
│       └── Save via courseApi.createQuiz() or updateQuiz()
└── Details Tab
    └── Save course changes via courseApi.update()
```

## API Endpoints Used

### Assessment Endpoints

- `GET /api/courses/{courseId}/assessments` - Get all assessments for course
- `GET /api/courses/assessment/{id}` - Get specific assessment
- `POST /api/courses/assessment` - Create assessment
- `PUT /api/courses/assessment/{id}` - Update assessment
- `DELETE /api/courses/assessment/{id}` - Delete assessment

### Quiz Endpoints

- `GET /api/courses/{courseId}/quizzes` - Get all quizzes for course
- `GET /api/courses/quiz/{id}` - Get specific quiz
- `POST /api/courses/quiz` - Create quiz
- `PUT /api/courses/quiz/{id}` - Update quiz
- `DELETE /api/courses/quiz/{id}` - Delete quiz

## Component Structure

```
CourseEditModal
├── Tabs: Details | Assessment | Quizzes
├── Details Tab
│   └── CourseForm (existing component)
├── Assessment Tab
│   ├── List of existing assessments
│   └── AssessmentForm (modal for create/edit)
└── Quizzes Tab
    ├── List of existing quizzes
    └── QuizForm (modal for create/edit)
```

## Key Points

1. **Course-Assessment Association**: All assessments/quizzes are linked to courses via `courseId`
2. **Unique IDs**: Each course has a unique ID that's used to fetch and create associated content
3. **Published vs Draft**: Edit behavior differs based on course status
4. **Data Retrieval**: Assessments/quizzes are automatically fetched when CourseEditModal opens
5. **Validation**: Forms validate required fields before saving
6. **Real-time Updates**: Changes are persisted immediately to database
7. **Questions Format**: Questions are stored as JSON strings in database

## Files Modified/Created

### New Files

- `components/admin/courses/AssessmentForm.jsx`
- `components/admin/courses/QuizForm.jsx`
- `components/admin/courses/CourseEditModal.jsx`

### Modified Files

- `components/admin/courses/CourseContentViewer.jsx` - Added metadata display
- `components/admin/courses/CourseCardMenu.jsx` - Context-aware menu options
- `pages/admin/CoursesAdmin.jsx` - Added CourseEditModal integration

### Frontend API (No changes needed)

- All assessment/quiz methods already available in `api/courseApi.js`

## Backend Requirements

The backend must provide:

1. Endpoints for assessment CRUD operations
2. Endpoints for quiz CRUD operations
3. Database tables: Assessments, Quizzes (already created)
4. DTO mappings for assessment/quiz (already created)
5. Repository pattern implementation (already implemented)

## Testing Checklist

- [ ] Create a new course and publish it
- [ ] Click edit menu on published course and select "Edit Assessments & Quizzes"
- [ ] Create an assessment with multiple questions
- [ ] Edit the assessment and modify questions
- [ ] Delete a question and save
- [ ] Create multiple quizzes with different time limits and passing scores
- [ ] View course details and see assessment/quiz summary
- [ ] Delete an assessment or quiz
- [ ] Verify data persists after page refresh

## Future Enhancements

- Bulk import/export for questions (CSV/JSON)
- Question bank / question reusability
- Question types beyond multiple choice
- Question shuffle/randomization options
- Analytics on quiz performance
- Detailed question statistics

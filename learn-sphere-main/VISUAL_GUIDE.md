# Assessment & Quiz Management - Visual Guide

## 1. Course Management Interface

### Published Course Card

```
┌─────────────────────────────┐
│   [Thumbnail Image]         │
├─────────────────────────────┤
│ My Advanced Course    ⋮     │ ← Menu for edit
│ ✓ published                 │
│ Learn advanced concepts      │
│ Level: Advanced             │
│ Duration: 8 weeks           │
│ Categories: Web Dev, Design │
└─────────────────────────────┘
```

### Menu Options

**Draft/New Course**: "✎ Edit Course"
**Published Course**: "📚 Edit Assessments & Quizzes"

---

## 2. Published Course Edit Modal

```
╔═════════════════════════════════════════════════════════╗
║ ✕ Edit Course                                           ║
║ My Advanced Course                                      ║
╠═════════════════════════════════════════════════════════╠
║ [Course Details] [Assessment ✓] [Quizzes ✓3]           ║
╠═════════════════════════════════════════════════════════╣
║                                                         ║
║  ASSESSMENT TAB VIEW:                                   ║
║  ┌─────────────────────────────────────────────────┐   ║
║  │ Assessment: Chapter 1 Review           [Edit]   │   ║
║  │ Description: Quick check on concepts   [Delete] │   ║
║  │                                                 │   ║
║  │ Questions: 5 | Created: Feb 15, 2026 | Updated  │   ║
║  │                                                 │   ║
║  │ Questions Preview:                              │   ║
║  │ • What is a variable?                          │   ║
║  │ • How do functions work?                       │   ║
║  │ +3 more questions                              │   ║
║  └─────────────────────────────────────────────────┘   ║
║                                                         ║
║  [Add New Assessment]                                   ║
║                                                         ║
╠═════════════════════════════════════════════════════════╣
║                                                 [Close]  ║
╚═════════════════════════════════════════════════════════╝
```

---

## 3. Assessment Creation/Edit Form

```
╔═════════════════════════════════════════════════════════╗
║ ✕ Create Assessment                                     ║
╠═════════════════════════════════════════════════════════╠
║                                                         ║
║ Assessment Title *                                      ║
║ [Chapter 1 Basics                                    ]  ║
║                                                         ║
║ Description                                             ║
║ [Quick assessment to check understanding of basics  ]  ║
║                                                         ║
║ Questions (2)                                           ║
║ ┌─────────────────────────────────────────────────┐   ║
║ │ Q1: What is JavaScript?                 [Remove]│   ║
║ │     1. Programming language  ← Selected as correct   ║
║ │     2. A type of coffee                         │   ║
║ │     3. A type of style                          │   ║
║ │     4. A database system                        │   ║
║ └─────────────────────────────────────────────────┘   ║
║                                                         ║
║ Add Question                                            ║
║ ┌─────────────────────────────────────────────────┐   ║
║ │ Question Text *                                 │   ║
║ │ [What is a variable?                         ]  │   ║
║ │                                                 │   ║
║ │ Options *                                      │   ║
║ │ 1. [A container for data              ] ◉ Correct  ║
║ │ 2. [A function name                   ] ◯        │   ║
║ │ 3. [A loop statement                  ] ◯        │   ║
║ │ 4. [A type of array                   ] ◯        │   ║
║ │                                                 │   ║
║ │ [Add Question]                                  │   ║
║ └─────────────────────────────────────────────────┘   ║
║                                                         ║
╠═════════════════════════════════════════════════════════╣
║                                [Cancel] [Save Assessment]║
╚═════════════════════════════════════════════════════════╝
```

---

## 4. Quiz Creation/Edit Form

```
╔═════════════════════════════════════════════════════════╗
║ ✕ Create Quiz                                           ║
╠═════════════════════════════════════════════════════════╠
║                                                         ║
║ Quiz Title *                                            ║
║ [Chapter 1 Quiz                                     ]   ║
║                                                         ║
║ Description                                             ║
║ [Test your knowledge on chapter 1 concepts         ]   ║
║                                                         ║
║ Time Limit (minutes) *     Passing Score (%) *         ║
║ [30                    ]    [70                  ]     ║
║                                                         ║
║ Questions (3)                                           ║
║ ┌─────────────────────────────────────────────────┐   ║
║ │ Q1: What is HTML?                       [Remove]│   ║
║ │     1. HyperText Markup Language  ✓               │   ║
║ │     2. High Text Management Language            │   ║
║ │     3. Home Tool Markup Language                │   ║
║ │     4. HTML Tool Machine Language               │   ║
║ └─────────────────────────────────────────────────┘   ║
║                                                         ║
║ Add Question                                            ║
║ ┌─────────────────────────────────────────────────┐   ║
║ │ Question Text *                                 │   ║
║ │ [Which tag is used for paragraphs?           ]  │   ║
║ │                                                 │   ║
║ │ Options *                                      │   ║
║ │ 1. [<p>                               ] ◉ Correct  ║
║ │ 2. [<paragraph>                       ] ◯        │   ║
║ │ 3. [<par>                             ] ◯        │   ║
║ │ 4. [<text>                            ] ◯        │   ║
║ │                                                 │   ║
║ │ [Add Question]                                  │   ║
║ └─────────────────────────────────────────────────┘   ║
║                                                         ║
╠═════════════════════════════════════════════════════════╣
║                                [Cancel] [Save Quiz]     ║
╚═════════════════════════════════════════════════════════╝
```

---

## 5. Course Content Viewer (View Only)

```
╔═════════════════════════════════════════════════════════╗
║ ✕ My Advanced Course                                    ║
║ Learn advanced concepts                                 ║
╠═════════════════════════════════════════════════════════╠
║ [Course Details] [Assessment] [Quizzes]                ║
╠═════════════════════════════════════════════════════════╣
║                                                         ║
║ COURSE DETAILS TAB:                                     ║
║                                                         ║
║ ┌──────────┐ ┌──────────┐ ┌──────────┐                 ║
║ │ Level    │ │ Duration │ │ Status   │                 ║
║ │ Advanced │ │ 8 weeks  │ │ Published│                 ║
║ └──────────┘ └──────────┘ └──────────┘                 ║
║                                                         ║
║ Categories:                                             ║
║ [Web Development] [Design] [Advanced]                  ║
║                                                         ║
║ 📚 ASSESSMENT & QUIZ SUMMARY                           ║
║ ┌───────────────────────────────────────────────┐      ║
║ │ 📝 Assessment              ❓ Quizzes (2)     │      ║
║ │ Title: Chapter 1 Review    Quiz 1: Basics    │      ║
║ │ Questions: 5               ⏱️ 30m ✓ 70%      │      ║
║ │                            📋 5Q              │      ║
║ │                                              │      ║
║ │                            Quiz 2: Advanced  │      ║
║ │                            ⏱️ 45m ✓ 80%      │      ║
║ │                            📋 8Q              │      ║
║ └───────────────────────────────────────────────┘      ║
║                                                         ║
╠═════════════════════════════════════════════════════════╣
║                                                 [Close]  ║
╚═════════════════════════════════════════════════════════╝
```

---

## 6. Assessment Tab (View Only)

```
╔═════════════════════════════════════════════════════════╗
║ ASSESSMENT TAB:                                         ║
║                                                         ║
║ ┌─────────────────────────────────────────────────┐   ║
║ │ Assessment Title                                │   ║
║ │ Chapter 1 Assessment                            │   ║
║ │                                                 │   ║
║ │ Description                                     │   ║
║ │ Quick check on chapter 1 concepts               │   ║
║ │                                                 │   ║
║ │ 📝 Questions (5)                                │   ║
║ │ ┌─────────────────────────────────────────────┐│   ║
║ │ │Q1: What is a variable?                     ││   ║
║ │ │    • A container for storing data       ✓  ││   ║
║ │ │    • A function name                       ││   ║
║ │ │    • A loop statement                      ││   ║
║ │ │    • A type of array                       ││   ║
║ │ │                                            ││   ║
║ │ │Q2: Which keyword is used to declare...    ││   ║
║ │ │    • const                             ✓  ││   ║
║ │ │    • define                                ││   ║
║ │ │    • set                                   ││   ║
║ │ │    • declare                               ││   ║
║ │ │                                            ││   ║
║ │ │... (3 more questions)                      ││   ║
║ │ └─────────────────────────────────────────────┘│   ║
║ └─────────────────────────────────────────────────┘   ║
║                                                         ║
╚═════════════════════════════════════════════════════════╝
```

---

## 7. Quizzes Tab (View Only)

```
╔═════════════════════════════════════════════════════════╗
║ QUIZZES TAB:                                            ║
║                                                         ║
║ ┌─────────────────────────────────────────────────┐   ║
║ │ Quiz 1: JavaScript Basics                       │   ║
║ │ Test your knowledge on JS basics                │   ║
║ │                                                 │   ║
║ │ ┌──────────────┐ ┌──────────────┐ ┌─────────┐ │   ║
║ │ │ Questions: 5 │ │ Time Limit: 30m         │   ║
║ │ │               │ │ Pass Score: 70%         │   ║
║ │ │ Updated:     │ │                         │   ║
║ │ │ Feb 15, 2026 │ │                         │   ║
║ │ └──────────────┘ └──────────────┘ └─────────┘ │   ║
║ │                                                 │   ║
║ │ Questions Preview:                              │   ║
║ │ • What is JavaScript?                          │   ║
║ │ • How do you declare a variable?               │   ║
║ │ +3 more questions                              │   ║
║ └─────────────────────────────────────────────────┘   ║
║                                                         ║
║ ┌─────────────────────────────────────────────────┐   ║
║ │ Quiz 2: Advanced JavaScript                     │   ║
║ │ Test advanced JS concepts                       │   ║
║ │                                                 │   ║
║ │ ┌──────────────┐ ┌──────────────┐ ┌─────────┐ │   ║
║ │ │ Questions: 8 │ │ Time Limit: 45m         │   ║
║ │ │               │ │ Pass Score: 80%         │   ║
║ │ │ Updated:     │ │                         │   ║
║ │ │ Feb 14, 2026 │ │                         │   ║
║ │ └──────────────┘ └──────────────┘ └─────────┘ │   ║
║ │                                                 │   ║
║ │ Questions Preview:                              │   ║
║ │ • What are closures?                           │   ║
║ │ • Explain the event loop                       │   ║
║ │ +6 more questions                              │   ║
║ └─────────────────────────────────────────────────┘   ║
║                                                         ║
╚═════════════════════════════════════════════════════════╝
```

---

## Complete Workflow Diagram

```
USER FLOW:
┌─────────────────────────────────────────┐
│ Course Management Dashboard             │
│ [Published Course Card]                 │
└────────────┬────────────────────────────┘
             │
      ┌──────┴─────────┐
      │                │
      ▼                ▼
  [Click Card]    [Click Menu ⋮]
  View Content    Edit Options
  (CourseContent│ ├─ Published:
   Viewer)      │ │  "Edit Assessments"
                │ └─ Draft:
                │    "Edit Course"
                │
                ▼
         [CourseEditModal]
         ├─ Details Tab
         │  └─ Edit course info
         ├─ Assessment Tab
         │  ├─ View assessment
         │  ├─ Edit assessment
         │  ├─ Delete assessment
         │  └─ Create assessment
         │     └─ [AssessmentForm]
         └─ Quizzes Tab
            ├─ View quizzes
            ├─ Edit quiz
            ├─ Delete quiz
            └─ Create quiz
               └─ [QuizForm]

ASSESSMENT CREATION:
┌─────────────────────────────────┐
│ AssessmentForm                  │
├─────────────────────────────────┤
│ 1. Enter Title & Description    │
│ 2. Add Questions                │
│    ├─ Question text             │
│    ├─ 4 Options                 │
│    └─ Mark correct answer       │
│ 3. Save (POST to /api/courses/  │
│    assessment)                  │
└─────────────────────────────────┘

QUIZ CREATION:
┌─────────────────────────────────┐
│ QuizForm                        │
├─────────────────────────────────┤
│ 1. Enter Title & Description    │
│ 2. Set Time Limit & Pass Score  │
│ 3. Add Questions                │
│    ├─ Question text             │
│    ├─ 4 Options                 │
│    └─ Mark correct answer       │
│ 4. Save (POST to /api/courses/  │
│    quiz)                        │
└─────────────────────────────────┘
```

---

## Data Structure

### Assessment in Database

```json
{
  "id": 1,
  "title": "Chapter 1 Assessment",
  "description": "Basic concepts review",
  "questions": "[{\"question\":\"...\",\"options\":[...],\"correctAnswer\":\"...\"}, ...]",
  "courseId": 5,
  "createdAt": "2026-02-15T10:30:00Z",
  "updatedAt": "2026-02-15T10:30:00Z"
}
```

### Quiz in Database

```json
{
  "id": 1,
  "title": "Chapter 1 Quiz",
  "description": "Test your knowledge",
  "questions": "[{\"question\":\"...\",\"options\":[...],\"correctAnswer\":\"...\"}, ...]",
  "timeLimit": 30,
  "passingScore": 70,
  "courseId": 5,
  "createdAt": "2026-02-15T10:30:00Z",
  "updatedAt": "2026-02-15T10:30:00Z"
}
```

### Question in JSON

```json
{
  "question": "What is JavaScript?",
  "options": [
    "Programming language",
    "Coffee type",
    "Style framework",
    "Database system"
  ],
  "correctAnswer": "Programming language"
}
```

---

## Status Indicators

| Icon | Meaning           | Shown In                   |
| ---- | ----------------- | -------------------------- |
| ✓    | Assessment exists | Tab badge, Summary card    |
| ✓N   | N quizzes exist   | Tab badge, Summary card    |
| 📝   | Assessment        | Summary card, Form headers |
| ❓   | Quiz              | Summary card, Tabs         |
| ⏱️   | Time limit        | Quiz summary               |
| ✓    | Passing score     | Quiz summary               |
| 📋   | Questions         | Quiz summary               |

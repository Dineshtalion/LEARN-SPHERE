using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MyProject.Api.DTOs;
using MyProject.Api.Models;
using MyProject.Api.Repositories.Interfaces;

namespace MyProject.Api.Controllers;

[ApiController]
[Route("api/courses")]
public class CoursesController : ControllerBase
{
    private readonly ICourseRepository _courseRepo;
    private readonly IAssessmentRepository _assessmentRepo;
    private readonly IQuizRepository _quizRepo;

    public CoursesController(
        ICourseRepository courseRepo,
        IAssessmentRepository assessmentRepo,
        IQuizRepository quizRepo)
    {
        _courseRepo = courseRepo;
        _assessmentRepo = assessmentRepo;
        _quizRepo = quizRepo;
    }

    /// <summary>
    /// Get all courses (public)
    /// </summary>
    [HttpGet]
    [AllowAnonymous]
    public async Task<IActionResult> GetAll()
    {
        var courses = await _courseRepo.GetAllAsync();
        var dtos = courses.Select(c => new CourseResponseDto
        {
            Id = c.Id,
            Title = c.Title,
            Slug = c.Slug,
            Summary = c.Summary,
            Description = c.Description,
            Thumbnail = c.Thumbnail,
            Categories = c.Categories,
            Duration = c.Duration,
            Level = c.Level,
            Price = c.Price,
            Students = c.Students,
            Status = c.Status,
            CreatedAt = c.CreatedAt,
            UpdatedAt = c.UpdatedAt
        });
        return Ok(dtos);
    }

    /// <summary>
    /// Get course by ID (public)
    /// </summary>
    [HttpGet("{id}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetById(int id)
    {
        var course = await _courseRepo.GetByIdAsync(id);
        if (course == null) return NotFound(new { error = "Course not found" });

        return Ok(new CourseResponseDto
        {
            Id = course.Id,
            Title = course.Title,
            Slug = course.Slug,
            Summary = course.Summary,
            Description = course.Description,
            Thumbnail = course.Thumbnail,
            Categories = course.Categories,
            Duration = course.Duration,
            Level = course.Level,
            Price = course.Price,
            Students = course.Students,
            Status = course.Status,
            CreatedAt = course.CreatedAt,
            UpdatedAt = course.UpdatedAt
        });
    }

    /// <summary>
    /// Create course (admin/instructor only)
    /// POST /api/v1/courses
    /// Returns 201 Created on success, 403 if not admin, 400 if validation fails
    /// </summary>
    [HttpPost]
    [Authorize]
    public async Task<IActionResult> Create([FromBody] CourseCreateRequestDto req)
    {
        // Validate: must have admin role
        if (!User.Identity?.IsAuthenticated ?? true)
            return StatusCode(401, new { error = "Unauthorized" });

        if (!User.IsInRole("admin"))
            return StatusCode(403, new { error = "Only admins can create courses" });

        // Validate required fields
        if (string.IsNullOrWhiteSpace(req.Title))
            return BadRequest(new { error = "Title is required" });
        if (string.IsNullOrWhiteSpace(req.Slug))
            return BadRequest(new { error = "Slug is required" });
        if (string.IsNullOrWhiteSpace(req.Summary))
            return BadRequest(new { error = "Summary is required" });

        try
        {
            var course = new Course
            {
                Title = req.Title,
                Slug = req.Slug,
                Summary = req.Summary,
                Description = req.Description,
                Thumbnail = req.Thumbnail,
                Categories = req.Categories,
                Duration = req.Duration,
                Level = req.Level,
                Price = req.Price,
                Status = req.Status,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            var created = await _courseRepo.AddAsync(course);
            var dto = new CourseResponseDto
            {
                Id = created.Id,
                Title = created.Title,
                Slug = created.Slug,
                Summary = created.Summary,
                Description = created.Description,
                Thumbnail = created.Thumbnail,
                Categories = created.Categories,
                Duration = created.Duration,
                Level = created.Level,
                Price = created.Price,
                Students = created.Students,
                Status = created.Status,
                CreatedAt = created.CreatedAt,
                UpdatedAt = created.UpdatedAt
            };

            return CreatedAtAction(nameof(GetById), new { id = created.Id }, dto);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }

    /// <summary>
    /// Update course (admin only)
    /// </summary>
    [HttpPut("{id}")]
    [Authorize]
    public async Task<IActionResult> Update(int id, [FromBody] CourseCreateRequestDto req)
    {
        if (!User.Identity?.IsAuthenticated ?? true)
            return StatusCode(401, new { error = "Unauthorized" });

        if (!User.IsInRole("admin"))
            return StatusCode(403, new { error = "Only admins can update courses" });

        var course = new Course
        {
            Title = req.Title,
            Slug = req.Slug,
            Summary = req.Summary,
            Description = req.Description,
            Thumbnail = req.Thumbnail,
            Categories = req.Categories,
            Duration = req.Duration,
            Level = req.Level,
            Price = req.Price,
            Status = req.Status
        };

        var updated = await _courseRepo.UpdateAsync(id, course);
        if (updated == null) return NotFound(new { error = "Course not found" });

        return Ok(new CourseResponseDto
        {
            Id = updated.Id,
            Title = updated.Title,
            Slug = updated.Slug,
            Summary = updated.Summary,
            Description = updated.Description,
            Thumbnail = updated.Thumbnail,
            Categories = updated.Categories,
            Duration = updated.Duration,
            Level = updated.Level,
            Price = updated.Price,
            Students = updated.Students,
            Status = updated.Status,
            CreatedAt = updated.CreatedAt,
            UpdatedAt = updated.UpdatedAt
        });
    }

    /// <summary>
    /// Delete course (admin only)
    /// </summary>
    [HttpDelete("{id}")]
    [Authorize]
    public async Task<IActionResult> Delete(int id)
    {
        if (!User.Identity?.IsAuthenticated ?? true)
            return StatusCode(401, new { error = "Unauthorized" });

        if (!User.IsInRole("admin"))
            return StatusCode(403, new { error = "Only admins can delete courses" });

        var ok = await _courseRepo.RemoveAsync(id);
        if (!ok) return NotFound(new { error = "Course not found" });

        return NoContent();
    }

    // ==================== ASSESSMENT ENDPOINTS ====================

    /// <summary>
    /// Get all assessments for a course
    /// </summary>
    [HttpGet("{courseId}/assessments")]
    [AllowAnonymous]
    public async Task<IActionResult> GetAssessmentsByCourse(int courseId)
    {
        var assessments = await _assessmentRepo.GetByCourseIdAsync(courseId);
        var dtos = assessments.Select(a => new AssessmentResponseDto
        {
            Id = a.Id,
            Title = a.Title,
            Description = a.Description,
            Questions = a.Questions,
            TimeLimit = a.TimeLimit,
            PassingScore = a.PassingScore,
            CreatedAt = a.CreatedAt,
            UpdatedAt = a.UpdatedAt,
            CourseId = a.CourseId
        });
        return Ok(dtos);
    }

    /// <summary>
    /// Get specific assessment by ID
    /// </summary>
    [HttpGet("assessment/{id}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetAssessmentById(int id)
    {
        var assessment = await _assessmentRepo.GetByIdAsync(id);
        if (assessment == null) return NotFound(new { error = "Assessment not found" });

        return Ok(new AssessmentResponseDto
        {
            Id = assessment.Id,
            Title = assessment.Title,
            Description = assessment.Description,
            Questions = assessment.Questions,
            CreatedAt = assessment.CreatedAt,
            UpdatedAt = assessment.UpdatedAt,
            CourseId = assessment.CourseId
        });
    }

    /// <summary>
    /// Create assessment for a course (admin only)
    /// </summary>
    [HttpPost("assessment")]
    [Authorize]
    public async Task<IActionResult> CreateAssessment([FromBody] AssessmentCreateRequestDto req)
    {
        if (!User.IsInRole("admin"))
            return StatusCode(403, new { error = "Only admins can create assessments" });

        if (string.IsNullOrWhiteSpace(req.Title))
            return BadRequest(new { error = "Title is required" });

        try
        {
            var assessment = new Assessment
            {
                Title = req.Title,
                Description = req.Description,
                Questions = req.Questions,
                TimeLimit = req.TimeLimit,
                PassingScore = req.PassingScore,
                CourseId = req.CourseId,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            var created = await _assessmentRepo.AddAsync(assessment);
            return CreatedAtAction(nameof(GetAssessmentById), new { id = created.Id }, new AssessmentResponseDto
            {
                Id = created.Id,
                Title = created.Title,
                Description = created.Description,
                Questions = created.Questions,
                TimeLimit = created.TimeLimit,
                PassingScore = created.PassingScore,
                CreatedAt = created.CreatedAt,
                UpdatedAt = created.UpdatedAt,
                CourseId = created.CourseId
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }

    /// <summary>
    /// Update assessment (admin only)
    /// </summary>
    [HttpPut("assessment/{id}")]
    [Authorize]
    public async Task<IActionResult> UpdateAssessment(int id, [FromBody] AssessmentCreateRequestDto req)
    {
        if (!User.IsInRole("admin"))
            return StatusCode(403, new { error = "Only admins can update assessments" });

        var assessment = new Assessment
        {
            Title = req.Title,
            Description = req.Description,
            Questions = req.Questions,
            TimeLimit = req.TimeLimit,
            PassingScore = req.PassingScore,
            CourseId = req.CourseId
        };

        var updated = await _assessmentRepo.UpdateAsync(id, assessment);
        if (updated == null) return NotFound(new { error = "Assessment not found" });

        return Ok(new AssessmentResponseDto
        {
            Id = updated.Id,
            Title = updated.Title,
            Description = updated.Description,
            Questions = updated.Questions,
            TimeLimit = updated.TimeLimit,
            PassingScore = updated.PassingScore,
            CreatedAt = updated.CreatedAt,
            UpdatedAt = updated.UpdatedAt,
            CourseId = updated.CourseId
        });
    }

    /// <summary>
    /// Delete assessment (admin only)
    /// </summary>
    [HttpDelete("assessment/{id}")]
    [Authorize]
    public async Task<IActionResult> DeleteAssessment(int id)
    {
        if (!User.IsInRole("admin"))
            return StatusCode(403, new { error = "Only admins can delete assessments" });

        var ok = await _assessmentRepo.RemoveAsync(id);
        if (!ok) return NotFound(new { error = "Assessment not found" });

        return NoContent();
    }

    // ==================== QUIZ ENDPOINTS ====================

    /// <summary>
    /// Get all quizzes for a course
    /// </summary>
    [HttpGet("{courseId}/quizzes")]
    [AllowAnonymous]
    public async Task<IActionResult> GetQuizzesByCourse(int courseId)
    {
        var quizzes = await _quizRepo.GetByCourseIdAsync(courseId);
        var dtos = quizzes.Select(q => new QuizResponseDto
        {
            Id = q.Id,
            Title = q.Title,
            Description = q.Description,
            Questions = q.Questions,
            TimeLimit = q.TimeLimit,
            PassingScore = q.PassingScore,
            CreatedAt = q.CreatedAt,
            UpdatedAt = q.UpdatedAt,
            CourseId = q.CourseId
        });
        return Ok(dtos);
    }

    /// <summary>
    /// Get specific quiz by ID
    /// </summary>
    [HttpGet("quiz/{id}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetQuizById(int id)
    {
        var quiz = await _quizRepo.GetByIdAsync(id);
        if (quiz == null) return NotFound(new { error = "Quiz not found" });

        return Ok(new QuizResponseDto
        {
            Id = quiz.Id,
            Title = quiz.Title,
            Description = quiz.Description,
            Questions = quiz.Questions,
            TimeLimit = quiz.TimeLimit,
            PassingScore = quiz.PassingScore,
            CreatedAt = quiz.CreatedAt,
            UpdatedAt = quiz.UpdatedAt,
            CourseId = quiz.CourseId
        });
    }

    /// <summary>
    /// Create quiz for a course (admin only)
    /// </summary>
    [HttpPost("quiz")]
    [Authorize]
    public async Task<IActionResult> CreateQuiz([FromBody] QuizCreateRequestDto req)
    {
        if (!User.IsInRole("admin"))
            return StatusCode(403, new { error = "Only admins can create quizzes" });

        if (string.IsNullOrWhiteSpace(req.Title))
            return BadRequest(new { error = "Title is required" });

        try
        {
            var quiz = new Quiz
            {
                Title = req.Title,
                Description = req.Description,
                Questions = req.Questions,
                TimeLimit = req.TimeLimit,
                PassingScore = req.PassingScore,
                CourseId = req.CourseId,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            var created = await _quizRepo.AddAsync(quiz);
            return CreatedAtAction(nameof(GetQuizById), new { id = created.Id }, new QuizResponseDto
            {
                Id = created.Id,
                Title = created.Title,
                Description = created.Description,
                Questions = created.Questions,
                TimeLimit = created.TimeLimit,
                PassingScore = created.PassingScore,
                CreatedAt = created.CreatedAt,
                UpdatedAt = created.UpdatedAt,
                CourseId = created.CourseId
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }

    /// <summary>
    /// Update quiz (admin only)
    /// </summary>
    [HttpPut("quiz/{id}")]
    [Authorize]
    public async Task<IActionResult> UpdateQuiz(int id, [FromBody] QuizCreateRequestDto req)
    {
        if (!User.IsInRole("admin"))
            return StatusCode(403, new { error = "Only admins can update quizzes" });

        var quiz = new Quiz
        {
            Title = req.Title,
            Description = req.Description,
            Questions = req.Questions,
            TimeLimit = req.TimeLimit,
            PassingScore = req.PassingScore,
            CourseId = req.CourseId
        };

        var updated = await _quizRepo.UpdateAsync(id, quiz);
        if (updated == null) return NotFound(new { error = "Quiz not found" });

        return Ok(new QuizResponseDto
        {
            Id = updated.Id,
            Title = updated.Title,
            Description = updated.Description,
            Questions = updated.Questions,
            TimeLimit = updated.TimeLimit,
            PassingScore = updated.PassingScore,
            CreatedAt = updated.CreatedAt,
            UpdatedAt = updated.UpdatedAt,
            CourseId = updated.CourseId
        });
    }

    /// <summary>
    /// Delete quiz (admin only)
    /// </summary>
    [HttpDelete("quiz/{id}")]
    [Authorize]
    public async Task<IActionResult> DeleteQuiz(int id)
    {
        if (!User.IsInRole("admin"))
            return StatusCode(403, new { error = "Only admins can delete quizzes" });

        var ok = await _quizRepo.RemoveAsync(id);
        if (!ok) return NotFound(new { error = "Quiz not found" });

        return NoContent();
    }
}

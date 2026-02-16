namespace MyProject.Api.DTOs;

public class AssessmentDto
{
    public int Id { get; set; }
    public string Title { get; set; } = null!;
    public string? Description { get; set; }
    public string? Questions { get; set; }
    public int TimeLimit { get; set; }
    public int PassingScore { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
    public int CourseId { get; set; }
}

public class AssessmentCreateRequestDto
{
    public string Title { get; set; } = null!;
    public string? Description { get; set; }
    public string? Questions { get; set; }
    public int TimeLimit { get; set; } = 30;
    public int PassingScore { get; set; } = 70;
    public int CourseId { get; set; }
}

public class AssessmentResponseDto
{
    public int Id { get; set; }
    public string Title { get; set; } = null!;
    public string? Description { get; set; }
    public string? Questions { get; set; }
    public int TimeLimit { get; set; }
    public int PassingScore { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
    public int CourseId { get; set; }
}

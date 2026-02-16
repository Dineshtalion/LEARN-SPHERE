using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MyProject.Api.Models;

public class Assessment
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string Title { get; set; } = null!;

    public string? Description { get; set; }

    // JSON array of questions
    // Format: [{"question":"Q1","options":["A","B","C"],"correctAnswer":"A"},...]
    public string? Questions { get; set; }

    // Time limit in minutes and passing score percentage
    public int TimeLimit { get; set; } = 30;
    public int PassingScore { get; set; } = 70;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    // Foreign Key
    [ForeignKey("Course")]
    public int CourseId { get; set; }

    // Navigation
    public Course? Course { get; set; }
}

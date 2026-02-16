using Microsoft.EntityFrameworkCore;
using MyProject.Api.Data;
using MyProject.Api.Models;
using MyProject.Api.Repositories.Interfaces;

namespace MyProject.Api.Repositories;

public class QuizRepository : IQuizRepository
{
    private readonly AppDbContext _db;

    public QuizRepository(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Quiz> AddAsync(Quiz quiz)
    {
        _db.Quizzes.Add(quiz);
        await _db.SaveChangesAsync();
        return quiz;
    }

    public async Task<IEnumerable<Quiz>> GetAllAsync()
    {
        return await _db.Quizzes.AsNoTracking().OrderByDescending(q => q.CreatedAt).ToListAsync();
    }

    public async Task<Quiz?> GetByIdAsync(int id)
    {
        return await _db.Quizzes.FindAsync(id);
    }

    public async Task<IEnumerable<Quiz>> GetByCourseIdAsync(int courseId)
    {
        return await _db.Quizzes
            .Where(q => q.CourseId == courseId)
            .AsNoTracking()
            .OrderByDescending(q => q.CreatedAt)
            .ToListAsync();
    }

    public async Task<bool> RemoveAsync(int id)
    {
        var item = await _db.Quizzes.FindAsync(id);
        if (item == null) return false;
        _db.Quizzes.Remove(item);
        await _db.SaveChangesAsync();
        return true;
    }

    public async Task<Quiz?> UpdateAsync(int id, Quiz quiz)
    {
        var existing = await _db.Quizzes.FindAsync(id);
        if (existing == null) return null;

        existing.Title = quiz.Title;
        existing.Description = quiz.Description;
        existing.Questions = quiz.Questions;
        existing.TimeLimit = quiz.TimeLimit;
        existing.PassingScore = quiz.PassingScore;
        existing.UpdatedAt = DateTime.UtcNow;

        _db.Quizzes.Update(existing);
        await _db.SaveChangesAsync();
        return existing;
    }
}

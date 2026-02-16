using Microsoft.EntityFrameworkCore;
using MyProject.Api.Data;
using MyProject.Api.Models;
using MyProject.Api.Repositories.Interfaces;

namespace MyProject.Api.Repositories;

public class AssessmentRepository : IAssessmentRepository
{
    private readonly AppDbContext _db;

    public AssessmentRepository(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Assessment> AddAsync(Assessment assessment)
    {
        _db.Assessments.Add(assessment);
        await _db.SaveChangesAsync();
        return assessment;
    }

    public async Task<IEnumerable<Assessment>> GetAllAsync()
    {
        return await _db.Assessments.AsNoTracking().OrderByDescending(a => a.CreatedAt).ToListAsync();
    }

    public async Task<Assessment?> GetByIdAsync(int id)
    {
        return await _db.Assessments.FindAsync(id);
    }

    public async Task<IEnumerable<Assessment>> GetByCourseIdAsync(int courseId)
    {
        return await _db.Assessments
            .Where(a => a.CourseId == courseId)
            .AsNoTracking()
            .OrderByDescending(a => a.CreatedAt)
            .ToListAsync();
    }

    public async Task<bool> RemoveAsync(int id)
    {
        var item = await _db.Assessments.FindAsync(id);
        if (item == null) return false;
        _db.Assessments.Remove(item);
        await _db.SaveChangesAsync();
        return true;
    }

    public async Task<Assessment?> UpdateAsync(int id, Assessment assessment)
    {
        var existing = await _db.Assessments.FindAsync(id);
        if (existing == null) return null;

        existing.Title = assessment.Title;
        existing.Description = assessment.Description;
        existing.Questions = assessment.Questions;
        existing.TimeLimit = assessment.TimeLimit;
        existing.PassingScore = assessment.PassingScore;
        existing.UpdatedAt = DateTime.UtcNow;

        _db.Assessments.Update(existing);
        await _db.SaveChangesAsync();
        return existing;
    }
}

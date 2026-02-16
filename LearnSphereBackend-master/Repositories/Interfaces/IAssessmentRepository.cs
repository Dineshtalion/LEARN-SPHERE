using MyProject.Api.Models;

namespace MyProject.Api.Repositories.Interfaces;

public interface IAssessmentRepository
{
    Task<IEnumerable<Assessment>> GetAllAsync();
    Task<Assessment?> GetByIdAsync(int id);
    Task<IEnumerable<Assessment>> GetByCourseIdAsync(int courseId);
    Task<Assessment> AddAsync(Assessment assessment);
    Task<Assessment?> UpdateAsync(int id, Assessment assessment);
    Task<bool> RemoveAsync(int id);
}

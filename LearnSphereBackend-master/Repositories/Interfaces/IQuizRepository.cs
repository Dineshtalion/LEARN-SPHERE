using MyProject.Api.Models;

namespace MyProject.Api.Repositories.Interfaces;

public interface IQuizRepository
{
    Task<IEnumerable<Quiz>> GetAllAsync();
    Task<Quiz?> GetByIdAsync(int id);
    Task<IEnumerable<Quiz>> GetByCourseIdAsync(int courseId);
    Task<Quiz> AddAsync(Quiz quiz);
    Task<Quiz?> UpdateAsync(int id, Quiz quiz);
    Task<bool> RemoveAsync(int id);
}

using Microsoft.EntityFrameworkCore;
using VelocityBoard.Context;
using VelocityBoard.DTOs;
using VelocityBoard.Models;

namespace VelocityBoard.Service
{
    public interface IProjectService
    {
        int CreateProject(ProjectDto dto);
        IEnumerable<ProjectDto> GetProjectList();
    }

    public class ProjectService: IProjectService
    {
        private readonly VelocityBoardDbContext _context;

        public ProjectService(VelocityBoardDbContext context)
        {
            _context = context;
        }

        public int CreateProject(ProjectDto dto)
        {
            var project = new Project
            {
                Name = dto.Name,
                Description = dto.Description,
                StartDate = dto.StartDate,
                EndDate = dto.EndDate
            };

            if (dto.TaskItems != null && dto.TaskItems.Count > 0)
            {
                project.TaskItems = dto.TaskItems.Select(t => new TaskItem
                {
                    Name = t.Name,
                    Status = t.Status,
                    Priority = t.Priority,
                }).ToList();
            }

            _context.Projects.Add(project);
            _context.SaveChanges();

            return project.Id;
        }

        public IEnumerable<ProjectDto> GetProjectList()
        {
            var projects = _context.Projects
                .Include(p => p.TaskItems)
                .Select(p => new ProjectDto
                {
                    Id = p.Id,
                    Name = p.Name,
                    Description = p.Description,
                    StartDate = p.StartDate,
                    EndDate = p.EndDate,
                    TaskItems = p.TaskItems.Select(t => new TaskItemDto
                    {
                        Id = t.Id,
                        Name = t.Name,
                        Status = t.Status,
                        Priority = t.Priority
                    }).ToList()
                })
                .ToList();

            return projects;
        }
    }
}

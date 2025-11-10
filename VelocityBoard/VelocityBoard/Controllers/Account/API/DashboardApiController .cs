using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using VelocityBoard.Context;
using VelocityBoard.Models;

namespace VelocityBoard.Controllers.Account.API
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardApiController : ControllerBase
    {
        private readonly VelocityBoardDbContext _context;

        public DashboardApiController(VelocityBoardDbContext context)
        {
            _context = context;
        }

        [HttpGet("/api/summary")]
        public IActionResult Summary()
        {
            var totalProjects = _context.Projects.Count();
            var tasksInProgress = _context.TaskItems.Count(t => t.Status == Status.InProgress);
            var tasksCompleted = _context.TaskItems.Count(t => t.Status == Status.Completed);
            var tasksPending = _context.TaskItems.Count(t => t.Status == Status.Pending);

            return Ok(new { totalProjects, tasksInProgress, tasksCompleted, tasksPending });
        }

        [HttpGet("/api/tasks")]
        public IActionResult GetTasks()
        {
            var tasks = _context.TaskItems.Select(t => new {
                t.Id,
                t.Name,
                ProjectName = t.Project.Name,
                t.Priority,
                t.Status
            }).ToList();

            return Ok(tasks);
        }

        [HttpGet("charts")]
        public IActionResult Charts()
        {
            var pending = _context.TaskItems.Count(t => t.Status == Status.Pending);
            var inProgress = _context.TaskItems.Count(t => t.Status == Status.InProgress);
            var completed = _context.TaskItems.Count(t => t.Status == Status.Completed);

            var projects = _context.Projects.Select(p => new {
                p.Name,
                TaskCount = p.TaskItems.Count()
            }).ToList();

            return Ok(new { pending, inProgress, completed, projects });
        }
    }
}

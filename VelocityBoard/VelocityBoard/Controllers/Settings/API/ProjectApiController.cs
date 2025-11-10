using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using VelocityBoard.DTOs;
using VelocityBoard.Service;

namespace VelocityBoard.Controllers.Settings.API
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectApiController : ControllerBase
    {
        private readonly IProjectService _projectService;

        public ProjectApiController(IProjectService projectService)
        {
            _projectService = projectService;
        }

        [HttpPost("create")]
        public IActionResult CreateProject([FromBody] ProjectDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest("Invalid data.");

            var id = _projectService.CreateProject(dto);
            return Ok(new { payload = id });
        }

        [HttpGet("get-all-project")]
        public IActionResult GetAllProject()
        {
            var projects = _projectService.GetProjectList();
            return Ok(new { payload = projects });
        }
    }
}

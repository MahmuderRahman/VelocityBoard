using System.ComponentModel.DataAnnotations;
using VelocityBoard.Models;

namespace VelocityBoard.DTOs
{
    public class ProjectDto
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "Project Name is required")]
        [StringLength(100)]
        public string Name { get; set; }

        [StringLength(500)]
        public string? Description { get; set; }

        [Required(ErrorMessage = "Start Date is required")]
        public DateTime StartDate { get; set; }

        public DateTime? EndDate { get; set; }

        public List<TaskItemDto> TaskItems { get; set; } = new List<TaskItemDto>();

       
    }
    public class TaskItemDto
    {
        public int Id { get; set; }

        public int ProjectId { get; set; }

        [Required(ErrorMessage = "Task Name is required")]
        [StringLength(150)]
        public string Name { get; set; }

        [Required(ErrorMessage = "Status is required")]
        public Status Status { get; set; }

        [Required(ErrorMessage = "Priority is required")]
        public Priority Priority { get; set; }
    }
}

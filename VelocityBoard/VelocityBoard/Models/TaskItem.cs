using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace VelocityBoard.Models
{
    [Table("Tasks")]
    public class TaskItem
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int Id { get; set; }

        [Required]
        [StringLength(150)]
        public string Name { get; set; }

        [Required]
        [StringLength(50)]
        public Status Status { get; set; }

        [StringLength(50)]
        public Priority Priority { get; set; }

        public int ProjectId { get; set; }
        [ForeignKey("ProjectId")]
        public Project Project { get; set; }

        public int? AssignedUserId { get; set; }
        [ForeignKey("AssignedUserId")]
        public ApplicationUser AssignedUser { get; set; }
    }

    public enum Status
    {
        InProgress = 0,
        Completed = 1,
        Pending = 2
    }
    public enum Priority
    {
        High = 0,
        Low = 1,
        Normal = 2
    }
}

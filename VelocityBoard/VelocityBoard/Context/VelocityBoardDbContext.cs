using Microsoft.EntityFrameworkCore;
using VelocityBoard.Models;

namespace VelocityBoard.Context
{
    public class VelocityBoardDbContext : DbContext
    {
        public VelocityBoardDbContext(DbContextOptions<VelocityBoardDbContext> options) : base(options)
        {
        }
        public DbSet<ApplicationUser> Users { get; set; }
        public DbSet<Project> Projects { get; set; }
        public DbSet<TaskItem> TaskItems { get; set; }
    }
}

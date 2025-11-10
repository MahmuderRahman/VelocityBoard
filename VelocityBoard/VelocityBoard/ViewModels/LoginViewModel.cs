using System.ComponentModel.DataAnnotations;

namespace VelocityBoard.ViewModels
{
    public class LoginViewModel
    {
        [Required]
        [StringLength(50, ErrorMessage = "User name cannot be longer than 50 characters.")]
        public string UserName { get; set; }

        [Required]
        [StringLength(200, ErrorMessage = "Password cannot be longer than 200 characters.")]
        public string Password { get; set; }
    }
}

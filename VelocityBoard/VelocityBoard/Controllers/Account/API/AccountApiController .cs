using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using VelocityBoard.Service;
using VelocityBoard.ViewModels;

namespace VelocityBoard.Controllers.Account.API
{
    [Route("api/[controller]")]
    [ApiController]
    public class AccountApiController : ControllerBase
    {
        private readonly IAccountService _accountService;

        public AccountApiController(IAccountService accountService)
        {
            _accountService = accountService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterViewModel model)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var result = await _accountService.Register(model);
            if (!result)
                return Conflict(new { message = "User already exists" });

            return Ok(new { message = "Registration successful" });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginViewModel model)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var user = await _accountService.Login(model);
            if (user == null)
                return Unauthorized(new { message = "Invalid username or password" });

            return Ok(new { message = "Login successful", user });
        }

        [HttpGet("get-user-dropdown")]
        public IActionResult GetUserDropDown()
        {
            var projects = _accountService.GetUserDropDown();
            return Ok(new { payload = projects });
        }
    }
}

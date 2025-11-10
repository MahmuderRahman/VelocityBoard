using Microsoft.AspNetCore.Mvc;

namespace VelocityBoard.Controllers.Account
{
    public class DashboardController : Controller
    {
        [HttpGet]
        public IActionResult Dashboard()
        {
            return View();
        }
    }
}

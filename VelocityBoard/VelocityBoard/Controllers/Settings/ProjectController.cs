using Microsoft.AspNetCore.Mvc;

namespace VelocityBoard.Controllers.Settings
{
    public class ProjectController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}

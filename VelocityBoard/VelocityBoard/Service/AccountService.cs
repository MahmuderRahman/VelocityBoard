using Microsoft.EntityFrameworkCore;
using VelocityBoard.Context;
using VelocityBoard.Models;
using VelocityBoard.ViewModels;

namespace VelocityBoard.Service
{

    public interface IAccountService
    {
        Task<bool> Register(RegisterViewModel model);
        Task<ApplicationUser> Login(LoginViewModel model);
        List<DropDownViewModel> GetUserDropDown();
    }

    public class AccountService: IAccountService
    {
        private readonly VelocityBoardDbContext _context;

        public AccountService(VelocityBoardDbContext context)
        {
            _context = context;
        }

        public async Task<bool> Register(RegisterViewModel model)
        {
            var existing = await _context.Users
                .AnyAsync(u => u.UserName == model.UserName || u.Email == model.Email);
            if (existing) return false;

            var user = new ApplicationUser
            {
                UserName = model.UserName,
                Email = model.Email,
                PhoneNumber = model.PhoneNumber,
                Password = model.Password
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<ApplicationUser?> Login(LoginViewModel model)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u =>
                u.UserName == model.UserName || u.Email == model.UserName);

            if (user == null) return null;

            bool isValid = model.Password == user.Password;
            return isValid ? user : null;
        }

        public List<DropDownViewModel> GetUserDropDown()
        {
            return _context.Users.Select(d => new DropDownViewModel { id = (int)d.Id, name = d.UserName }).ToList();
        }
    }
}

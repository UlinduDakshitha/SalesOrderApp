using Microsoft.EntityFrameworkCore;
using SalesOrderApp.Application.Interfaces;
using SalesOrderApp.Domain.Entities;
using SalesOrderApp.Infrastructure.Data;

namespace SalesOrderApp.Infrastructure.Repositories
{
    public class SalesOrderRepository : GenericRepository<SalesOrder>, ISalesOrderRepository
    {
        public SalesOrderRepository(AppDbContext context) : base(context) { }

        public async Task<IEnumerable<SalesOrder>> GetAllWithDetailsAsync()
        {
            return await _dbSet
                .Include(o => o.Client)
                .Include(o => o.Details)
                    .ThenInclude(d => d.Item)
                .AsNoTracking()
                .OrderByDescending(o => o.Id)
                .ToListAsync();
        }

        public async Task<SalesOrder?> GetByIdWithDetailsAsync(int id)
        {
            return await _dbSet
                .Include(o => o.Client)
                .Include(o => o.Details)
                    .ThenInclude(d => d.Item)
                .FirstOrDefaultAsync(o => o.Id == id);
        }
    }
}

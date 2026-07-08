using SalesOrderApp.Domain.Entities;

namespace SalesOrderApp.Application.Interfaces
{
    public interface ISalesOrderRepository : IGenericRepository<SalesOrder>
    {
        // Overrides base behaviour with eager-loaded Client + Details + Item
        Task<IEnumerable<SalesOrder>> GetAllWithDetailsAsync();
        Task<SalesOrder?> GetByIdWithDetailsAsync(int id);
    }
}

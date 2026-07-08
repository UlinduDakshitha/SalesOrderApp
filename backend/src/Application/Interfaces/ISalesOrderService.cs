using SalesOrderApp.Application.DTOs;

namespace SalesOrderApp.Application.Interfaces
{
    public interface ISalesOrderService
    {
        Task<IEnumerable<SalesOrderDto>> GetAllAsync();
        Task<SalesOrderDto?> GetByIdAsync(int id);
        Task<SalesOrderDto> CreateAsync(SalesOrderUpsertDto dto);
        Task<SalesOrderDto?> UpdateAsync(int id, SalesOrderUpsertDto dto);
    }
}

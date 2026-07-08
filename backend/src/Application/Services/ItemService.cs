using AutoMapper;
using SalesOrderApp.Application.DTOs;
using SalesOrderApp.Application.Interfaces;

namespace SalesOrderApp.Application.Services
{
    public class ItemService : IItemService
    {
        private readonly IGenericRepository<Domain.Entities.Item> _repository;
        private readonly IMapper _mapper;

        public ItemService(IGenericRepository<Domain.Entities.Item> repository, IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<ItemDto>> GetAllAsync()
        {
            var items = await _repository.GetAllAsync();
            return _mapper.Map<IEnumerable<ItemDto>>(items);
        }
    }
}

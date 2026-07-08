using AutoMapper;
using SalesOrderApp.Application.DTOs;
using SalesOrderApp.Application.Interfaces;

namespace SalesOrderApp.Application.Services
{
    public class ClientService : IClientService
    {
        private readonly IGenericRepository<Domain.Entities.Client> _repository;
        private readonly IMapper _mapper;

        public ClientService(IGenericRepository<Domain.Entities.Client> repository, IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<ClientDto>> GetAllAsync()
        {
            var clients = await _repository.GetAllAsync();
            return _mapper.Map<IEnumerable<ClientDto>>(clients);
        }

        public async Task<ClientDto?> GetByIdAsync(int id)
        {
            var client = await _repository.GetByIdAsync(id);
            return client == null ? null : _mapper.Map<ClientDto>(client);
        }
    }
}

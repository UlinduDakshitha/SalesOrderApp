using AutoMapper;
using SalesOrderApp.Application.DTOs;
using SalesOrderApp.Application.Interfaces;
using SalesOrderApp.Domain.Entities;

namespace SalesOrderApp.Application.Services
{
    public class SalesOrderService : ISalesOrderService
    {
        private readonly ISalesOrderRepository _salesOrderRepository;
        private readonly IGenericRepository<Item> _itemRepository;
        private readonly IMapper _mapper;

        public SalesOrderService(
            ISalesOrderRepository salesOrderRepository,
            IGenericRepository<Item> itemRepository,
            IMapper mapper)
        {
            _salesOrderRepository = salesOrderRepository;
            _itemRepository = itemRepository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<SalesOrderDto>> GetAllAsync()
        {
            var orders = await _salesOrderRepository.GetAllWithDetailsAsync();
            return _mapper.Map<IEnumerable<SalesOrderDto>>(orders);
        }

        public async Task<SalesOrderDto?> GetByIdAsync(int id)
        {
            var order = await _salesOrderRepository.GetByIdWithDetailsAsync(id);
            return order == null ? null : _mapper.Map<SalesOrderDto>(order);
        }

        public async Task<SalesOrderDto> CreateAsync(SalesOrderUpsertDto dto)
        {
            var order = new SalesOrder
            {
                InvoiceNo = dto.InvoiceNo,
                InvoiceDate = dto.InvoiceDate,
                ReferenceNo = dto.ReferenceNo,
                ClientId = dto.ClientId,
                Address1 = dto.Address1,
                Address2 = dto.Address2,
                Address3 = dto.Address3,
                City = dto.City,
                State = dto.State,
                PostCode = dto.PostCode
            };

            await BuildDetailsAsync(order, dto.Details);
            RecalculateTotals(order);

            await _salesOrderRepository.AddAsync(order);
            await _salesOrderRepository.SaveChangesAsync();

            var saved = await _salesOrderRepository.GetByIdWithDetailsAsync(order.Id);
            return _mapper.Map<SalesOrderDto>(saved);
        }

        public async Task<SalesOrderDto?> UpdateAsync(int id, SalesOrderUpsertDto dto)
        {
            var order = await _salesOrderRepository.GetByIdWithDetailsAsync(id);
            if (order == null) return null;

            order.InvoiceNo = dto.InvoiceNo;
            order.InvoiceDate = dto.InvoiceDate;
            order.ReferenceNo = dto.ReferenceNo;
            order.ClientId = dto.ClientId;
            order.Address1 = dto.Address1;
            order.Address2 = dto.Address2;
            order.Address3 = dto.Address3;
            order.City = dto.City;
            order.State = dto.State;
            order.PostCode = dto.PostCode;

            // Replace existing line items with the incoming set
            order.Details.Clear();
            await BuildDetailsAsync(order, dto.Details);
            RecalculateTotals(order);

            _salesOrderRepository.Update(order);
            await _salesOrderRepository.SaveChangesAsync();

            var saved = await _salesOrderRepository.GetByIdWithDetailsAsync(order.Id);
            return _mapper.Map<SalesOrderDto>(saved);
        }

        private async Task BuildDetailsAsync(SalesOrder order, List<SalesOrderDetailUpsertDto> lines)
        {
            foreach (var line in lines)
            {
                var item = await _itemRepository.GetByIdAsync(line.ItemId);
                if (item == null) continue;

                // Server-side recalculation - never trust amounts sent from client
                var exclAmount = line.Quantity * item.Price;
                var taxAmount = exclAmount * line.TaxRate / 100m;
                var inclAmount = exclAmount + taxAmount;

                order.Details.Add(new SalesOrderDetail
                {
                    ItemId = line.ItemId,
                    Note = line.Note,
                    Quantity = line.Quantity,
                    Price = item.Price,
                    TaxRate = line.TaxRate,
                    ExclAmount = exclAmount,
                    TaxAmount = taxAmount,
                    InclAmount = inclAmount
                });
            }
        }

        private static void RecalculateTotals(SalesOrder order)
        {
            order.TotalExcl = order.Details.Sum(d => d.ExclAmount);
            order.TotalTax = order.Details.Sum(d => d.TaxAmount);
            order.TotalIncl = order.Details.Sum(d => d.InclAmount);
        }
    }
}

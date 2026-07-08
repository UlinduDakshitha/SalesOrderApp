using AutoMapper;
using SalesOrderApp.Application.DTOs;
using SalesOrderApp.Domain.Entities;

namespace SalesOrderApp.Application.Mapping
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<Client, ClientDto>();

            CreateMap<Item, ItemDto>();

            CreateMap<SalesOrderDetail, SalesOrderDetailDto>()
                .ForMember(d => d.ItemCode, opt => opt.MapFrom(s => s.Item != null ? s.Item.ItemCode : string.Empty))
                .ForMember(d => d.Description, opt => opt.MapFrom(s => s.Item != null ? s.Item.Description : string.Empty));

            CreateMap<SalesOrder, SalesOrderDto>()
                .ForMember(d => d.ClientName, opt => opt.MapFrom(s => s.Client != null ? s.Client.Name : string.Empty));
        }
    }
}

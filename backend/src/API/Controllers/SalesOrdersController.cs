using Microsoft.AspNetCore.Mvc;
using SalesOrderApp.Application.DTOs;
using SalesOrderApp.Application.Interfaces;

namespace SalesOrderApp.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SalesOrdersController : ControllerBase
    {
        private readonly ISalesOrderService _salesOrderService;

        public SalesOrdersController(ISalesOrderService salesOrderService)
        {
            _salesOrderService = salesOrderService;
        }

        // GET api/salesorders -> feeds the grid on Screen 2 (Home)
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var orders = await _salesOrderService.GetAllAsync();
            return Ok(orders);
        }

        // GET api/salesorders/5 -> re-opens Screen 1 with the order's data when a row is double clicked
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var order = await _salesOrderService.GetByIdAsync(id);
            if (order == null) return NotFound();
            return Ok(order);
        }

        // POST api/salesorders -> "Save Order" button on Screen 1 (new order)
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] SalesOrderUpsertDto dto)
        {
            var created = await _salesOrderService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }

        // PUT api/salesorders/5 -> "Save Order" button on Screen 1 (editing an existing order)
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] SalesOrderUpsertDto dto)
        {
            var updated = await _salesOrderService.UpdateAsync(id, dto);
            if (updated == null) return NotFound();
            return Ok(updated);
        }
    }
}

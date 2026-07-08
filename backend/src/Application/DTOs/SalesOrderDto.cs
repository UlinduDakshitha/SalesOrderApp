namespace SalesOrderApp.Application.DTOs
{
    public class SalesOrderDto
    {
        public int Id { get; set; }
        public string InvoiceNo { get; set; } = string.Empty;
        public DateTime InvoiceDate { get; set; }
        public string? ReferenceNo { get; set; }

        public int ClientId { get; set; }
        public string ClientName { get; set; } = string.Empty;

        public string? Address1 { get; set; }
        public string? Address2 { get; set; }
        public string? Address3 { get; set; }
        public string? City { get; set; }
        public string? State { get; set; }
        public string? PostCode { get; set; }

        public decimal TotalExcl { get; set; }
        public decimal TotalTax { get; set; }
        public decimal TotalIncl { get; set; }

        public List<SalesOrderDetailDto> Details { get; set; } = new();
    }

    // Used for Create / Update - only the fields the client can send
    public class SalesOrderUpsertDto
    {
        public string InvoiceNo { get; set; } = string.Empty;
        public DateTime InvoiceDate { get; set; }
        public string? ReferenceNo { get; set; }
        public int ClientId { get; set; }

        public string? Address1 { get; set; }
        public string? Address2 { get; set; }
        public string? Address3 { get; set; }
        public string? City { get; set; }
        public string? State { get; set; }
        public string? PostCode { get; set; }

        public List<SalesOrderDetailUpsertDto> Details { get; set; } = new();
    }

    public class SalesOrderDetailUpsertDto
    {
        public int ItemId { get; set; }
        public string? Note { get; set; }
        public decimal Quantity { get; set; }
        public decimal TaxRate { get; set; }
    }
}

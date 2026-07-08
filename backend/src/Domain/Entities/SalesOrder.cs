namespace SalesOrderApp.Domain.Entities
{
    public class SalesOrder
    {
        public int Id { get; set; }
        public string InvoiceNo { get; set; } = string.Empty;
        public DateTime InvoiceDate { get; set; }
        public string? ReferenceNo { get; set; }

        public int ClientId { get; set; }
        public Client? Client { get; set; }

        // Snapshot of address at time of order (as filled/edited on Screen 1)
        public string? Address1 { get; set; }
        public string? Address2 { get; set; }
        public string? Address3 { get; set; }
        public string? City { get; set; }
        public string? State { get; set; }
        public string? PostCode { get; set; }

        public decimal TotalExcl { get; set; }
        public decimal TotalTax { get; set; }
        public decimal TotalIncl { get; set; }

        public ICollection<SalesOrderDetail> Details { get; set; } = new List<SalesOrderDetail>();
    }
}

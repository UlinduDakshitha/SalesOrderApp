using Microsoft.EntityFrameworkCore;
using SalesOrderApp.Domain.Entities;

namespace SalesOrderApp.Infrastructure.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Client> Clients => Set<Client>();
        public DbSet<Item> Items => Set<Item>();
        public DbSet<SalesOrder> SalesOrders => Set<SalesOrder>();
        public DbSet<SalesOrderDetail> SalesOrderDetails => Set<SalesOrderDetail>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Client>(e =>
            {
                e.ToTable("Client");
                e.Property(p => p.Name).HasMaxLength(200).IsRequired();
                e.Property(p => p.Address1).HasMaxLength(200);
                e.Property(p => p.Address2).HasMaxLength(200);
                e.Property(p => p.Address3).HasMaxLength(200);
                e.Property(p => p.City).HasMaxLength(100);
                e.Property(p => p.State).HasMaxLength(100);
                e.Property(p => p.PostCode).HasMaxLength(20);
            });

            modelBuilder.Entity<Item>(e =>
            {
                e.ToTable("Item");
                e.Property(p => p.ItemCode).HasMaxLength(50).IsRequired();
                e.Property(p => p.Description).HasMaxLength(300).IsRequired();
                e.Property(p => p.Price).HasColumnType("decimal(18,2)");
                e.Property(p => p.DefaultTaxRate).HasColumnType("decimal(5,2)");
                e.HasIndex(p => p.ItemCode).IsUnique();
            });

            modelBuilder.Entity<SalesOrder>(e =>
            {
                e.ToTable("SalesOrder");
                e.Property(p => p.InvoiceNo).HasMaxLength(50).IsRequired();
                e.Property(p => p.ReferenceNo).HasMaxLength(100);
                e.Property(p => p.TotalExcl).HasColumnType("decimal(18,2)");
                e.Property(p => p.TotalTax).HasColumnType("decimal(18,2)");
                e.Property(p => p.TotalIncl).HasColumnType("decimal(18,2)");

                e.HasOne(p => p.Client)
                 .WithMany(c => c.SalesOrders)
                 .HasForeignKey(p => p.ClientId)
                 .OnDelete(DeleteBehavior.Restrict);
            });

            modelBuilder.Entity<SalesOrderDetail>(e =>
            {
                e.ToTable("SalesOrderDetail");
                e.Property(p => p.Note).HasMaxLength(300);
                e.Property(p => p.Quantity).HasColumnType("decimal(18,2)");
                e.Property(p => p.Price).HasColumnType("decimal(18,2)");
                e.Property(p => p.TaxRate).HasColumnType("decimal(5,2)");
                e.Property(p => p.ExclAmount).HasColumnType("decimal(18,2)");
                e.Property(p => p.TaxAmount).HasColumnType("decimal(18,2)");
                e.Property(p => p.InclAmount).HasColumnType("decimal(18,2)");

                e.HasOne(p => p.SalesOrder)
                 .WithMany(o => o.Details)
                 .HasForeignKey(p => p.SalesOrderId)
                 .OnDelete(DeleteBehavior.Cascade);

                e.HasOne(p => p.Item)
                 .WithMany()
                 .HasForeignKey(p => p.ItemId)
                 .OnDelete(DeleteBehavior.Restrict);
            });

            // Seed data so the app is usable immediately
            modelBuilder.Entity<Client>().HasData(
                new Client { Id = 1, Name = "ABC Traders", Address1 = "12 Main Street", Address2 = "Colombo", Address3 = "", City = "Colombo", State = "Western", PostCode = "00100" },
                new Client { Id = 2, Name = "XYZ Pvt Ltd", Address1 = "45 Galle Road", Address2 = "Dehiwala", Address3 = "", City = "Dehiwala", State = "Western", PostCode = "10350" }
            );

            modelBuilder.Entity<Item>().HasData(
                new Item { Id = 1, ItemCode = "ITM001", Description = "Office Chair", Price = 15000m, DefaultTaxRate = 8m },
                new Item { Id = 2, ItemCode = "ITM002", Description = "Office Desk", Price = 32000m, DefaultTaxRate = 8m },
                new Item { Id = 3, ItemCode = "ITM003", Description = "LED Monitor 24\"", Price = 45000m, DefaultTaxRate = 15m }
            );
        }
    }
}

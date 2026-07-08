-- Fallback manual schema, in case you prefer not to run EF Core migrations.
-- Recommended approach is still: dotnet ef migrations add InitialCreate; dotnet ef database update
-- (see README.md at the project root for exact commands)

IF DB_ID('SalesOrderDb') IS NULL
    CREATE DATABASE SalesOrderDb;
GO

USE SalesOrderDb;
GO

CREATE TABLE Client (
    Id INT IDENTITY PRIMARY KEY,
    Name NVARCHAR(200) NOT NULL,
    Address1 NVARCHAR(200) NULL,
    Address2 NVARCHAR(200) NULL,
    Address3 NVARCHAR(200) NULL,
    City NVARCHAR(100) NULL,
    State NVARCHAR(100) NULL,
    PostCode NVARCHAR(20) NULL
);

CREATE TABLE Item (
    Id INT IDENTITY PRIMARY KEY,
    ItemCode NVARCHAR(50) NOT NULL UNIQUE,
    Description NVARCHAR(300) NOT NULL,
    Price DECIMAL(18,2) NOT NULL,
    DefaultTaxRate DECIMAL(5,2) NOT NULL
);

CREATE TABLE SalesOrder (
    Id INT IDENTITY PRIMARY KEY,
    InvoiceNo NVARCHAR(50) NOT NULL,
    InvoiceDate DATETIME2 NOT NULL,
    ReferenceNo NVARCHAR(100) NULL,
    ClientId INT NOT NULL REFERENCES Client(Id),
    Address1 NVARCHAR(200) NULL,
    Address2 NVARCHAR(200) NULL,
    Address3 NVARCHAR(200) NULL,
    City NVARCHAR(100) NULL,
    State NVARCHAR(100) NULL,
    PostCode NVARCHAR(20) NULL,
    TotalExcl DECIMAL(18,2) NOT NULL DEFAULT 0,
    TotalTax DECIMAL(18,2) NOT NULL DEFAULT 0,
    TotalIncl DECIMAL(18,2) NOT NULL DEFAULT 0
);

CREATE TABLE SalesOrderDetail (
    Id INT IDENTITY PRIMARY KEY,
    SalesOrderId INT NOT NULL REFERENCES SalesOrder(Id) ON DELETE CASCADE,
    ItemId INT NOT NULL REFERENCES Item(Id),
    Note NVARCHAR(300) NULL,
    Quantity DECIMAL(18,2) NOT NULL,
    Price DECIMAL(18,2) NOT NULL,
    TaxRate DECIMAL(5,2) NOT NULL,
    ExclAmount DECIMAL(18,2) NOT NULL,
    TaxAmount DECIMAL(18,2) NOT NULL,
    InclAmount DECIMAL(18,2) NOT NULL
);

-- Seed data
INSERT INTO Client (Name, Address1, Address2, Address3, City, State, PostCode) VALUES
('ABC Traders', '12 Main Street', 'Colombo', '', 'Colombo', 'Western', '00100'),
('XYZ Pvt Ltd', '45 Galle Road', 'Dehiwala', '', 'Dehiwala', 'Western', '10350');

INSERT INTO Item (ItemCode, Description, Price, DefaultTaxRate) VALUES
('ITM001', 'Office Chair', 15000, 8),
('ITM002', 'Office Desk', 32000, 8),
('ITM003', 'LED Monitor 24"', 45000, 15);

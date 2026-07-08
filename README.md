# Sales Order Application

A full-stack web application built per SPIL Labs' spec: **.NET Core Web API** backend
(Clean/Layered Architecture, EF Core, SQL Server) + **React** frontend (Redux Toolkit,
React Router, Tailwind CSS).

## What's implemented

**Screen 2 — Home**
- First screen shown when the app runs.
- "Add New" opens Screen 1 (Sales Order) blank.
- Grid lists all saved orders; double-clicking a row reopens Screen 1 pre-filled with that
  order's data, and it can be edited and saved again.

**Screen 1 — Sales Order**
- Customer Name dropdown populated from the `Client` table.
- Selecting a customer auto-fills Address 1–3, City, State, Post Code.
- Invoice No / Invoice Date / Reference No are free-text fields.
- Item Code and Description are both dropdowns backed by the `Item` table — picking
  either one selects the same row.
- Note, Quantity, and Tax Rate are editable; Price comes from the selected item.
- Line calculations (recomputed both in the UI and again on the server before saving):
  - `Excl Amount = Quantity * Price`
  - `Tax Amount = Excl Amount * Tax Rate / 100`
  - `Incl Amount = Excl Amount + Tax Amount`
- Multiple line items per order (add/remove rows).
- Order-level Total Excl / Total Tax / Total Incl.
- "Save Order" creates or updates the order and its line items.

## Project structure

```
backend/
  src/
    API/            Controllers, Program.cs, appsettings.json (entry point)
    Application/     DTOs, service interfaces, services, AutoMapper profile
    Domain/          Entities (Client, Item, SalesOrder, SalesOrderDetail)
    Infrastructure/  EF Core DbContext, repositories
  Database/schema.sql   manual fallback schema + seed data (SQL Server)
  SalesOrderApp.sln

frontend/
  src/
    pages/          Home.jsx (Screen 2), SalesOrder.jsx (Screen 1)
    components/     OrdersGrid.jsx, OrderItemsTable.jsx
    redux/           store.js, slices/ (clients, items, salesOrders)
    services/api.js  Axios client
    utils/calculations.js
```

## Running the backend

Requires the .NET 8 SDK and SQL Server (LocalDB, Express, or full SQL Server) installed locally.

```bash
cd backend
dotnet restore

# Update the connection string in src/API/appsettings.json if needed, then:
cd src/API
dotnet ef migrations add InitialCreate --project ../Infrastructure --startup-project .
dotnet ef database update --project ../Infrastructure --startup-project .

dotnet run
```

The API starts at `https://localhost:7100` (see `src/API/Properties/launchSettings.json`)
with Swagger UI at `/swagger`. Migrations also run automatically on startup
(`db.Database.Migrate()` in `Program.cs`), so once the connection string is correct the
schema is created for you.

If you'd rather not use EF Core migrations, `backend/Database/schema.sql` creates the
same tables and seed data directly in SQL Server Management Studio / `sqlcmd`.

**Seed data** included so the app is immediately testable: 2 clients (ABC Traders,
XYZ Pvt Ltd) and 3 items (ITM001–ITM003).

## Running the frontend

Requires Node.js 18+.

```bash
cd frontend
npm install
cp .env.example .env      # set VITE_API_BASE_URL if your API runs on a different port
npm run dev
```

Opens at `http://localhost:5173`. CORS for this origin is already enabled in
`Program.cs` / `appsettings.json` (`Cors:AllowedOrigins`).

## API endpoints

| Method | Route                    | Purpose                                   |
|--------|---------------------------|--------------------------------------------|
| GET    | /api/clients               | List customers (Screen 1 dropdown)        |
| GET    | /api/clients/{id}           | Single customer (address auto-fill)       |
| GET    | /api/items                  | List items (Item Code / Description dropdown) |
| GET    | /api/salesorders             | List orders (Screen 2 grid)               |
| GET    | /api/salesorders/{id}         | One order + line items (reopen on Screen 1) |
| POST   | /api/salesorders              | Create a new order                        |
| PUT    | /api/salesorders/{id}          | Update an existing order                  |

## Notes

- Amounts are recalculated server-side on save (never trusted from the client) to keep
  data integrity.
- Printing (spec item 8, Screen 1) isn't wired up yet — the cleanest place to add it is a
  "Print" button on Screen 1 that calls `window.print()` on a print-styled view, or a
  dedicated PDF endpoint using a reporting library (e.g. QuestPDF) if a formal printed
  layout is required. Happy to add either if you'd like it included.

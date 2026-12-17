# Operations & Supply Chain Command Center

A premium, static, interactive portfolio demonstration by **Tamer M. Hafez**.

> **Portfolio Demonstration – Illustrative Data – Not a Live ERP System.**

## Preview locally

No build process, backend, database, API key or external service is required.

### Option 1 — Open directly

Open `index.html` in a modern browser.

### Option 2 — Use a local server

From the project root:

```bash
python3 -m http.server 4180 --bind 0.0.0.0
```

Then open:

```text
http://localhost:4180/command-center/
```

Or from inside this folder:

```bash
python3 -m http.server 4180 --bind 0.0.0.0
```

Then open:

```text
http://localhost:4180/
```

## Included modules

1. Executive Overview
2. Operations Management
3. Task Management
4. Team Performance
5. Procurement Management
6. Supplier Performance
7. Inventory Control
8. Warehouse Management
9. Supply Chain Control Tower
10. Reports & Business Analytics
11. Process Workflows
12. Management Approvals

## Interactive behavior

- Collapsible sidebar navigation
- Global search across modules, tasks, suppliers, SKUs and purchase orders
- English default language with Arabic switching and full RTL layout
- Light and dark themes
- Dashboard period filter
- Kanban, table and calendar task views
- Demo task creation and status updates
- Sortable tables
- Status filters
- Detail modals
- Demo inventory receiving, issuing, transfer and adjustment
- Demo management approvals
- CSV export for practical reports

All actions are demonstration behavior only. No live transaction is created.

## Data and storage

- All records and figures are fictional demonstration data.
- No real company, employee, supplier or transaction data is used.
- Theme, language, task changes, custom demo tasks, approvals and inventory adjustments are stored in the browser's LocalStorage only.
- Clearing browser storage resets the demonstration.
- No IP address, GPS or precise location is collected.
- The prototype does not connect to ERP, Odoo, Power BI or any external system.

## Files

```text
index.html   Application shell
styles.css   Responsive enterprise interface and themes
data.js      Fictional demonstration dataset
app.js       Vanilla JavaScript rendering and interactions
README.md    Preview and usage instructions
```

## Future expansion

The module renderer is separated by module ID, so future portfolio modules such as Production Planning, Demand Forecasting, S&OP, MRP, Financial Control, Budget Management, HR & Workforce, Maintenance, AI Business Analytics or ERP Integration concepts can be added without rebuilding the whole interface.

No advanced integrations are implemented in this version.

## Author

**Tamer M. Hafez**  
Operations & Supply Chain Leader  
Manufacturing | FMCG | Distribution | Procurement | Inventory | Digital Transformation

LinkedIn: https://www.linkedin.com/in/tamer-moh-hafez/

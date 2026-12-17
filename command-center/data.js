/* Fictional demonstration dataset only. No real company or transaction data. */
window.COMMAND_CENTER_DATA = {
  profile: {
    name: 'Tamer M. Hafez',
    position: 'Operations & Supply Chain Leader',
    sectors: 'Manufacturing | FMCG | Distribution | Procurement | Inventory | Digital Transformation',
    experience: '18+ years across Egypt and Saudi Arabia',
    highlights: [
      'Doubled plant output within three years',
      'Improved throughput by 30% without additional labor overhead',
      'Reduced material waste by 20%',
      'Achieved 95%+ inventory accuracy',
      'Reduced assembly errors by 40%',
      'Managed cross-functional teams of 50+ employees',
      'ERP, Odoo, Power BI, KPI Management and Process Optimization',
      'PMP certified'
    ],
    linkedin: 'https://www.linkedin.com/in/tamer-moh-hafez/'
  },
  modules: [
    { id: 'overview', en: 'Executive Overview', ar: 'نظرة عامة تنفيذية', icon: '▦' },
    { id: 'operations', en: 'Operations Management', ar: 'إدارة العمليات', icon: '⚙' },
    { id: 'tasks', en: 'Task Management', ar: 'إدارة المهام', icon: '✓' },
    { id: 'team', en: 'Team Performance', ar: 'أداء الفريق', icon: '♟' },
    { id: 'procurement', en: 'Procurement Management', ar: 'إدارة المشتريات', icon: '▤' },
    { id: 'suppliers', en: 'Supplier Performance', ar: 'أداء الموردين', icon: '◎' },
    { id: 'inventory', en: 'Inventory Control', ar: 'التحكم في المخزون', icon: '▣' },
    { id: 'warehouse', en: 'Warehouse Management', ar: 'إدارة المستودعات', icon: '⌂' },
    { id: 'control-tower', en: 'Supply Chain Control Tower', ar: 'برج مراقبة سلسلة الإمداد', icon: '◈' },
    { id: 'reports', en: 'Reports & Business Analytics', ar: 'التقارير وتحليلات الأعمال', icon: '▥' },
    { id: 'workflows', en: 'Process Workflows', ar: 'مسارات العمل', icon: '⇄' },
    { id: 'approvals', en: 'Management Approvals', ar: 'موافقات الإدارة', icon: '✔' }
  ],
  kpis: [
    { id: 'efficiency', en: 'Operational Efficiency', ar: 'كفاءة التشغيل', value: '92.4%', change: '+4.2%', trend: 'up', icon: '↗' },
    { id: 'completion', en: 'Task Completion Rate', ar: 'معدل إنجاز المهام', value: '86.0%', change: '+6.8%', trend: 'up', icon: '✓' },
    { id: 'overdue', en: 'Overdue Tasks', ar: 'المهام المتأخرة', value: '7', change: '-3', trend: 'down-good', icon: '!' },
    { id: 'spend', en: 'Procurement Spend', ar: 'إنفاق المشتريات', value: '4.82M', change: '+2.1%', trend: 'neutral', icon: '▤' },
    { id: 'otd', en: 'Supplier On-Time Delivery', ar: 'التسليم في الموعد', value: '94.2%', change: '+3.5%', trend: 'up', icon: '◎' },
    { id: 'accuracy', en: 'Inventory Accuracy', ar: 'دقة المخزون', value: '97.8%', change: '+1.4%', trend: 'up', icon: '▣' },
    { id: 'inventoryValue', en: 'Inventory Value', ar: 'قيمة المخزون', value: '12.6M', change: '-0.8%', trend: 'down-good', icon: '◫' },
    { id: 'lowStock', en: 'Low Stock Items', ar: 'أصناف منخفضة المخزون', value: '8', change: '-2', trend: 'down-good', icon: '!' },
    { id: 'availability', en: 'Material Availability', ar: 'توافر المواد', value: '93.5%', change: '+2.7%', trend: 'up', icon: '◈' },
    { id: 'warehouse', en: 'Warehouse Performance', ar: 'أداء المستودع', value: '96.1%', change: '+5.0%', trend: 'up', icon: '⌂' }
  ],
  trends: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    efficiency: [82, 84, 83, 87, 88, 89, 88, 91, 92, 91, 93, 92.4],
    delivery: [86, 88, 87, 90, 91, 90, 92, 93, 92, 94, 95, 94.2],
    accuracy: [93, 94, 94, 95, 95, 96, 96, 97, 97, 97, 98, 97.8]
  },
  tasks: [
    { id: 'TSK-101', title: 'Close December cycle-count variances', assignee: 'Mona Adel', department: 'Inventory', priority: 'High', due: '2026-12-11', status: 'progress', progress: 65, description: 'Reconcile the remaining twelve variance records and publish the adjusted stock balances.' },
    { id: 'TSK-102', title: 'Review packaging supplier quotations', assignee: 'Omar Khaled', department: 'Procurement', priority: 'High', due: '2026-12-10', status: 'review', progress: 90, description: 'Compare three quotations against quality, lead time and total landed cost.' },
    { id: 'TSK-103', title: 'Update warehouse slotting plan', assignee: 'Sara Nabil', department: 'Warehouse', priority: 'Medium', due: '2026-12-14', status: 'progress', progress: 40, description: 'Optimize fast-moving SKU locations and reduce pick travel time.' },
    { id: 'TSK-104', title: 'Approve emergency raw-material PO', assignee: 'Tamer M. Hafez', department: 'Management', priority: 'Critical', due: '2026-12-09', status: 'overdue', progress: 75, description: 'Approve the emergency purchase order required to protect the production schedule.' },
    { id: 'TSK-105', title: 'Publish weekly OTIF scorecard', assignee: 'Youssef Ali', department: 'Supply Chain', priority: 'Medium', due: '2026-12-13', status: 'backlog', progress: 10, description: 'Consolidate supplier delivery performance and issue the weekly scorecard.' },
    { id: 'TSK-106', title: 'Validate barcode master data', assignee: 'Nourhan Samir', department: 'Inventory', priority: 'Low', due: '2026-12-18', status: 'backlog', progress: 0, description: 'Check barcode uniqueness and mapping for newly created SKUs.' },
    { id: 'TSK-107', title: 'Run line-efficiency review', assignee: 'Ahmed Fathy', department: 'Operations', priority: 'High', due: '2026-12-12', status: 'progress', progress: 55, description: 'Review line losses and agree corrective actions with area supervisors.' },
    { id: 'TSK-108', title: 'Complete supplier risk refresh', assignee: 'Omar Khaled', department: 'Procurement', priority: 'Medium', due: '2026-12-16', status: 'review', progress: 85, description: 'Refresh financial, capacity and geographic risk indicators for strategic suppliers.' },
    { id: 'TSK-109', title: 'Release December training plan', assignee: 'HR Coordinator', department: 'Operations', priority: 'Low', due: '2026-12-15', status: 'done', progress: 100, description: 'Publish the cross-functional training calendar and attendance tracker.' },
    { id: 'TSK-110', title: 'Reconcile goods-receipt notes', assignee: 'Sara Nabil', department: 'Warehouse', priority: 'High', due: '2026-12-10', status: 'done', progress: 100, description: 'Match received quantities to purchase orders and close open GRNs.' },
    { id: 'TSK-111', title: 'Prepare S&OP input pack', assignee: 'Youssef Ali', department: 'Supply Chain', priority: 'Medium', due: '2026-12-17', status: 'backlog', progress: 15, description: 'Prepare demand, supply and inventory assumptions for the monthly planning review.' },
    { id: 'TSK-112', title: 'Calibrate warehouse scanners', assignee: 'Nourhan Samir', department: 'Warehouse', priority: 'Low', due: '2026-12-19', status: 'done', progress: 100, description: 'Complete device calibration and confirm sync with the demo inventory register.' }
  ],
  team: [
    { id: 'TM-01', name: 'Mona Adel', role: 'Inventory Lead', department: 'Inventory', workload: 82, tasks: 8, performance: 94, attendance: 98 },
    { id: 'TM-02', name: 'Omar Khaled', role: 'Procurement Manager', department: 'Procurement', workload: 88, tasks: 10, performance: 91, attendance: 97 },
    { id: 'TM-03', name: 'Sara Nabil', role: 'Warehouse Supervisor', department: 'Warehouse', workload: 76, tasks: 7, performance: 96, attendance: 99 },
    { id: 'TM-04', name: 'Youssef Ali', role: 'Supply Chain Planner', department: 'Supply Chain', workload: 84, tasks: 9, performance: 89, attendance: 96 },
    { id: 'TM-05', name: 'Ahmed Fathy', role: 'Operations Manager', department: 'Operations', workload: 91, tasks: 11, performance: 93, attendance: 98 },
    { id: 'TM-06', name: 'Nourhan Samir', role: 'Master Data Specialist', department: 'Inventory', workload: 68, tasks: 6, performance: 95, attendance: 99 }
  ],
  operations: {
    departments: [
      { name: 'Production', efficiency: 93, output: 28400, target: 30000, downtime: 3.2 },
      { name: 'Packaging', efficiency: 89, output: 26200, target: 28000, downtime: 4.8 },
      { name: 'Quality', efficiency: 96, output: 27150, target: 27500, downtime: 1.1 },
      { name: 'Maintenance', efficiency: 91, output: 148, target: 160, downtime: 2.4 },
      { name: 'Warehouse', efficiency: 96, output: 1820, target: 1900, downtime: 0.8 }
    ],
    bottlenecks: [
      { area: 'Packaging Line 2', impact: 'High', reason: 'Changeover time above standard', owner: 'Ahmed Fathy' },
      { area: 'Inbound Inspection', impact: 'Medium', reason: 'Two deliveries awaiting quality release', owner: 'Quality Lead' },
      { area: 'Cycle Counting', impact: 'Medium', reason: 'Twelve variance records open', owner: 'Mona Adel' }
    ]
  },
  requisitions: [
    { id: 'PR-2041', item: 'Industrial packaging film', quantity: '8,000 rolls', requestedBy: 'Packaging Manager', neededBy: '2026-12-15', status: 'Awaiting Approval', value: 96000 },
    { id: 'PR-2042', item: 'Hydraulic oil ISO 46', quantity: '1,200 liters', requestedBy: 'Maintenance Lead', neededBy: '2026-12-12', status: 'Quotation Review', value: 42000 },
    { id: 'PR-2043', item: 'Corrugated cartons', quantity: '20,000 pcs', requestedBy: 'Warehouse Supervisor', neededBy: '2026-12-18', status: 'Approved', value: 158000 },
    { id: 'PR-2044', item: 'Safety gloves', quantity: '2,500 pairs', requestedBy: 'HSE Lead', neededBy: '2026-12-20', status: 'Draft', value: 27500 },
    { id: 'PR-2045', item: 'Steel fasteners', quantity: '18,000 pcs', requestedBy: 'Production Planner', neededBy: '2026-12-11', status: 'PO Issued', value: 73500 },
    { id: 'PR-2046', item: 'Cleaning chemicals', quantity: '600 liters', requestedBy: 'Sanitation Lead', neededBy: '2026-12-22', status: 'Draft', value: 19800 }
  ],
  purchaseOrders: [
    { id: 'PO-3098', supplier: 'Nile Industrial Supplies', pr: 'PR-2045', value: 73500, issued: '2026-12-05', delivery: '2026-12-11', status: 'In Transit' },
    { id: 'PO-3097', supplier: 'Delta Packaging', pr: 'PR-2043', value: 158000, issued: '2026-12-03', delivery: '2026-12-16', status: 'Confirmed' },
    { id: 'PO-3096', supplier: 'Atlas Lubricants', pr: 'PR-2042', value: 42000, issued: '2026-12-02', delivery: '2026-12-10', status: 'Delayed' },
    { id: 'PO-3095', supplier: 'Cairo Safety Solutions', pr: 'PR-2041', value: 96000, issued: '2026-12-01', delivery: '2026-12-14', status: 'Confirmed' },
    { id: 'PO-3094', supplier: 'Modern Factory Consumables', pr: 'PR-2040', value: 64000, issued: '2026-11-27', delivery: '2026-12-08', status: 'Received' },
    { id: 'PO-3093', supplier: 'Nile Industrial Supplies', pr: 'PR-2039', value: 118000, issued: '2026-11-24', delivery: '2026-12-06', status: 'Received' }
  ],
  quotations: [
    { id: 'Q-801', supplier: 'Nile Industrial Supplies', unitPrice: 11.8, leadTime: 7, moq: '4,000', payment: '30 days', score: 88 },
    { id: 'Q-802', supplier: 'Delta Packaging', unitPrice: 12.1, leadTime: 5, moq: '5,000', payment: '45 days', score: 92 },
    { id: 'Q-803', supplier: 'Royal Pack Materials', unitPrice: 10.9, leadTime: 10, moq: '8,000', payment: 'Advance', score: 79 },
    { id: 'Q-804', supplier: 'Alexandria Films', unitPrice: 12.4, leadTime: 6, moq: '3,000', payment: '30 days', score: 90 }
  ],
  suppliers: [
    { id: 'SUP-01', name: 'Nile Industrial Supplies', category: 'Raw Materials', onTime: 96, quality: 98, leadTime: 7, price: 92, risk: 'Low', score: 94 },
    { id: 'SUP-02', name: 'Delta Packaging', category: 'Packaging', onTime: 92, quality: 95, leadTime: 5, price: 88, risk: 'Low', score: 92 },
    { id: 'SUP-03', name: 'Atlas Lubricants', category: 'Maintenance', onTime: 78, quality: 94, leadTime: 12, price: 90, risk: 'High', score: 71 },
    { id: 'SUP-04', name: 'Cairo Safety Solutions', category: 'HSE', onTime: 97, quality: 99, leadTime: 4, price: 84, risk: 'Low', score: 96 },
    { id: 'SUP-05', name: 'Royal Pack Materials', category: 'Packaging', onTime: 85, quality: 90, leadTime: 10, price: 96, risk: 'Medium', score: 82 },
    { id: 'SUP-06', name: 'Modern Factory Consumables', category: 'Consumables', onTime: 93, quality: 96, leadTime: 6, price: 89, risk: 'Low', score: 91 }
  ],
  inventory: [
    { id: 'RM-1001', name: 'Primary resin', category: 'Raw Material', warehouse: 'Main Store', stock: 18500, min: 12000, max: 30000, safety: 8000, unitCost: 3.2, status: 'Healthy' },
    { id: 'PK-2001', name: 'Industrial packaging film', category: 'Packaging', warehouse: 'Packaging Store', stock: 4200, min: 5000, max: 15000, safety: 3500, unitCost: 11.8, status: 'Low Stock' },
    { id: 'PK-2002', name: 'Corrugated cartons', category: 'Packaging', warehouse: 'FG Warehouse', stock: 24500, min: 15000, max: 40000, safety: 10000, unitCost: 7.9, status: 'Healthy' },
    { id: 'RM-1002', name: 'Hydraulic oil ISO 46', category: 'Raw Material', warehouse: 'Maintenance Store', stock: 280, min: 400, max: 1200, safety: 250, unitCost: 35, status: 'Low Stock' },
    { id: 'SF-3001', name: 'Steel fasteners M8', category: 'Components', warehouse: 'Main Store', stock: 16000, min: 10000, max: 25000, safety: 7000, unitCost: 4.1, status: 'Healthy' },
    { id: 'HS-4001', name: 'Safety gloves', category: 'HSE', warehouse: 'HSE Store', stock: 1800, min: 1500, max: 5000, safety: 1000, unitCost: 11, status: 'Healthy' },
    { id: 'CL-5001', name: 'Cleaning chemicals', category: 'Consumables', warehouse: 'Sanitation Store', stock: 160, min: 200, max: 600, safety: 120, unitCost: 33, status: 'Low Stock' },
    { id: 'FG-6001', name: 'Finished product A', category: 'Finished Good', warehouse: 'FG Warehouse', stock: 9800, min: 6000, max: 18000, safety: 4000, unitCost: 42, status: 'Healthy' },
    { id: 'FG-6002', name: 'Finished product B', category: 'Finished Good', warehouse: 'FG Warehouse', stock: 1250, min: 2000, max: 9000, safety: 1500, unitCost: 58, status: 'Low Stock' },
    { id: 'CP-7001', name: 'Labels and stickers', category: 'Packaging', warehouse: 'Packaging Store', stock: 32000, min: 20000, max: 50000, safety: 12000, unitCost: 1.4, status: 'Slow Moving' }
  ],
  movements: [
    { id: 'GRN-5521', type: 'Receipt', sku: 'PK-2002', quantity: '+8,000', from: 'Delta Packaging', to: 'FG Warehouse', date: '2026-12-09', status: 'Posted' },
    { id: 'GI-5520', type: 'Issue', sku: 'RM-1001', quantity: '-2,400', from: 'Main Store', to: 'Production Line 1', date: '2026-12-09', status: 'Posted' },
    { id: 'WT-5519', type: 'Transfer', sku: 'SF-3001', quantity: '1,500', from: 'Main Store', to: 'Line-side Store', date: '2026-12-08', status: 'Posted' },
    { id: 'ADJ-5518', type: 'Adjustment', sku: 'CP-7001', quantity: '-120', from: 'Cycle Count', to: 'Packaging Store', date: '2026-12-08', status: 'Approved' },
    { id: 'GRN-5517', type: 'Receipt', sku: 'HS-4001', quantity: '+2,000', from: 'Cairo Safety Solutions', to: 'HSE Store', date: '2026-12-07', status: 'Posted' },
    { id: 'GI-5516', type: 'Issue', sku: 'PK-2001', quantity: '-600', from: 'Packaging Store', to: 'Packaging Line 2', date: '2026-12-07', status: 'Posted' }
  ],
  shortages: [
    { sku: 'PK-2001', item: 'Industrial packaging film', available: 4200, required: 9000, gap: 4800, impact: 'Packaging Line 2', eta: '2026-12-14' },
    { sku: 'RM-1002', item: 'Hydraulic oil ISO 46', available: 280, required: 600, gap: 320, impact: 'Maintenance', eta: '2026-12-10' },
    { sku: 'FG-6002', item: 'Finished product B', available: 1250, required: 3200, gap: 1950, impact: 'Customer Orders', eta: '2026-12-16' },
    { sku: 'CL-5001', item: 'Cleaning chemicals', available: 160, required: 400, gap: 240, impact: 'Sanitation', eta: '2026-12-20' }
  ],
  delays: [
    { po: 'PO-3096', supplier: 'Atlas Lubricants', item: 'Hydraulic oil ISO 46', promised: '2026-12-08', forecast: '2026-12-11', days: 3, impact: 'High' },
    { po: 'PO-3091', supplier: 'Royal Pack Materials', item: 'Packaging film', promised: '2026-12-06', forecast: '2026-12-12', days: 6, impact: 'High' },
    { po: 'PO-3088', supplier: 'Regional Components', item: 'Sensor assemblies', promised: '2026-12-05', forecast: '2026-12-10', days: 5, impact: 'Medium' },
    { po: 'PO-3084', supplier: 'Nile Industrial Supplies', item: 'Steel fasteners', promised: '2026-12-03', forecast: '2026-12-09', days: 6, impact: 'Low' }
  ],
  risks: [
    { supplier: 'Atlas Lubricants', risk: 'Delivery reliability', level: 'High', mitigation: 'Expedite shipment and qualify alternate source' },
    { supplier: 'Royal Pack Materials', risk: 'Lead-time volatility', level: 'Medium', mitigation: 'Increase safety stock and confirm capacity' },
    { supplier: 'Regional Components', risk: 'Single-source dependency', level: 'High', mitigation: 'Launch alternate supplier qualification' },
    { supplier: 'Delta Packaging', risk: 'Price increase notice', level: 'Low', mitigation: 'Negotiate annual price agreement' }
  ],
  activities: [
    { time: '10:24', user: 'Mona Adel', action: 'Posted cycle-count adjustment ADJ-5518', module: 'Inventory' },
    { time: '09:58', user: 'Omar Khaled', action: 'Submitted quotation comparison for PR-2041', module: 'Procurement' },
    { time: '09:41', user: 'Sara Nabil', action: 'Confirmed goods receipt GRN-5521', module: 'Warehouse' },
    { time: '09:15', user: 'Ahmed Fathy', action: 'Updated line-efficiency action plan', module: 'Operations' },
    { time: '08:52', user: 'Youssef Ali', action: 'Published material availability snapshot', module: 'Control Tower' },
    { time: '08:30', user: 'System Demo', action: 'Generated illustrative daily KPI summary', module: 'Reports' }
  ],
  priorities: [
    { title: 'Protect packaging continuity', owner: 'Omar Khaled', due: '2026-12-10', level: 'Critical' },
    { title: 'Close overdue maintenance PO', owner: 'Tamer M. Hafez', due: '2026-12-09', level: 'Critical' },
    { title: 'Reduce Line 2 changeover time', owner: 'Ahmed Fathy', due: '2026-12-12', level: 'High' },
    { title: 'Clear inventory variance backlog', owner: 'Mona Adel', due: '2026-12-11', level: 'High' }
  ],
  workflows: [
    { id: 'WF-01', name: 'Purchase Requisition to Goods Receipt', en: 'Purchase Requisition to Goods Receipt', ar: 'من طلب الشراء إلى استلام البضاعة', owner: 'Procurement', steps: ['Purchase Requisition', 'Review', 'Quotations', 'Comparison', 'Approval', 'Purchase Order', 'Delivery', 'Goods Receipt'], active: 5, sla: '5.2 days' },
    { id: 'WF-02', name: 'Inventory Adjustment', en: 'Inventory Adjustment', ar: 'تسوية المخزون', owner: 'Inventory', steps: ['Count Entry', 'Variance Review', 'Supervisor Approval', 'Stock Adjustment', 'Audit Trail'], active: 3, sla: '1.4 days' },
    { id: 'WF-03', name: 'Supplier Onboarding', en: 'Supplier Onboarding', ar: 'إضافة مورد جديد', owner: 'Procurement', steps: ['Document Collection', 'Compliance Review', 'Quality Audit', 'Risk Assessment', 'Approval', 'Activation'], active: 4, sla: '8.1 days' },
    { id: 'WF-04', name: 'Operational Exception', en: 'Operational Exception', ar: 'استثناء تشغيلي', owner: 'Operations', steps: ['Exception Raised', 'Impact Assessment', 'Containment', 'Root Cause', 'Corrective Action', 'Closure'], active: 2, sla: '2.7 days' }
  ],
  approvals: [
    { id: 'APR-501', title: 'Emergency raw-material purchase order', type: 'Procurement', requester: 'Omar Khaled', amount: '186,000', date: '2026-12-09', status: 'Pending', priority: 'Critical' },
    { id: 'APR-502', title: 'Packaging line overtime plan', type: 'Operations', requester: 'Ahmed Fathy', amount: '42,500', date: '2026-12-09', status: 'Pending', priority: 'High' },
    { id: 'APR-503', title: 'Inventory adjustment above threshold', type: 'Inventory', requester: 'Mona Adel', amount: '18,700', date: '2026-12-08', status: 'Pending', priority: 'Medium' },
    { id: 'APR-504', title: 'Alternate supplier qualification budget', type: 'Procurement', requester: 'Omar Khaled', amount: '65,000', date: '2026-12-08', status: 'Approved', priority: 'High' },
    { id: 'APR-505', title: 'Warehouse scanner replacement', type: 'Warehouse', requester: 'Sara Nabil', amount: '31,200', date: '2026-12-07', status: 'Rejected', priority: 'Low' }
  ]
};

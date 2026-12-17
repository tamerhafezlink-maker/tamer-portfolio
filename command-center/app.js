(function () {
  'use strict';

  const DATA = window.COMMAND_CENTER_DATA;
  const I18N = {
    en: {
      demoRibbon: 'PORTFOLIO DEMONSTRATION · ILLUSTRATIVE DATA · NOT A LIVE ERP SYSTEM',
      demoMode: 'DEMO MODE',
      sidebarNote: 'Static portfolio prototype. No live company data.',
      searchPlaceholder: 'Search modules, tasks, suppliers, SKUs…',
      demoData: 'DEMO DATA',
      footerNote: 'Portfolio Demonstration · Illustrative Data · Not a Live ERP System',
      workspace: 'Workspace',
      overviewTitle: 'Operations & Supply Chain Command Center',
      overviewSubtitle: 'A Practical Framework for Operational Excellence, Visibility, and Performance Control.',
      overviewIntro: 'An interactive executive management concept demonstrating how operational activities, procurement, inventory, warehousing, and supply chain processes can be connected through one centralized management environment.',
      demoNote: 'Portfolio Demonstration – Illustrative Data – Not a Live ERP System.',
      aboutAuthor: 'About the Author',
      authorRole: 'Operations & Supply Chain Leadership',
      authorExperience: '18+ years across Egypt and Saudi Arabia',
      linkedin: 'LinkedIn profile',
      performanceTrend: 'Performance Trend',
      performanceTrendNote: 'Illustrative monthly performance indices',
      last7Days: 'Last 7 periods',
      last30Days: 'Last 30 periods',
      last90Days: 'Last 90 periods',
      alerts: 'Operational Alerts',
      alertsNote: 'Exceptions requiring management attention',
      recentActivity: 'Recent Activity',
      priorities: 'Operational Priorities',
      executiveSummary: 'Executive Summary',
      executiveSummaryText: 'The demonstration shows a connected operating model: demand and requirements flow into procurement, supplier execution, goods receipt, inventory availability and operational readiness. Exceptions are surfaced early so management can prioritize action.',
      efficiency: 'Operational Efficiency',
      delivery: 'On-Time Delivery',
      accuracy: 'Inventory Accuracy',
      viewDetails: 'Details',
      close: 'Close',
      cancel: 'Cancel',
      save: 'Save',
      demoAction: 'Demonstration action only. No live transaction is created.',
      operationsTitle: 'Operations Management',
      operationsSubtitle: 'Monitor process health, output, downtime and cross-functional execution.',
      plannedOutput: 'Planned Output',
      downtimeHours: 'Downtime Hours',
      overdueTasks: 'Overdue Tasks',
      department: 'Department',
      output: 'Output',
      target: 'Target',
      downtime: 'Downtime',
      bottlenecks: 'Operational Bottlenecks',
      impact: 'Impact',
      reason: 'Reason',
      owner: 'Owner',
      operationalSummary: 'Operating Rhythm',
      operationalSummaryText: 'Daily tier meetings focus on safety, quality, delivery, cost and morale. Exceptions are assigned an owner, a due date and a verified corrective action.',
      tasksTitle: 'Task Management',
      tasksSubtitle: 'Create, assign, prioritize and track demonstration tasks across teams.',
      newTask: 'New Task',
      kanban: 'Kanban',
      tableView: 'Table',
      calendarView: 'Calendar',
      allStatuses: 'All statuses',
      allDepartments: 'All departments',
      task: 'Task',
      assignee: 'Assignee',
      priority: 'Priority',
      dueDate: 'Due Date',
      status: 'Status',
      progress: 'Progress',
      filterByStatus: 'Filter by status',
      filterByDepartment: 'Filter by department',
      demoNotice: 'Demonstration notice',
      toggleNavigation: 'Toggle navigation',
      switchLanguage: 'Switch language',
      toggleTheme: 'Toggle theme',
      completion: 'Task Completion Rate',
      actions: 'Actions',
      noTasks: 'No matching demonstration tasks.',
      taskCreated: 'Demo task created.',
      taskStatusUpdated: 'Demo task status updated.',
      backlog: 'Backlog',
      inProgress: 'In Progress',
      inReview: 'In Review',
      overdue: 'Overdue',
      done: 'Done',
      taskTitle: 'Task title',
      description: 'Description',
      createTask: 'Create demo task',
      teamTitle: 'Team Performance',
      teamSubtitle: 'Visualize workload, delivery performance and attendance across functions.',
      teamMember: 'Team Member',
      role: 'Role',
      workload: 'Workload',
      performance: 'Performance',
      attendance: 'Attendance',
      activeTasks: 'Active Tasks',
      procurementTitle: 'Procurement Management',
      procurementSubtitle: 'Follow the complete requisition-to-receipt workflow with illustrative records.',
      requisitions: 'Requisitions',
      purchaseOrders: 'Purchase Orders',
      quotations: 'Quotations',
      prRegister: 'Purchase Requisition Register',
      poRegister: 'Purchase Order Register',
      quotationComparison: 'Quotation Comparison',
      spendAnalytics: 'Procurement Spend Analytics',
      supplier: 'Supplier',
      value: 'Value',
      deliveryDate: 'Delivery Date',
      approvalStatus: 'Approval Status',
      unitPrice: 'Unit Price',
      leadTime: 'Lead Time',
      moq: 'MOQ',
      paymentTerms: 'Payment Terms',
      score: 'Score',
      requestedBy: 'Requested By',
      neededBy: 'Needed By',
      item: 'Item',
      quantity: 'Quantity',
      suppliersTitle: 'Supplier Performance',
      suppliersSubtitle: 'Evaluate delivery, quality, lead time, price and risk using demo scorecards.',
      supplierScorecard: 'Supplier Scorecard',
      onTimeDelivery: 'On-Time Delivery',
      quality: 'Quality',
      priceCompetitiveness: 'Price Competitiveness',
      risk: 'Risk',
      category: 'Category',
      inventoryTitle: 'Inventory Control',
      inventorySubtitle: 'Monitor stock balances, valuation, reorder levels and inventory exceptions.',
      sku: 'SKU',
      warehouse: 'Warehouse',
      stock: 'Stock',
      min: 'Min',
      max: 'Max',
      safetyStock: 'Safety Stock',
      unitCost: 'Unit Cost',
      inventoryValue: 'Inventory Value',
      lowStockAlerts: 'Low Stock Alerts',
      receive: 'Receive',
      issue: 'Issue',
      transfer: 'Transfer',
      adjust: 'Adjust',
      movementType: 'Movement Type',
      movementPosted: 'Demo inventory movement posted.',
      inventoryUpdated: 'Demo inventory updated.',
      warehouseTitle: 'Warehouse Management',
      warehouseSubtitle: 'Demonstrate receiving, issuing, transfers and stock adjustments across locations.',
      movements: 'Warehouse Movements',
      from: 'From',
      to: 'To',
      date: 'Date',
      receiving: 'Goods Receiving',
      issuing: 'Goods Issuing',
      controlTowerTitle: 'Supply Chain Control Tower',
      controlTowerSubtitle: 'Connect demand, procurement, delivery, inventory and operational availability in one view.',
      demand: 'Demand / Requirement',
      procurementRequest: 'Procurement Request',
      purchaseOrder: 'Purchase Order',
      delivery: 'Delivery',
      goodsReceipt: 'Goods Receipt',
      inventoryUpdate: 'Inventory Update',
      operationalAvailability: 'Operational Availability',
      criticalShortages: 'Critical Shortages',
      delayedDeliveries: 'Delayed Deliveries',
      supplierRisks: 'Supplier Risks',
      materialAvailability: 'Material Availability',
      replenishment: 'Replenishment Requirements',
      operationalExceptions: 'Operational Exceptions',
      available: 'Available',
      required: 'Required',
      gap: 'Gap',
      eta: 'ETA',
      reportsTitle: 'Reports & Business Analytics',
      reportsSubtitle: 'Filter illustrative datasets and export demonstration reports as CSV.',
      operationsReport: 'Operations',
      procurementReport: 'Procurement',
      inventoryReport: 'Inventory',
      supplyChainReport: 'Supply Chain',
      exportCSV: 'Export CSV',
      spendAnalysis: 'Spend Analysis',
      inventoryTurnover: 'Inventory Turnover',
      daysOnHand: 'Days on Hand',
      slowMoving: 'Slow-Moving Stock',
      shortageAnalysis: 'Shortage Analysis',
      workflowsTitle: 'Process Workflows',
      workflowsSubtitle: 'Show how cross-functional processes move through controlled stages and approvals.',
      processOwner: 'Process Owner',
      activeStep: 'Active Step',
      sla: 'SLA',
      viewWorkflow: 'View Workflow',
      approvalsTitle: 'Management Approvals',
      approvalsSubtitle: 'Demonstrate approval routing, decisions and management oversight.',
      pending: 'Pending',
      approved: 'Approved',
      rejected: 'Rejected',
      approve: 'Approve',
      reject: 'Reject',
      requester: 'Requester',
      amount: 'Amount',
      approvalUpdated: 'Demo approval status updated.',
      all: 'All',
      high: 'High',
      medium: 'Medium',
      low: 'Low',
      critical: 'Critical',
      healthy: 'Healthy',
      lowStock: 'Low Stock',
      slowMovingStatus: 'Slow Moving',
      confirmed: 'Confirmed',
      inTransit: 'In Transit',
      received: 'Received',
      draft: 'Draft',
      awaitingApproval: 'Awaiting Approval',
      quotationReview: 'Quotation Review',
      poIssued: 'PO Issued',
      delayed: 'Delayed',
      notCollected: 'Not collected',
      filter: 'Filter',
      reset: 'Reset',
      updated: 'Updated',
      total: 'Total',
      days: 'days',
      noResults: 'No results',
      searchResults: 'Search results',
      module: 'Module',
      record: 'Record',
      open: 'Open',
      demoDataOnly: 'All figures are fictional demonstration data.',
      currentPeriod: 'Selected period',
      productivity: 'Productivity',
      workloadDistribution: 'Workload Distribution',
      inventoryByCategory: 'Inventory Value by Category',
      supplierSpend: 'Spend by Supplier',
      otd: 'On-Time Delivery',
      delayedOrders: 'Delayed Orders',
      stockStatus: 'Stock Status',
      movement: 'Movement',
      reference: 'Reference',
      decision: 'Decision',
      submitted: 'Submitted',
      workflow: 'Workflow',
      step: 'Step',
      completed: 'Completed',
      remaining: 'Remaining',
      openTask: 'Open task',
      openSupplier: 'Open supplier',
      openSku: 'Open SKU',
      openPO: 'Open purchase order',
      noDescription: 'No additional description provided.',
      city: 'City',
      country: 'Country',
      demoLocation: 'Location is not collected in this standalone prototype.'
    },
    ar: {
      demoRibbon: 'عرض بورتفوليو · بيانات توضيحية · ليس نظام ERP حقيقي',
      demoMode: 'وضع تجريبي',
      sidebarNote: 'نموذج بورتفوليو ثابت. لا توجد بيانات شركة حقيقية.',
      searchPlaceholder: 'ابحث في الوحدات والمهام والموردين والأصناف…',
      demoData: 'بيانات تجريبية',
      footerNote: 'عرض بورتفوليو · بيانات توضيحية · ليس نظام ERP حقيقي',
      workspace: 'مساحة العمل',
      overviewTitle: 'مركز قيادة العمليات وسلسلة الإمداد',
      overviewSubtitle: 'إطار عملي للتميز التشغيلي والرؤية والتحكم في الأداء.',
      overviewIntro: 'مفهوم تفاعلي للإدارة التنفيذية يوضح كيف يمكن ربط أنشطة التشغيل والمشتريات والمخزون والمستودعات وسلسلة الإمداد داخل بيئة إدارة مركزية واحدة.',
      demoNote: 'عرض بورتفوليو – بيانات توضيحية – ليس نظام ERP حقيقي.',
      aboutAuthor: 'عن المؤلف',
      authorRole: 'قيادة العمليات وسلسلة الإمداد',
      authorExperience: 'أكثر من 18 عامًا في مصر والسعودية',
      linkedin: 'ملف LinkedIn',
      performanceTrend: 'اتجاه الأداء',
      performanceTrendNote: 'مؤشرات أداء شهرية توضيحية',
      last7Days: 'آخر 7 فترات',
      last30Days: 'آخر 30 فترة',
      last90Days: 'آخر 90 فترة',
      alerts: 'تنبيهات تشغيلية',
      alertsNote: 'استثناءات تحتاج انتباه الإدارة',
      recentActivity: 'أحدث الأنشطة',
      priorities: 'الأولويات التشغيلية',
      executiveSummary: 'الملخص التنفيذي',
      executiveSummaryText: 'يوضح النموذج نموذج تشغيل متكامل: ينتقل الطلب إلى المشتريات، ثم تنفيذ المورد، واستلام البضاعة، وتوافر المخزون، والجاهزية التشغيلية. تظهر الاستثناءات مبكرًا حتى تتمكن الإدارة من ترتيب الإجراء.',
      efficiency: 'كفاءة التشغيل',
      delivery: 'التسليم في الموعد',
      accuracy: 'دقة المخزون',
      viewDetails: 'التفاصيل',
      close: 'إغلاق',
      cancel: 'إلغاء',
      save: 'حفظ',
      demoAction: 'إجراء تجريبي فقط. لا يتم إنشاء أي معاملة حقيقية.',
      operationsTitle: 'إدارة العمليات',
      operationsSubtitle: 'متابعة صحة العمليات والإنتاج والتوقف والتنفيذبين الوظيفي.',
      plannedOutput: 'الإنتاج المخطط',
      downtimeHours: 'ساعات التوقف',
      overdueTasks: 'المهام المتأخرة',
      department: 'الإدارة',
      output: 'الإنتاج',
      target: 'المستهدف',
      downtime: 'التوقف',
      bottlenecks: 'الاختناقات التشغيلية',
      impact: 'التأثير',
      reason: 'السبب',
      owner: 'المسؤول',
      operationalSummary: 'إيقاع التشغيل',
      operationalSummaryText: 'تركز الاجتماعات اليومية على السلامة والجودة والتسليم والتكلفة والمعنويات. يُعين لكل استثناء مسؤول وموعد نهائي وإجراء تصحيحي متحقق منه.',
      tasksTitle: 'إدارة المهام',
      tasksSubtitle: 'إنشاء المهام وتكليفها وترتيب أولوياتها ومتابعتها عبر الفرق.',
      newTask: 'مهمة جديدة',
      kanban: 'كانبان',
      tableView: 'جدول',
      calendarView: 'تقويم',
      allStatuses: 'كل الحالات',
      allDepartments: 'كل الإدارات',
      task: 'المهمة',
      assignee: 'المسؤول',
      priority: 'الأولوية',
      dueDate: 'تاريخ الاستحقاق',
      status: 'الحالة',
      progress: 'التقدم',
      filterByStatus: 'تصفية حسب الحالة',
      filterByDepartment: 'تصفية حسب القسم',
      demoNotice: 'ملاحظة العرض التوضيحي',
      toggleNavigation: 'تبديل قائمة التنقل',
      switchLanguage: 'تبديل اللغة',
      toggleTheme: 'تبديل المظهر',
      completion: 'معدل إنجاز المهام',
      actions: 'الإجراءات',
      noTasks: 'لا توجد مهام تجريبية مطابقة.',
      taskCreated: 'تم إنشاء مهمة تجريبية.',
      taskStatusUpdated: 'تم تحديث حالة المهمة التجريبية.',
      backlog: 'قائمة الانتظار',
      inProgress: 'قيد التنفيذ',
      inReview: 'قيد المراجعة',
      overdue: 'متأخرة',
      done: 'مكتملة',
      taskTitle: 'عنوان المهمة',
      description: 'الوصف',
      createTask: 'إنشاء مهمة تجريبية',
      teamTitle: 'أداء الفريق',
      teamSubtitle: 'عرض عبء العمل وأداء التسليم والحضور عبر الوظائف.',
      teamMember: 'عضو الفريق',
      role: 'الدور',
      workload: 'عبء العمل',
      performance: 'الأداء',
      attendance: 'الحضور',
      activeTasks: 'المهام النشطة',
      procurementTitle: 'إدارة المشتريات',
      procurementSubtitle: 'متابعة مسار طلب الشراء حتى الاستلام باستخدام سجلات توضيحية.',
      requisitions: 'طلبات الشراء',
      purchaseOrders: 'أوامر الشراء',
      quotations: 'عروض الأسعار',
      prRegister: 'سجل طلبات الشراء',
      poRegister: 'سجل أوامر الشراء',
      quotationComparison: 'مقارنة عروض الأسعار',
      spendAnalytics: 'تحليل إنفاق المشتريات',
      supplier: 'المورد',
      value: 'القيمة',
      deliveryDate: 'تاريخ التسليم',
      approvalStatus: 'حالة الموافقة',
      unitPrice: 'سعر الوحدة',
      leadTime: 'مدة التوريد',
      moq: 'الحد الأدنى للطلب',
      paymentTerms: 'شروط الدفع',
      score: 'التقييم',
      requestedBy: 'مقدم الطلب',
      neededBy: 'مطلوب في',
      item: 'الصنف',
      quantity: 'الكمية',
      suppliersTitle: 'أداء الموردين',
      suppliersSubtitle: 'تقييم التسليم والجودة ومدة التوريد والسعر والمخاطر باستخدام بطاقات توضيحية.',
      supplierScorecard: 'بطاقة تقييم المورد',
      onTimeDelivery: 'التسليم في الموعد',
      quality: 'الجودة',
      priceCompetitiveness: 'تنافسية السعر',
      risk: 'المخاطر',
      category: 'الفئة',
      inventoryTitle: 'التحكم في المخزون',
      inventorySubtitle: 'متابعة أرصدة المخزون والتقييم ومستويات إعادة الطلب والاستثناءات.',
      sku: 'الصنف',
      warehouse: 'المستودع',
      stock: 'الرصيد',
      min: 'الأدنى',
      max: 'الأعلى',
      safetyStock: 'مخزون الأمان',
      unitCost: 'تكلفة الوحدة',
      inventoryValue: 'قيمة المخزون',
      lowStockAlerts: 'تنبيهات انخفاض المخزون',
      receive: 'استلام',
      issue: 'صرف',
      transfer: 'تحويل',
      adjust: 'تسوية',
      movementType: 'نوع الحركة',
      movementPosted: 'تم تسجيل حركة مخزون تجريبية.',
      inventoryUpdated: 'تم تحديث المخزون التجريبي.',
      warehouseTitle: 'إدارة المستودعات',
      warehouseSubtitle: 'عرض الاستلام والصرف والتحويلات وتسويات المخزون بين المواقع.',
      movements: 'حركات المستودع',
      from: 'من',
      to: 'إلى',
      date: 'التاريخ',
      receiving: 'استلام البضائع',
      issuing: 'صرف البضائع',
      controlTowerTitle: 'برج مراقبة سلسلة الإمداد',
      controlTowerSubtitle: 'ربط الطلب والمشتريات والتسليم والمخزون والجاهزية التشغيلية في عرض واحد.',
      demand: 'الطلب / الاحتياج',
      procurementRequest: 'طلب الشراء',
      purchaseOrder: 'أمر الشراء',
      delivery: 'التسليم',
      goodsReceipt: 'استلام البضاعة',
      inventoryUpdate: 'تحديث المخزون',
      operationalAvailability: 'التوافر التشغيلي',
      criticalShortages: 'النواقص الحرجة',
      delayedDeliveries: 'التسليمات المتأخرة',
      supplierRisks: 'مخاطر الموردين',
      materialAvailability: 'توافر المواد',
      replenishment: 'متطلبات إعادة التزويد',
      operationalExceptions: 'الاستثناءات التشغيلية',
      available: 'المتاح',
      required: 'المطلوب',
      gap: 'الفجوة',
      eta: 'الوصول المتوقع',
      reportsTitle: 'التقارير وتحليلات الأعمال',
      reportsSubtitle: 'تصفية البيانات التوضيحية وتصدير تقارير تجريبية بصيغة CSV.',
      operationsReport: 'العمليات',
      procurementReport: 'المشتريات',
      inventoryReport: 'المخزون',
      supplyChainReport: 'سلسلة الإمداد',
      exportCSV: 'تصدير CSV',
      spendAnalysis: 'تحليل الإنفاق',
      inventoryTurnover: 'دوران المخزون',
      daysOnHand: 'أيام المخزون',
      slowMoving: 'المخزون الراكد',
      shortageAnalysis: 'تحليل النواقص',
      workflowsTitle: 'مسارات العمل',
      workflowsSubtitle: 'عرض كيفية انتقال العمليات بين الوظائف عبر مراحل وموافقات منظمة.',
      processOwner: 'مالك العملية',
      activeStep: 'المرحلة النشطة',
      sla: 'زمن الخدمة',
      viewWorkflow: 'عرض المسار',
      approvalsTitle: 'موافقات الإدارة',
      approvalsSubtitle: 'عرض توجيه الموافقات والقرارات والإشراف الإداري.',
      pending: 'قيد الانتظار',
      approved: 'تمت الموافقة',
      rejected: 'مرفوض',
      approve: 'موافقة',
      reject: 'رفض',
      requester: 'مقدم الطلب',
      amount: 'المبلغ',
      approvalUpdated: 'تم تحديث حالة الموافقة التجريبية.',
      all: 'الكل',
      high: 'عالية',
      medium: 'متوسطة',
      low: 'منخفضة',
      critical: 'حرجة',
      healthy: 'سليم',
      lowStock: 'مخزون منخفض',
      slowMovingStatus: 'راكد',
      confirmed: 'مؤكد',
      inTransit: 'قيد النقل',
      received: 'مستلم',
      draft: 'مسودة',
      awaitingApproval: 'بانتظار الموافقة',
      quotationReview: 'مراجعة العروض',
      poIssued: 'تم إصدار أمر الشراء',
      delayed: 'متأخر',
      notCollected: 'غير مسجل',
      filter: 'تصفية',
      reset: 'إعادة ضبط',
      updated: 'تحديث',
      total: 'الإجمالي',
      days: 'أيام',
      noResults: 'لا توجد نتائج',
      searchResults: 'نتائج البحث',
      module: 'الوحدة',
      record: 'السجل',
      open: 'فتح',
      demoDataOnly: 'جميع الأرقام بيانات تجريبية خيالية.',
      currentPeriod: 'الفترة المحددة',
      productivity: 'الإنتاجية',
      workloadDistribution: 'توزيع عبء العمل',
      inventoryByCategory: 'قيمة المخزون حسب الفئة',
      supplierSpend: 'الإنفاق حسب المورد',
      otd: 'التسليم في الموعد',
      delayedOrders: 'أوامر الشراء المتأخرة',
      stockStatus: 'حالة المخزون',
      movement: 'الحركة',
      reference: 'المرجع',
      decision: 'القرار',
      submitted: 'تاريخ التقديم',
      workflow: 'المسار',
      step: 'المرحلة',
      completed: 'مكتمل',
      remaining: 'متبقي',
      openTask: 'فتح المهمة',
      openSupplier: 'فتح المورد',
      openSku: 'فتح الصنف',
      openPO: 'فتح أمر الشراء',
      noDescription: 'لا يوجد وصف إضافي.',
      city: 'المدينة',
      country: 'الدولة',
      demoLocation: 'لا يتم جمع الموقع الجغرافي في هذا النموذج المستقل.'
    }
  };

  const state = {
    module: 'overview',
    lang: loadString('cc_language_v1', 'en'),
    theme: loadString('cc_theme_v1', 'light'),
    sidebarCollapsed: loadString('cc_sidebar_v1', 'open') === 'collapsed',
    taskView: 'kanban',
    procurementTab: 'pr',
    reportTab: 'operations',
    approvalFilter: 'all',
    inventoryFilter: 'all',
    period: '12',
    sort: { key: '', dir: 1 },
    taskStatus: loadJSON('cc_task_status_v1', {}),
    customTasks: loadJSON('cc_custom_tasks_v1', []),
    approvalStatus: loadJSON('cc_approval_status_v1', {}),
    inventory: loadJSON('cc_inventory_v1', DATA.inventory)
  };

  if (!I18N[state.lang]) state.lang = 'en';
  if (!['light', 'dark'].includes(state.theme)) state.theme = 'light';

  function loadString(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch (error) { return fallback; }
  }
  function saveString(key, value) {
    try { localStorage.setItem(key, value); } catch (error) { /* storage optional */ }
  }
  function loadJSON(key, fallback) {
    try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch (error) { return fallback; }
  }
  function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) { /* storage optional */ }
  }
  function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key; }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[character];
    });
  }
  function moduleName(id) {
    const item = DATA.modules.find(function (module) { return module.id === id; });
    return item ? item[state.lang] || item.en : id;
  }
  function statusLabel(status) {
    const map = {
      backlog: 'backlog', progress: 'inProgress', review: 'inReview', overdue: 'overdue', done: 'done',
      pending: 'pending', approved: 'approved', rejected: 'rejected', confirmed: 'confirmed', 'In Transit': 'inTransit',
      received: 'received', draft: 'draft', 'Awaiting Approval': 'awaitingApproval', 'Quotation Review': 'quotationReview',
      'PO Issued': 'poIssued', delayed: 'delayed', healthy: 'healthy', 'Low Stock': 'lowStock', 'Slow Moving': 'slowMovingStatus'
    };
    return t(map[status] || status) || status;
  }
  function priorityLabel(priority) {
    const map = { Critical: 'critical', High: 'high', Medium: 'medium', Low: 'low' };
    return t(map[priority] || priority) || priority;
  }
  function badgeClass(value) {
    const text = String(value).toLowerCase();
    if (['done', 'approved', 'received', 'healthy', 'low', 'confirmed', 'posted'].includes(text)) return 'green';
    if (['overdue', 'critical', 'high', 'delayed', 'rejected', 'low stock'].includes(text)) return 'red';
    if (['review', 'pending', 'medium', 'quotation review', 'awaiting approval', 'slow moving'].includes(text)) return 'amber';
    if (['progress', 'in transit', 'po issued'].includes(text)) return 'blue';
    return '';
  }
  function money(value, compact) {
    try {
      return new Intl.NumberFormat(state.lang === 'ar' ? 'ar-EG' : 'en-US', {
        style: 'currency', currency: 'EGP', maximumFractionDigits: compact ? 1 : 0,
        notation: compact ? 'compact' : 'standard'
      }).format(value);
    } catch (error) { return 'EGP ' + Number(value).toLocaleString(); }
  }
  function number(value) {
    return new Intl.NumberFormat(state.lang === 'ar' ? 'ar-EG' : 'en-US').format(value || 0);
  }
  function formatDate(value) {
    const date = new Date(value + (String(value).length === 10 ? 'T12:00:00' : ''));
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
  }
  function getTasks() {
    const base = DATA.tasks.map(function (task) {
      const override = state.taskStatus[task.id] || {};
      return Object.assign({}, task, override);
    });
    return base.concat(state.customTasks || []);
  }
  function getApprovals() {
    return DATA.approvals.map(function (item) {
      return Object.assign({}, item, { status: state.approvalStatus[item.id] || item.status });
    });
  }
  function pendingApprovals() { return getApprovals().filter(function (item) { return item.status === 'Pending'; }).length; }
  function activeTasks() { return getTasks().filter(function (item) { return item.status !== 'done'; }).length; }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    const button = document.getElementById('theme-toggle');
    if (button) button.textContent = state.theme === 'dark' ? '☀' : '◐';
  }
  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      const key = element.getAttribute('data-i18n');
      if (I18N[state.lang][key]) element.textContent = I18N[state.lang][key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (element) {
      const key = element.getAttribute('data-i18n-aria');
      if (I18N[state.lang][key]) element.setAttribute('aria-label', I18N[state.lang][key]);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (element) {
      const key = element.getAttribute('data-i18n-placeholder');
      if (I18N[state.lang][key]) element.setAttribute('placeholder', I18N[state.lang][key]);
    });
    const toggle = document.getElementById('language-toggle');
    if (toggle) toggle.textContent = state.lang === 'ar' ? 'EN' : 'ع';
    document.title = state.lang === 'ar' ? 'مركز قيادة العمليات وسلسلة الإمداد | تامر حافظ' : 'Operations & Supply Chain Command Center | Tamer M. Hafez';
    renderSidebar();
    if (document.getElementById('module-content').children.length) renderModule();
  }
  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveString('cc_theme_v1', state.theme);
    applyTheme();
  }
  function toggleLanguage() {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    saveString('cc_language_v1', state.lang);
    applyLanguage();
  }
  function toggleSidebar() {
    if (window.innerWidth <= 820) {
      document.body.classList.toggle('sidebar-open');
      return;
    }
    state.sidebarCollapsed = !state.sidebarCollapsed;
    document.body.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
    saveString('cc_sidebar_v1', state.sidebarCollapsed ? 'collapsed' : 'open');
  }

  function renderSidebar() {
    const nav = document.getElementById('side-nav');
    if (!nav) return;
    nav.innerHTML = '<div class="nav-label">' + esc(t('workspace')) + '</div>' + DATA.modules.map(function (module) {
      let count = '';
      if (module.id === 'tasks') count = activeTasks();
      if (module.id === 'approvals') count = pendingApprovals();
      return '<button class="nav-item' + (state.module === module.id ? ' active' : '') + '" type="button" data-nav="' + module.id + '">' +
        '<span class="nav-icon" aria-hidden="true">' + module.icon + '</span>' +
        '<span class="nav-text">' + esc(module[state.lang] || module.en) + '</span>' +
        (count !== '' ? '<span class="nav-count">' + count + '</span>' : '') + '</button>';
    }).join('');
  }

  function navigate(module, focus) {
    if (!DATA.modules.some(function (item) { return item.id === module; })) module = 'overview';
    state.module = module;
    state.sort = { key: '', dir: 1 };
    document.body.classList.remove('sidebar-open');
    renderSidebar();
    renderModule();
    if (focus !== false) {
      const main = document.getElementById('module-content');
      main.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function pageHeading(title, subtitle, actions) {
    return '<div class="page-heading"><div><div class="eyebrow">' + esc(t('demoData')) + '</div><h1>' + esc(title) + '</h1><p>' + esc(subtitle) + '</p></div>' +
      (actions ? '<div class="heading-actions">' + actions + '</div>' : '') + '</div>';
  }

  function lineChart(series, labels) {
    const width = 720, height = 260, left = 42, right = 18, top = 28, bottom = 38;
    const chartWidth = width - left - right, chartHeight = height - top - bottom;
    const all = series.reduce(function (values, item) { return values.concat(item.values); }, []);
    const max = Math.max.apply(null, [1].concat(all)) * 1.12;
    const min = 0;
    const x = function (index) { return left + (labels.length <= 1 ? chartWidth / 2 : index / (labels.length - 1) * chartWidth); };
    const y = function (value) { return top + chartHeight - (value - min) / (max - min) * chartHeight; };
    let html = '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="' + esc(t('performanceTrend')) + '">';
    html += '<defs><linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6fed" stop-opacity=".22"/><stop offset="1" stop-color="#2f6fed" stop-opacity="0"/></linearGradient></defs>';
    for (let index = 0; index <= 4; index += 1) {
      const value = max / 4 * index;
      const lineY = y(value);
      html += '<line x1="' + left + '" y1="' + lineY + '" x2="' + (width - right) + '" y2="' + lineY + '" stroke="var(--line)" stroke-width="1"/>';
      html += '<text x="' + (left - 8) + '" y="' + (lineY + 3) + '" text-anchor="end" fill="var(--muted)" font-size="9">' + Math.round(value) + '</text>';
    }
    const step = Math.max(1, Math.ceil(labels.length / 8));
    labels.forEach(function (label, index) {
      if (index % step === 0 || index === labels.length - 1) html += '<text x="' + x(index) + '" y="' + (height - 12) + '" text-anchor="middle" fill="var(--muted)" font-size="9">' + esc(label) + '</text>';
    });
    series.forEach(function (item, seriesIndex) {
      const points = item.values.map(function (value, index) { return x(index) + ',' + y(value); }).join(' ');
      if (seriesIndex === 0 && item.values.length) {
        html += '<polygon points="' + left + ',' + y(0) + ' ' + points + ' ' + x(item.values.length - 1) + ',' + y(0) + '" fill="url(#area-fill)"/>';
      }
      html += '<polyline points="' + points + '" fill="none" stroke="' + item.color + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
      item.values.forEach(function (value, index) {
        html += '<circle cx="' + x(index) + '" cy="' + y(value) + '" r="2.6" fill="var(--surface)" stroke="' + item.color + '" stroke-width="2"/>';
      });
    });
    html += '</svg>';
    return html;
  }

  function barList(items) {
    if (!items.length) return '<div class="empty-state">' + esc(t('noResults')) + '</div>';
    const max = Math.max.apply(null, items.map(function (item) { return item.value; }));
    return '<div class="scorecard">' + items.map(function (item) {
      return '<div class="score-row ' + (item.value / max > .75 ? 'good' : item.value / max > .45 ? '' : 'warn') + '"><span>' + esc(item.name) + '</span><div class="score-track"><span style="width:' + (item.value / max * 100) + '%"></span></div><strong class="numeric">' + esc(item.display || item.value) + '</strong></div>';
    }).join('') + '</div>';
  }

  function renderOverview() {
    const count = Number(state.period) || 12;
    const labels = DATA.trends.labels.slice(-count);
    const series = [
      { name: t('efficiency'), color: '#2f6fed', values: DATA.trends.efficiency.slice(-count) },
      { name: t('delivery'), color: '#1f9d73', values: DATA.trends.delivery.slice(-count) },
      { name: t('accuracy'), color: '#d99a2b', values: DATA.trends.accuracy.slice(-count) }
    ];
    const alerts = DATA.shortages.slice(0, 3).map(function (item) {
      return '<div class="alert-item ' + (item.gap / item.required > .35 ? 'critical' : '') + '"><span class="alert-icon">!</span><div><strong>' + esc(item.item) + '</strong><p>' + esc(t('gap')) + ': ' + number(item.gap) + ' · ' + esc(item.impact) + '</p></div></div>';
    }).join('');
    const activities = DATA.activities.slice(0, 6).map(function (item) {
      return '<div class="activity-item"><span class="activity-time">' + esc(item.time) + '</span><div><p><strong>' + esc(item.user) + '</strong> — ' + esc(item.action) + '</p><small>' + esc(item.module) + '</small></div></div>';
    }).join('');
    const priorities = DATA.priorities.map(function (item) {
      return '<div class="priority-item"><span class="badge ' + badgeClass(item.level) + '">' + esc(priorityLabel(item.level)) + '</span><div class="priority-copy"><strong>' + esc(item.title) + '</strong><p>' + esc(item.owner) + ' · ' + esc(formatDate(item.due)) + '</p></div></div>';
    }).join('');
    const kpis = DATA.kpis.map(function (item) {
      return '<article class="kpi-card"><div class="kpi-top"><span>' + esc(item[state.lang] || item.en) + '</span><span class="kpi-icon">' + item.icon + '</span></div><div class="kpi-value">' + esc(item.value) + '</div><span class="kpi-change ' + (item.trend === 'neutral' ? 'neutral' : item.trend === 'down-good' ? '' : '') + '">' + esc(item.change) + ' · ' + esc(t('currentPeriod')) + '</span></article>';
    }).join('');
    return '<section class="module">' +
      '<div class="hero"><div class="hero-copy"><div class="eyebrow">' + esc(t('demoData')) + '</div><h1>' + esc(t('overviewTitle')) + '</h1><p class="hero-subtitle">' + esc(t('overviewSubtitle')) + '</p><p class="hero-intro">' + esc(t('overviewIntro')) + '</p><div class="hero-note">⚠ ' + esc(t('demoNote')) + '</div></div>' +
      '<div class="author-card"><div class="author-top"><div class="author-avatar">TH</div><div><h2>' + esc(DATA.profile.name) + '</h2><p>' + esc(t('authorRole')) + '</p><p>' + esc(t('authorExperience')) + '</p></div></div><ul class="author-highlights">' + DATA.profile.highlights.slice(0, 6).map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('') + '</ul><a class="author-link" href="' + DATA.profile.linkedin + '" target="_blank" rel="noopener noreferrer">' + esc(t('linkedin')) + ' ↗</a></div></div>' +
      '<div class="section-title"><div><h2>' + esc(t('performanceTrend')) + '</h2><p>' + esc(t('performanceTrendNote')) + '</p></div><div class="field"><select data-period aria-label="' + esc(t('currentPeriod')) + '"><option value="7"' + (state.period === '7' ? ' selected' : '') + '>' + esc(t('last7Days')) + '</option><option value="12"' + (state.period === '12' ? ' selected' : '') + '>' + esc(t('last30Days')) + '</option><option value="12"' + (state.period === '12' ? ' selected' : '') + '>' + esc(t('last90Days')) + '</option></select></div></div>' +
      '<div class="kpi-grid">' + kpis + '</div>' +
      '<div class="grid-2 mt-4"><article class="panel"><div class="panel-header"><div><h2>' + esc(t('performanceTrend')) + '</h2><p>' + esc(t('demoDataOnly')) + '</p></div><span class="live-tag">DEMO</span></div><div class="panel-body"><div class="chart-wrap">' + lineChart(series, labels) + '</div><div class="chart-legend">' + series.map(function (item) { return '<span><i class="legend-dot" style="background:' + item.color + '"></i>' + esc(item.name) + '</span>'; }).join('') + '</div></div></article>' +
      '<article class="panel"><div class="panel-header"><div><h2>' + esc(t('alerts')) + '</h2><p>' + esc(t('alertsNote')) + '</p></div><span class="badge red">' + DATA.shortages.length + '</span></div><div class="panel-body"><div class="alert-list">' + alerts + '</div></div></article></div>' +
      '<div class="grid-2 mt-4"><article class="panel"><div class="panel-header"><div><h2>' + esc(t('recentActivity')) + '</h2><p>' + esc(t('demoDataOnly')) + '</p></div></div><div class="panel-body"><div class="activity-list">' + activities + '</div></div></article>' +
      '<article class="panel"><div class="panel-header"><div><h2>' + esc(t('priorities')) + '</h2><p>' + esc(t('alertsNote')) + '</p></div></div><div class="panel-body"><div class="priority-list">' + priorities + '</div></div></article></div>' +
      '<article class="panel mt-4"><div class="panel-header"><div><h2>' + esc(t('executiveSummary')) + '</h2></div><span class="live-tag">DEMO</span></div><div class="panel-body"><p class="muted mb-0">' + esc(t('executiveSummaryText')) + '</p></div></article>' +
      '</section>';
  }

  function renderOperations() {
    const rows = DATA.operations.departments.map(function (item) {
      return '<tr><td><span class="cell-main">' + esc(item.name) + '</span></td><td class="numeric">' + number(item.output) + '</td><td class="numeric">' + number(item.target) + '</td><td><div class="flex items-center gap-2"><div class="progress"><span style="width:' + item.efficiency + '%"></span></div><strong>' + item.efficiency + '%</strong></div></td><td class="numeric">' + item.downtime + ' h</td></tr>';
    }).join('');
    const bottlenecks = DATA.operations.bottlenecks.map(function (item) {
      return '<div class="alert-item ' + (item.impact === 'High' ? 'critical' : '') + '"><span class="alert-icon">!</span><div><strong>' + esc(item.area) + '</strong><p>' + esc(item.reason) + ' · ' + esc(item.owner) + '</p></div><span class="badge ' + badgeClass(item.impact) + '">' + esc(t(item.impact.toLowerCase())) + '</span></div>';
    }).join('');
    return '<section class="module">' + pageHeading(t('operationsTitle'), t('operationsSubtitle'), '<button class="button" data-action="export">' + esc(t('exportCSV')) + '</button>') +
      '<div class="metric-strip"><div class="metric"><span>' + esc(t('efficiency')) + '</span><strong>92.4%</strong></div><div class="metric"><span>' + esc(t('plannedOutput')) + '</span><strong>28.4K</strong></div><div class="metric"><span>' + esc(t('downtimeHours')) + '</span><strong>12.3 h</strong></div><div class="metric"><span>' + esc(t('overdueTasks')) + '</span><strong>7</strong></div></div>' +
      '<article class="panel"><div class="panel-header"><div><h2>' + esc(t('department')) + ' · ' + esc(t('performance')) + '</h2><p>' + esc(t('demoDataOnly')) + '</p></div><span class="live-tag">DEMO</span></div><div class="table-wrap"><table><thead><tr><th>' + esc(t('department')) + '</th><th class="numeric">' + esc(t('output')) + '</th><th class="numeric">' + esc(t('target')) + '</th><th>' + esc(t('efficiency')) + '</th><th class="numeric">' + esc(t('downtime')) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div></article>' +
      '<div class="grid-2 mt-4"><article class="panel"><div class="panel-header"><div><h2>' + esc(t('bottlenecks')) + '</h2></div></div><div class="panel-body"><div class="alert-list">' + bottlenecks + '</div></div></article><article class="panel"><div class="panel-header"><div><h2>' + esc(t('operationalSummary')) + '</h2></div></div><div class="panel-body"><p class="muted">' + esc(t('operationalSummaryText')) + '</p>' + barList(DATA.operations.departments.map(function (item) { return { name: item.name, value: item.efficiency, display: item.efficiency + '%' }; })) + '</div></article></div>' +
      '</section>';
  }

  function renderTasks() {
    const filters = Object.assign({ status: 'all', department: 'all' }, state.taskFilters || {});
    const tasks = getTasks().filter(function (task) {
      return (filters.status === 'all' || task.status === filters.status) && (filters.department === 'all' || task.department === filters.department);
    });
    const departments = Array.from(new Set(getTasks().map(function (task) { return task.department; })));
    const toolbar = '<div class="toolbar"><div class="tabs">' + ['kanban', 'table', 'calendar'].map(function (view) {
      return '<button class="tab ' + (state.taskView === view ? 'active' : '') + '" type="button" data-tab="' + view + '" data-tab-group="task">' + esc(t(view === 'table' ? 'tableView' : view === 'calendar' ? 'calendarView' : 'kanban')) + '</button>';
    }).join('') + '</div><div class="spacer"></div><div class="field"><select data-filter="task-status" aria-label="' + esc(t('filterByStatus')) + '"><option value="all">' + esc(t('allStatuses')) + '</option>' + ['backlog', 'progress', 'review', 'overdue', 'done'].map(function (status) { return '<option value="' + status + '"' + (filters.status === status ? ' selected' : '') + '>' + esc(statusLabel(status)) + '</option>'; }).join('') + '</select></div><div class="field"><select data-filter="task-department" aria-label="' + esc(t('filterByDepartment')) + '"><option value="all">' + esc(t('allDepartments')) + '</option>' + departments.map(function (department) { return '<option value="' + esc(department) + '"' + (filters.department === department ? ' selected' : '') + '>' + esc(department) + '</option>'; }).join('') + '</select></div></div>';
    let body = '';
    if (state.taskView === 'kanban') {
      const columns = ['backlog', 'progress', 'review', 'overdue', 'done'];
      body = '<div class="kanban">' + columns.map(function (status) {
        const cards = tasks.filter(function (task) { return task.status === status; }).map(function (task) {
          return '<article class="task-card"><p class="task-title">' + esc(task.title) + '</p><div class="task-meta"><span class="badge ' + badgeClass(task.priority) + '">' + esc(priorityLabel(task.priority)) + '</span><span class="badge outline">' + esc(task.department) + '</span></div><div class="task-footer"><span>' + esc(task.assignee) + '<br>' + esc(formatDate(task.due)) + '</span><select data-task-status="' + task.id + '" aria-label="' + esc(t('status')) + '">' + columns.map(function (option) { return '<option value="' + option + '"' + (task.status === option ? ' selected' : '') + '>' + esc(statusLabel(option)) + '</option>'; }).join('') + '</select></div><div class="row-actions mt-2"><button class="button small" data-action="task-details" data-id="' + task.id + '">' + esc(t('viewDetails')) + '</button></div></article>';
        }).join('');
        return '<section class="kanban-column"><div class="kanban-head"><h2>' + esc(statusLabel(status)) + '</h2><span>' + tasks.filter(function (task) { return task.status === status; }).length + '</span></div><div class="kanban-cards">' + (cards || '<div class="empty-state">—</div>') + '</div></section>';
      }).join('') + '</div>';
    } else if (state.taskView === 'table') {
      const sorted = sortTasks(tasks);
      body = '<article class="panel"><div class="table-wrap"><table><thead><tr><th data-sort="title" data-table="tasks">' + esc(t('task')) + '</th><th data-sort="assignee" data-table="tasks">' + esc(t('assignee')) + '</th><th>' + esc(t('department')) + '</th><th data-sort="priority" data-table="tasks">' + esc(t('priority')) + '</th><th data-sort="due" data-table="tasks">' + esc(t('dueDate')) + '</th><th>' + esc(t('status')) + '</th><th>' + esc(t('progress')) + '</th><th>' + esc(t('actions')) + '</th></tr></thead><tbody>' + sorted.map(function (task) {
        return '<tr><td><span class="cell-main">' + esc(task.title) + '</span><span class="cell-sub">' + esc(task.id) + '</span></td><td>' + esc(task.assignee) + '</td><td>' + esc(task.department) + '</td><td><span class="badge ' + badgeClass(task.priority) + '">' + esc(priorityLabel(task.priority)) + '</span></td><td>' + esc(formatDate(task.due)) + '</td><td><span class="badge ' + badgeClass(task.status) + '">' + esc(statusLabel(task.status)) + '</span></td><td><div class="flex items-center gap-2"><div class="progress"><span style="width:' + task.progress + '%"></span></div><span>' + task.progress + '%</span></div></td><td><button class="button small" data-action="task-details" data-id="' + task.id + '">' + esc(t('viewDetails')) + '</button></td></tr>';
      }).join('') + '</tbody></table></div></article>';
    } else {
      const firstWeekday = new Date(2026, 11, 1).getDay();
      const cells = [];
      for (let index = 0; index < firstWeekday; index += 1) cells.push('<div class="calendar-day"></div>');
      for (let day = 1; day <= 31; day += 1) {
        const date = '2026-12-' + String(day).padStart(2, '0');
        const dayTasks = tasks.filter(function (task) { return task.due === date; });
        cells.push('<div class="calendar-day"><strong>' + day + '</strong>' + dayTasks.map(function (task) { return '<div class="calendar-task ' + (task.priority === 'High' || task.priority === 'Critical' ? 'high' : '') + '">' + esc(task.title) + '</div>'; }).join('') + '</div>');
      }
      body = '<article class="panel"><div class="panel-header"><div><h2>' + esc(t('calendarView')) + ' · December 2026</h2><p>' + esc(t('demoDataOnly')) + '</p></div></div><div class="panel-body"><div class="calendar">' + cells.join('') + '</div></div></article>';
    }
    if (!tasks.length && state.taskView !== 'calendar') body = '<div class="panel"><div class="empty-state">' + esc(t('noTasks')) + '</div></div>';
    return '<section class="module">' + pageHeading(t('tasksTitle'), t('tasksSubtitle'), '<button class="button primary" data-action="new-task">+ ' + esc(t('newTask')) + '</button>') + toolbar + body + '</section>';
  }

  function sortTasks(tasks) {
    if (!state.sort.key) return tasks;
    const key = state.sort.key, dir = state.sort.dir;
    return tasks.slice().sort(function (a, b) {
      const left = a[key] || '', right = b[key] || '';
      return String(left).localeCompare(String(right)) * dir;
    });
  }

  function renderTeam() {
    const cards = DATA.team.map(function (member) {
      return '<article class="panel"><div class="panel-body"><div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="avatar">' + esc(member.name.split(' ').map(function (part) { return part[0]; }).join('')) + '</div><div><strong>' + esc(member.name) + '</strong><div class="cell-sub">' + esc(member.role) + '</div></div></div><span class="badge blue">' + esc(member.department) + '</span></div><div class="mt-4">' + barList([{ name: t('workload'), value: member.workload, display: member.workload + '%' }, { name: t('performance'), value: member.performance, display: member.performance + '%' }, { name: t('attendance'), value: member.attendance, display: member.attendance + '%' }]) + '</div></div></article>';
    }).join('');
    return '<section class="module">' + pageHeading(t('teamTitle'), t('teamSubtitle')) + '<div class="metric-strip"><div class="metric"><span>' + esc(t('teamMember')) + '</span><strong>' + DATA.team.length + '</strong></div><div class="metric"><span>' + esc(t('activeTasks')) + '</span><strong>' + activeTasks() + '</strong></div><div class="metric"><span>' + esc(t('workload')) + '</span><strong>81%</strong></div><div class="metric"><span>' + esc(t('performance')) + '</span><strong>93%</strong></div></div><div class="grid-3">' + cards + '</div></section>';
  }

  function renderProcurement() {
    const workflow = DATA.workflows[0];
    const steps = workflow.steps.map(function (step, index) {
      return '<span class="workflow-step ' + (index < workflow.active ? 'done' : index === workflow.active ? 'active' : '') + '">' + esc(step) + '</span>' + (index < workflow.steps.length - 1 ? '<span class="workflow-arrow">→</span>' : '');
    }).join('');
    let table = '';
    if (state.procurementTab === 'pr') {
      table = '<article class="panel"><div class="panel-header"><div><h2>' + esc(t('prRegister')) + '</h2><p>' + esc(t('demoDataOnly')) + '</p></div><span class="badge outline">' + DATA.requisitions.length + '</span></div><div class="table-wrap"><table><thead><tr><th>' + esc(t('reference')) + '</th><th>' + esc(t('item')) + '</th><th>' + esc(t('quantity')) + '</th><th>' + esc(t('requestedBy')) + '</th><th>' + esc(t('neededBy')) + '</th><th>' + esc(t('status')) + '</th><th class="numeric">' + esc(t('value')) + '</th><th>' + esc(t('actions')) + '</th></tr></thead><tbody>' + DATA.requisitions.map(function (item) {
        return '<tr><td><span class="cell-main">' + esc(item.id) + '</span></td><td>' + esc(item.item) + '</td><td>' + esc(item.quantity) + '</td><td>' + esc(item.requestedBy) + '</td><td>' + esc(formatDate(item.neededBy)) + '</td><td><span class="badge ' + badgeClass(item.status) + '">' + esc(statusLabel(item.status)) + '</span></td><td class="numeric">' + money(item.value) + '</td><td><button class="button small" data-action="pr-details" data-id="' + item.id + '">' + esc(t('viewDetails')) + '</button></td></tr>';
      }).join('') + '</tbody></table></div></article>';
    } else if (state.procurementTab === 'po') {
      const orders = sortPurchaseOrders(DATA.purchaseOrders);
      table = '<article class="panel"><div class="panel-header"><div><h2>' + esc(t('poRegister')) + '</h2><p>' + esc(t('demoDataOnly')) + '</p></div><span class="badge outline">' + DATA.purchaseOrders.length + '</span></div><div class="table-wrap"><table><thead><tr><th>' + esc(t('reference')) + '</th><th>' + esc(t('supplier')) + '</th><th>' + esc(t('requisitions')) + '</th><th data-sort="value" data-table="po" class="numeric">' + esc(t('value')) + '</th><th>' + esc(t('date')) + '</th><th data-sort="delivery" data-table="po">' + esc(t('deliveryDate')) + '</th><th>' + esc(t('status')) + '</th><th>' + esc(t('actions')) + '</th></tr></thead><tbody>' + orders.map(function (item) {
        return '<tr><td><span class="cell-main">' + esc(item.id) + '</span></td><td>' + esc(item.supplier) + '</td><td>' + esc(item.pr) + '</td><td class="numeric">' + money(item.value) + '</td><td>' + esc(formatDate(item.issued)) + '</td><td>' + esc(formatDate(item.delivery)) + '</td><td><span class="badge ' + badgeClass(item.status) + '">' + esc(statusLabel(item.status)) + '</span></td><td><button class="button small" data-action="po-details" data-id="' + item.id + '">' + esc(t('viewDetails')) + '</button></td></tr>';
      }).join('') + '</tbody></table></div></article>';
    } else {
      table = '<article class="panel"><div class="panel-header"><div><h2>' + esc(t('quotationComparison')) + '</h2><p>PR-2041 · Industrial packaging film</p></div><span class="live-tag">DEMO</span></div><div class="table-wrap"><table><thead><tr><th>' + esc(t('supplier')) + '</th><th class="numeric">' + esc(t('unitPrice')) + '</th><th>' + esc(t('leadTime')) + '</th><th>' + esc(t('moq')) + '</th><th>' + esc(t('paymentTerms')) + '</th><th>' + esc(t('score')) + '</th></tr></thead><tbody>' + DATA.quotations.map(function (item) {
        return '<tr><td><span class="cell-main">' + esc(item.supplier) + '</span><span class="cell-sub">' + esc(item.id) + '</span></td><td class="numeric">' + money(item.unitPrice) + '</td><td>' + item.leadTime + ' ' + esc(t('days')) + '</td><td>' + esc(item.moq) + '</td><td>' + esc(item.payment) + '</td><td><span class="badge ' + (item.score >= 90 ? 'green' : item.score >= 80 ? 'amber' : 'red') + '">' + item.score + '</span></td></tr>';
      }).join('') + '</tbody></table></div></article>';
    }
    const spend = DATA.purchaseOrders.reduce(function (map, item) { map[item.supplier] = (map[item.supplier] || 0) + item.value; return map; }, {});
    const spendItems = Object.keys(spend).map(function (name) { return { name: name, value: spend[name], display: money(spend[name], true) }; });
    return '<section class="module">' + pageHeading(t('procurementTitle'), t('procurementSubtitle'), '<button class="button" data-action="export">' + esc(t('exportCSV')) + '</button>') +
      '<article class="panel mb-4"><div class="panel-header"><div><h2>' + esc(workflow.name) + '</h2><p>' + esc(t('processOwner')) + ': ' + esc(workflow.owner) + ' · ' + esc(t('sla')) + ': ' + esc(workflow.sla) + '</p></div><span class="live-tag">DEMO</span></div><div class="panel-body"><div class="workflow-steps">' + steps + '</div></div></article>' +
      '<div class="toolbar"><div class="tabs">' + [['pr', 'requisitions'], ['po', 'purchaseOrders'], ['quote', 'quotations']].map(function (item) { return '<button class="tab ' + (state.procurementTab === item[0] ? 'active' : '') + '" type="button" data-tab="' + item[0] + '" data-tab-group="procurement">' + esc(t(item[1])) + '</button>'; }).join('') + '</div></div>' + table +
      '<div class="grid-2 mt-4"><article class="panel"><div class="panel-header"><div><h2>' + esc(t('spendAnalytics')) + '</h2></div></div><div class="panel-body">' + barList(spendItems) + '</div></article><article class="panel"><div class="panel-header"><div><h2>' + esc(t('approvalStatus')) + '</h2></div></div><div class="panel-body"><div class="metric-strip mb-0"><div class="metric"><span>' + esc(t('pending')) + '</span><strong>' + getApprovals().filter(function (item) { return item.status === 'Pending'; }).length + '</strong></div><div class="metric"><span>' + esc(t('approved')) + '</span><strong>' + getApprovals().filter(function (item) { return item.status === 'Approved'; }).length + '</strong></div></div><p class="muted mt-4 mb-0">' + esc(t('demoAction')) + '</p></div></article></div>' +
      '</section>';
  }

  function sortPurchaseOrders(orders) {
    if (!state.sort.key) return orders;
    const key = state.sort.key, dir = state.sort.dir;
    return orders.slice().sort(function (a, b) {
      const left = a[key] || '', right = b[key] || '';
      if (typeof left === 'number' && typeof right === 'number') return (left - right) * dir;
      return String(left).localeCompare(String(right)) * dir;
    });
  }

  function renderSuppliers() {
    const suppliers = sortSuppliers(DATA.suppliers);
    const rows = suppliers.map(function (supplier) {
      return '<tr><td><span class="cell-main">' + esc(supplier.name) + '</span><span class="cell-sub">' + esc(supplier.id) + ' · ' + esc(supplier.category) + '</span></td><td><div class="flex items-center gap-2"><div class="progress"><span style="width:' + supplier.onTime + '%"></span></div>' + supplier.onTime + '%</div></td><td>' + supplier.quality + '%</td><td>' + supplier.leadTime + ' ' + esc(t('days')) + '</td><td>' + supplier.price + '%</td><td><span class="badge ' + badgeClass(supplier.risk) + '">' + esc(t(supplier.risk.toLowerCase())) + '</span></td><td><span class="badge ' + (supplier.score >= 90 ? 'green' : supplier.score >= 80 ? 'amber' : 'red') + '">' + supplier.score + '</span></td><td><button class="button small" data-action="supplier-details" data-id="' + supplier.id + '">' + esc(t('viewDetails')) + '</button></td></tr>';
    }).join('');
    return '<section class="module">' + pageHeading(t('suppliersTitle'), t('suppliersSubtitle')) +
      '<div class="metric-strip"><div class="metric"><span>' + esc(t('supplier')) + '</span><strong>' + DATA.suppliers.length + '</strong></div><div class="metric"><span>' + esc(t('onTimeDelivery')) + '</span><strong>94.2%</strong></div><div class="metric"><span>' + esc(t('quality')) + '</span><strong>96.1%</strong></div><div class="metric"><span>' + esc(t('risk')) + '</span><strong>2 High</strong></div></div>' +
      '<article class="panel"><div class="panel-header"><div><h2>' + esc(t('supplierScorecard')) + '</h2><p>' + esc(t('demoDataOnly')) + '</p></div><span class="live-tag">DEMO</span></div><div class="table-wrap"><table><thead><tr><th data-sort="name" data-table="suppliers">' + esc(t('supplier')) + '</th><th data-sort="onTime" data-table="suppliers">' + esc(t('onTimeDelivery')) + '</th><th data-sort="quality" data-table="suppliers">' + esc(t('quality')) + '</th><th data-sort="leadTime" data-table="suppliers">' + esc(t('leadTime')) + '</th><th data-sort="price" data-table="suppliers">' + esc(t('priceCompetitiveness')) + '</th><th data-sort="risk" data-table="suppliers">' + esc(t('risk')) + '</th><th data-sort="score" data-table="suppliers">' + esc(t('score')) + '</th><th>' + esc(t('actions')) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div></article>' +
      '</section>';
  }

  function sortSuppliers(suppliers) {
    if (!state.sort.key) return suppliers;
    const key = state.sort.key, dir = state.sort.dir;
    return suppliers.slice().sort(function (a, b) {
      const left = a[key] || '', right = b[key] || '';
      if (typeof left === 'number' && typeof right === 'number') return (left - right) * dir;
      return String(left).localeCompare(String(right)) * dir;
    });
  }

  function renderInventory() {
    const items = sortInventory(state.inventory.filter(function (item) { return state.inventoryFilter === 'all' || item.status === state.inventoryFilter; }));
    const totalValue = state.inventory.reduce(function (sum, item) { return sum + item.stock * item.unitCost; }, 0);
    const lowStock = state.inventory.filter(function (item) { return item.status === 'Low Stock'; });
    const rows = items.map(function (item) {
      return '<tr><td><span class="cell-main">' + esc(item.name) + '</span><span class="cell-sub">' + esc(item.id) + ' · ' + esc(item.category) + '</span></td><td>' + esc(item.warehouse) + '</td><td class="numeric">' + number(item.stock) + '</td><td class="numeric">' + number(item.min) + '</td><td class="numeric">' + number(item.max) + '</td><td class="numeric">' + number(item.safety) + '</td><td class="numeric">' + money(item.unitCost) + '</td><td class="numeric">' + money(item.stock * item.unitCost) + '</td><td><span class="badge ' + badgeClass(item.status) + '">' + esc(statusLabel(item.status)) + '</span></td><td><div class="row-actions"><button class="button small" data-action="sku-details" data-id="' + item.id + '">' + esc(t('viewDetails')) + '</button><button class="button small" data-action="inventory-action" data-type="adjust" data-id="' + item.id + '">' + esc(t('adjust')) + '</button></div></td></tr>';
    }).join('');
    return '<section class="module">' + pageHeading(t('inventoryTitle'), t('inventorySubtitle'), '<button class="button" data-action="export">' + esc(t('exportCSV')) + '</button>') +
      '<div class="metric-strip"><div class="metric"><span>' + esc(t('inventoryValue')) + '</span><strong>' + money(totalValue, true) + '</strong></div><div class="metric"><span>' + esc(t('accuracy')) + '</span><strong>97.8%</strong></div><div class="metric"><span>' + esc(t('lowStock')) + '</span><strong>' + lowStock.length + '</strong></div><div class="metric"><span>' + esc(t('slowMoving')) + '</span><strong>1</strong></div></div>' +
      '<div class="toolbar"><div class="field"><select data-filter="inventory-status" aria-label="' + esc(t('filterByStatus')) + '"><option value="all">' + esc(t('allStatuses')) + '</option>' + ['Healthy', 'Low Stock', 'Slow Moving'].map(function (status) { return '<option value="' + status + '"' + (state.inventoryFilter === status ? ' selected' : '') + '>' + esc(statusLabel(status)) + '</option>'; }).join('') + '</select></div><div class="spacer"></div><button class="button primary" data-action="inventory-action" data-type="receive">+ ' + esc(t('receive')) + '</button></div>' +
      '<article class="panel"><div class="panel-header"><div><h2>' + esc(t('sku')) + ' · ' + esc(t('stockStatus')) + '</h2><p>' + esc(t('demoDataOnly')) + '</p></div><span class="live-tag">DEMO</span></div><div class="table-wrap"><table><thead><tr><th data-sort="name" data-table="inventory">' + esc(t('item')) + '</th><th>' + esc(t('warehouse')) + '</th><th data-sort="stock" data-table="inventory" class="numeric">' + esc(t('stock')) + '</th><th class="numeric">' + esc(t('min')) + '</th><th class="numeric">' + esc(t('max')) + '</th><th class="numeric">' + esc(t('safetyStock')) + '</th><th class="numeric">' + esc(t('unitCost')) + '</th><th class="numeric">' + esc(t('inventoryValue')) + '</th><th>' + esc(t('status')) + '</th><th>' + esc(t('actions')) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div></article>' +
      '<div class="grid-2 mt-4"><article class="panel"><div class="panel-header"><div><h2>' + esc(t('lowStockAlerts')) + '</h2></div><span class="badge red">' + lowStock.length + '</span></div><div class="panel-body"><div class="alert-list">' + lowStock.map(function (item) { return '<div class="alert-item critical"><span class="alert-icon">!</span><div><strong>' + esc(item.name) + '</strong><p>' + esc(t('stock')) + ': ' + number(item.stock) + ' · ' + esc(t('min')) + ': ' + number(item.min) + '</p></div></div>'; }).join('') + '</div></div></article><article class="panel"><div class="panel-header"><div><h2>' + esc(t('inventoryByCategory')) + '</h2></div></div><div class="panel-body">' + barList(inventoryCategoryValues()) + '</div></article></div>' +
      '</section>';
  }

  function sortInventory(items) {
    if (!state.sort.key) return items;
    const key = state.sort.key, dir = state.sort.dir;
    return items.slice().sort(function (a, b) {
      const left = a[key] || '', right = b[key] || '';
      if (typeof left === 'number' && typeof right === 'number') return (left - right) * dir;
      return String(left).localeCompare(String(right)) * dir;
    });
  }
  function inventoryCategoryValues() {
    const map = {};
    state.inventory.forEach(function (item) { map[item.category] = (map[item.category] || 0) + item.stock * item.unitCost; });
    return Object.keys(map).map(function (name) { return { name: name, value: map[name], display: money(map[name], true) }; });
  }

  function renderWarehouse() {
    return '<section class="module">' + pageHeading(t('warehouseTitle'), t('warehouseSubtitle')) +
      '<div class="metric-strip"><div class="metric"><span>' + esc(t('warehouse')) + '</span><strong>4</strong></div><div class="metric"><span>' + esc(t('movements')) + '</span><strong>' + DATA.movements.length + '</strong></div><div class="metric"><span>' + esc(t('accuracy')) + '</span><strong>98.4%</strong></div><div class="metric"><span>' + esc(t('performance')) + '</span><strong>96.1%</strong></div></div>' +
      '<div class="toolbar"><button class="button primary" data-action="inventory-action" data-type="receive">+ ' + esc(t('receiving')) + '</button><button class="button" data-action="inventory-action" data-type="issue">+ ' + esc(t('issuing')) + '</button><button class="button" data-action="inventory-action" data-type="transfer">+ ' + esc(t('transfer')) + '</button><button class="button" data-action="inventory-action" data-type="adjust">+ ' + esc(t('adjust')) + '</button></div>' +
      '<article class="panel"><div class="panel-header"><div><h2>' + esc(t('movements')) + '</h2><p>' + esc(t('demoDataOnly')) + '</p></div><span class="live-tag">DEMO</span></div><div class="table-wrap"><table><thead><tr><th>' + esc(t('reference')) + '</th><th>' + esc(t('movementType')) + '</th><th>' + esc(t('sku')) + '</th><th class="numeric">' + esc(t('quantity')) + '</th><th>' + esc(t('from')) + '</th><th>' + esc(t('to')) + '</th><th>' + esc(t('date')) + '</th><th>' + esc(t('status')) + '</th></tr></thead><tbody>' + DATA.movements.map(function (item) {
        return '<tr><td><span class="cell-main">' + esc(item.id) + '</span></td><td><span class="badge blue">' + esc(item.type) + '</span></td><td>' + esc(item.sku) + '</td><td class="numeric">' + esc(item.quantity) + '</td><td>' + esc(item.from) + '</td><td>' + esc(item.to) + '</td><td>' + esc(formatDate(item.date)) + '</td><td><span class="badge ' + badgeClass(item.status) + '">' + esc(statusLabel(item.status)) + '</span></td></tr>';
      }).join('') + '</tbody></table></div></article></section>';
  }

  function renderControlTower() {
    const flow = [
      { icon: '▤', title: t('demand'), note: '12 active requirements', cls: '' },
      { icon: '⇄', title: t('procurementRequest'), note: '6 requisitions', cls: '' },
      { icon: '◎', title: t('supplier'), note: '2 risk flags', cls: 'alert' },
      { icon: '▤', title: t('purchaseOrder'), note: '8 open POs', cls: '' },
      { icon: '→', title: t('delivery'), note: '4 delayed', cls: 'alert' },
      { icon: '⌂', title: t('goodsReceipt'), note: '96.1% performance', cls: 'good' },
      { icon: '▣', title: t('inventoryUpdate'), note: '97.8% accuracy', cls: 'good' },
      { icon: '✓', title: t('operationalAvailability'), note: '93.5% available', cls: 'good' }
    ];
    return '<section class="module">' + pageHeading(t('controlTowerTitle'), t('controlTowerSubtitle')) +
      '<div class="metric-strip"><div class="metric"><span>' + esc(t('materialAvailability')) + '</span><strong>93.5%</strong></div><div class="metric"><span>' + esc(t('criticalShortages')) + '</span><strong>4</strong></div><div class="metric"><span>' + esc(t('delayedDeliveries')) + '</span><strong>4</strong></div><div class="metric"><span>' + esc(t('supplierRisks')) + '</span><strong>2 High</strong></div></div>' +
      '<article class="panel mb-4"><div class="panel-header"><div><h2>' + esc(t('controlTowerTitle')) + '</h2><p>' + esc(t('demoDataOnly')) + '</p></div><span class="live-tag">DEMO</span></div><div class="panel-body"><div class="control-flow">' + flow.map(function (item) { return '<article class="flow-node ' + item.cls + '"><span class="flow-icon">' + item.icon + '</span><h3>' + esc(item.title) + '</h3><p>' + esc(item.note) + '</p></article>'; }).join('') + '</div></div></article>' +
      '<div class="grid-2"><article class="panel"><div class="panel-header"><div><h2>' + esc(t('criticalShortages')) + '</h2></div><span class="badge red">' + DATA.shortages.length + '</span></div><div class="panel-body"><div class="alert-list">' + DATA.shortages.map(function (item) { return '<div class="alert-item critical"><span class="alert-icon">!</span><div><strong>' + esc(item.item) + '</strong><p>' + esc(t('gap')) + ': ' + number(item.gap) + ' · ' + esc(t('eta')) + ': ' + esc(formatDate(item.eta)) + '</p></div></div>'; }).join('') + '</div></div></article>' +
      '<article class="panel"><div class="panel-header"><div><h2>' + esc(t('delayedDeliveries')) + '</h2></div><span class="badge amber">' + DATA.delays.length + '</span></div><div class="panel-body"><div class="alert-list">' + DATA.delays.map(function (item) { return '<div class="alert-item"><span class="alert-icon">→</span><div><strong>' + esc(item.po) + ' · ' + esc(item.supplier) + '</strong><p>' + esc(item.item) + ' · +' + item.days + ' ' + esc(t('days')) + '</p></div><span class="badge ' + badgeClass(item.impact) + '">' + esc(t(item.impact.toLowerCase())) + '</span></div>'; }).join('') + '</div></div></article></div>' +
      '<article class="panel mt-4"><div class="panel-header"><div><h2>' + esc(t('supplierRisks')) + '</h2></div></div><div class="table-wrap"><table><thead><tr><th>' + esc(t('supplier')) + '</th><th>' + esc(t('risk')) + '</th><th>' + esc(t('impact')) + '</th><th>' + esc(t('description')) + '</th></tr></thead><tbody>' + DATA.risks.map(function (item) { return '<tr><td><span class="cell-main">' + esc(item.supplier) + '</span></td><td>' + esc(item.risk) + '</td><td><span class="badge ' + badgeClass(item.level) + '">' + esc(t(item.level.toLowerCase())) + '</span></td><td>' + esc(item.mitigation) + '</td></tr>'; }).join('') + '</tbody></table></div></article>' +
      '</section>';
  }

  function reportData() {
    if (state.reportTab === 'operations') {
      return {
        title: t('operationsReport'),
        metrics: [{ label: t('efficiency'), value: '92.4%' }, { label: t('completion') || t('progress'), value: '86.0%' }, { label: t('productivity'), value: '94.1%' }, { label: t('overdueTasks'), value: '7' }],
        chart: barList(DATA.operations.departments.map(function (item) { return { name: item.name, value: item.efficiency, display: item.efficiency + '%' }; })),
        headers: [t('department'), t('output'), t('target'), t('efficiency'), t('downtime')],
        rows: DATA.operations.departments.map(function (item) { return [item.name, item.output, item.target, item.efficiency + '%', item.downtime + ' h']; })
      };
    }
    if (state.reportTab === 'procurement') {
      const spend = DATA.purchaseOrders.reduce(function (map, item) { map[item.supplier] = (map[item.supplier] || 0) + item.value; return map; }, {});
      return {
        title: t('procurementReport'),
        metrics: [{ label: t('spendAnalysis'), value: money(551500, true) }, { label: t('purchaseOrders'), value: DATA.purchaseOrders.length }, { label: t('leadTime'), value: '7.2 ' + t('days') }, { label: t('otd'), value: '94.2%' }],
        chart: barList(Object.keys(spend).map(function (name) { return { name: name, value: spend[name], display: money(spend[name], true) }; })),
        headers: [t('reference'), t('supplier'), t('value'), t('deliveryDate'), t('status')],
        rows: DATA.purchaseOrders.map(function (item) { return [item.id, item.supplier, money(item.value), item.delivery, statusLabel(item.status)]; })
      };
    }
    if (state.reportTab === 'inventory') {
      const total = state.inventory.reduce(function (sum, item) { return sum + item.stock * item.unitCost; }, 0);
      return {
        title: t('inventoryReport'),
        metrics: [{ label: t('inventoryValue'), value: money(total, true) }, { label: t('inventoryTurnover'), value: '6.4x' }, { label: t('daysOnHand'), value: '57 ' + t('days') }, { label: t('accuracy'), value: '97.8%' }],
        chart: barList(inventoryCategoryValues()),
        headers: [t('sku'), t('item'), t('stock'), t('warehouse'), t('inventoryValue'), t('status')],
        rows: state.inventory.map(function (item) { return [item.id, item.name, item.stock, item.warehouse, money(item.stock * item.unitCost), statusLabel(item.status)]; })
      };
    }
    return {
      title: t('supplyChainReport'),
      metrics: [{ label: t('otd'), value: '94.2%' }, { label: t('materialAvailability'), value: '93.5%' }, { label: t('delayedOrders'), value: DATA.delays.length }, { label: t('shortageAnalysis'), value: DATA.shortages.length }],
      chart: barList(DATA.suppliers.map(function (item) { return { name: item.name, value: item.onTime, display: item.onTime + '%' }; })),
      headers: [t('supplier'), t('onTimeDelivery'), t('quality'), t('leadTime'), t('risk')],
      rows: DATA.suppliers.map(function (item) { return [item.name, item.onTime + '%', item.quality + '%', item.leadTime + ' ' + t('days'), t(item.risk.toLowerCase())]; })
    };
  }

  function renderReports() {
    const report = reportData();
    return '<section class="module">' + pageHeading(t('reportsTitle'), t('reportsSubtitle'), '<button class="button primary" data-action="export">' + esc(t('exportCSV')) + '</button>') +
      '<div class="toolbar"><div class="tabs">' + [['operations', 'operationsReport'], ['procurement', 'procurementReport'], ['inventory', 'inventoryReport'], ['supply-chain', 'supplyChainReport']].map(function (item) { return '<button class="tab ' + (state.reportTab === item[0] ? 'active' : '') + '" type="button" data-tab="' + item[0] + '" data-tab-group="report">' + esc(t(item[1])) + '</button>'; }).join('') + '</div><div class="spacer"></div><span class="badge outline">' + esc(t('demoData')) + '</span></div>' +
      '<div class="metric-strip">' + report.metrics.map(function (item) { return '<div class="metric"><span>' + esc(item.label) + '</span><strong>' + esc(item.value) + '</strong></div>'; }).join('') + '</div>' +
      '<div class="grid-2"><article class="panel"><div class="panel-header"><div><h2>' + esc(report.title) + '</h2><p>' + esc(t('demoDataOnly')) + '</p></div><span class="live-tag">DEMO</span></div><div class="panel-body">' + report.chart + '</div></article><article class="panel"><div class="panel-header"><div><h2>' + esc(t('executiveSummary')) + '</h2></div></div><div class="panel-body"><p class="muted">' + esc(t('executiveSummaryText')) + '</p><p class="muted mb-0">' + esc(t('demoAction')) + '</p></div></article></div>' +
      '<article class="panel mt-4"><div class="panel-header"><div><h2>' + esc(report.title) + ' · ' + esc(t('tableView')) + '</h2></div></div><div class="table-wrap"><table><thead><tr>' + report.headers.map(function (header) { return '<th>' + esc(header) + '</th>'; }).join('') + '</tr></thead><tbody>' + report.rows.map(function (row) { return '<tr>' + row.map(function (cell) { return '<td>' + esc(cell) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></article></section>';
  }

  function renderWorkflows() {
    return '<section class="module">' + pageHeading(t('workflowsTitle'), t('workflowsSubtitle')) + '<div class="grid-2">' + DATA.workflows.map(function (workflow) {
      const steps = workflow.steps.map(function (step, index) {
        return '<span class="workflow-step ' + (index < workflow.active ? 'done' : index === workflow.active ? 'active' : '') + '">' + esc(step) + '</span>' + (index < workflow.steps.length - 1 ? '<span class="workflow-arrow">→</span>' : '');
      }).join('');
      return '<article class="workflow-card"><div class="flex items-center justify-between"><div><h2>' + esc(workflow[state.lang] || workflow.en) + '</h2><p>' + esc(t('processOwner')) + ': ' + esc(workflow.owner) + ' · ' + esc(t('sla')) + ': ' + esc(workflow.sla) + '</p></div><span class="badge blue">' + esc(workflow.id) + '</span></div><div class="workflow-steps">' + steps + '</div><div class="flex items-center justify-between mt-4"><span class="badge outline">' + esc(t('activeStep')) + ': ' + workflow.active + ' / ' + workflow.steps.length + '</span><button class="button small" data-action="workflow-details" data-id="' + workflow.id + '">' + esc(t('viewWorkflow')) + '</button></div></article>';
    }).join('') + '</div></section>';
  }

  function renderApprovals() {
    const approvals = getApprovals().filter(function (item) { return state.approvalFilter === 'all' || item.status === state.approvalFilter; });
    const rows = approvals.map(function (item) {
      const canAct = item.status === 'Pending';
      return '<tr><td><span class="cell-main">' + esc(item.title) + '</span><span class="cell-sub">' + esc(item.id) + ' · ' + esc(item.type) + '</span></td><td>' + esc(item.requester) + '</td><td class="numeric">' + money(Number(String(item.amount).replace(/,/g, ''))) + '</td><td>' + esc(formatDate(item.date)) + '</td><td><span class="badge ' + badgeClass(item.priority) + '">' + esc(priorityLabel(item.priority)) + '</span></td><td><span class="badge ' + badgeClass(item.status) + '">' + esc(statusLabel(item.status)) + '</span></td><td><div class="row-actions">' + (canAct ? '<button class="button small green" data-action="approval" data-id="' + item.id + '" data-decision="Approved">' + esc(t('approve')) + '</button><button class="button small danger" data-action="approval" data-id="' + item.id + '" data-decision="Rejected">' + esc(t('reject')) + '</button>' : '<button class="button small" data-action="approval-details" data-id="' + item.id + '">' + esc(t('viewDetails')) + '</button>') + '</div></td></tr>';
    }).join('');
    return '<section class="module">' + pageHeading(t('approvalsTitle'), t('approvalsSubtitle')) +
      '<div class="metric-strip"><div class="metric"><span>' + esc(t('pending')) + '</span><strong>' + pendingApprovals() + '</strong></div><div class="metric"><span>' + esc(t('approved')) + '</span><strong>' + getApprovals().filter(function (item) { return item.status === 'Approved'; }).length + '</strong></div><div class="metric"><span>' + esc(t('rejected')) + '</span><strong>' + getApprovals().filter(function (item) { return item.status === 'Rejected'; }).length + '</strong></div><div class="metric"><span>' + esc(t('total')) + '</span><strong>' + getApprovals().length + '</strong></div></div>' +
      '<div class="toolbar"><div class="field"><select data-filter="approval-status" aria-label="' + esc(t('filterByStatus')) + '"><option value="all">' + esc(t('allStatuses')) + '</option>' + ['Pending', 'Approved', 'Rejected'].map(function (status) { return '<option value="' + status + '"' + (state.approvalFilter === status ? ' selected' : '') + '>' + esc(statusLabel(status)) + '</option>'; }).join('') + '</select></div></div>' +
      '<article class="panel"><div class="panel-header"><div><h2>' + esc(t('approvalsTitle')) + '</h2><p>' + esc(t('demoAction')) + '</p></div><span class="live-tag">DEMO</span></div><div class="table-wrap"><table><thead><tr><th>' + esc(t('task')) + '</th><th>' + esc(t('requester')) + '</th><th class="numeric">' + esc(t('amount')) + '</th><th>' + esc(t('submitted')) + '</th><th>' + esc(t('priority')) + '</th><th>' + esc(t('status')) + '</th><th>' + esc(t('actions')) + '</th></tr></thead><tbody>' + (rows || '<tr><td colspan="7" class="empty-state">' + esc(t('noResults')) + '</td></tr>') + '</tbody></table></div></article></section>';
  }

  const renderers = {
    overview: renderOverview,
    operations: renderOperations,
    tasks: renderTasks,
    team: renderTeam,
    procurement: renderProcurement,
    suppliers: renderSuppliers,
    inventory: renderInventory,
    warehouse: renderWarehouse,
    'control-tower': renderControlTower,
    reports: renderReports,
    workflows: renderWorkflows,
    approvals: renderApprovals
  };

  function renderModule() {
    const content = document.getElementById('module-content');
    const renderer = renderers[state.module] || renderOverview;
    content.innerHTML = renderer();
    content.querySelectorAll('.table-wrap').forEach(function (element) { element.setAttribute('tabindex', '0'); });
  }

  function openModal(title, subtitle, body, footer) {
    document.getElementById('modal-backdrop').hidden = true;
    const backdrop = document.getElementById('modal-backdrop');
    const modal = document.getElementById('modal');
    modal.innerHTML = '<div class="modal-header"><div><h2 id="modal-title">' + esc(title) + '</h2>' + (subtitle ? '<p>' + esc(subtitle) + '</p>' : '') + '</div><button class="icon-button" type="button" data-action="close-modal" aria-label="' + esc(t('close')) + '">×</button></div><div class="modal-body">' + body + '</div>' + (footer ? '<div class="modal-footer">' + footer + '</div>' : '');
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    const focusable = modal.querySelector('button, input, select, textarea, a[href]');
    if (focusable) focusable.focus();
  }
  function closeModal() {
    document.getElementById('modal-backdrop').hidden = true;
    document.getElementById('modal').innerHTML = '';
    document.body.style.overflow = '';
  }
  function toast(message) {
    const element = document.getElementById('toast');
    element.textContent = message;
    element.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { element.hidden = true; }, 3200);
  }

  function openTaskForm() {
    const departments = Array.from(new Set(getTasks().map(function (task) { return task.department; })));
    const body = '<form id="task-form"><div class="form-grid"><label class="field full"><span>' + esc(t('taskTitle')) + '</span><input name="title" required maxlength="120"></label><label class="field"><span>' + esc(t('assignee')) + '</span><input name="assignee" required maxlength="80"></label><label class="field"><span>' + esc(t('department')) + '</span><select name="department">' + departments.map(function (item) { return '<option>' + esc(item) + '</option>'; }).join('') + '</select></label><label class="field"><span>' + esc(t('priority')) + '</span><select name="priority"><option>Low</option><option selected>Medium</option><option>High</option><option>Critical</option></select></label><label class="field"><span>' + esc(t('dueDate')) + '</span><input name="due" type="date" value="2026-12-20" required></label><label class="field"><span>' + esc(t('status')) + '</span><select name="status"><option value="backlog">' + esc(t('backlog')) + '</option><option value="progress">' + esc(t('inProgress')) + '</option><option value="review">' + esc(t('inReview')) + '</option></select></label><label class="field full"><span>' + esc(t('description')) + '</span><textarea name="description" maxlength="500"></textarea></label></div><p class="muted small mt-4">' + esc(t('demoAction')) + '</p></form>';
    openModal(t('newTask'), t('demoData'), body, '<button class="button" type="button" data-action="close-modal">' + esc(t('cancel')) + '</button><button class="button primary" type="submit" form="task-form">' + esc(t('createTask')) + '</button>');
  }

  function openInventoryForm(type, skuId) {
    const selected = state.inventory.find(function (item) { return item.id === skuId; }) || state.inventory[0];
    const body = '<form id="inventory-form"><input type="hidden" name="type" value="' + esc(type) + '"><div class="form-grid"><label class="field full"><span>' + esc(t('sku')) + '</span><select name="sku">' + state.inventory.map(function (item) { return '<option value="' + item.id + '"' + (selected.id === item.id ? ' selected' : '') + '>' + esc(item.id + ' · ' + item.name) + '</option>'; }).join('') + '</select></label><label class="field"><span>' + esc(t('quantity')) + '</span><input name="quantity" type="number" min="1" value="100" required></label><label class="field"><span>' + esc(t('warehouse')) + '</span><select name="warehouse"><option>Main Store</option><option>FG Warehouse</option><option>Packaging Store</option><option>Maintenance Store</option><option>HSE Store</option></select></label><label class="field full"><span>' + esc(t('description')) + '</span><textarea name="note" maxlength="300"></textarea></label></div><p class="muted small mt-4">' + esc(t('demoAction')) + '</p></form>';
    openModal(t(type), t('demoData'), body, '<button class="button" type="button" data-action="close-modal">' + esc(t('cancel')) + '</button><button class="button primary" type="submit" form="inventory-form">' + esc(t('save')) + '</button>');
  }

  function openDetails(type, id) {
    if (type === 'task') {
      const item = getTasks().find(function (task) { return task.id === id; });
      if (!item) return;
      const body = '<div class="detail-grid"><div class="detail-item"><span>' + esc(t('assignee')) + '</span><strong>' + esc(item.assignee) + '</strong></div><div class="detail-item"><span>' + esc(t('department')) + '</span><strong>' + esc(item.department) + '</strong></div><div class="detail-item"><span>' + esc(t('priority')) + '</span><strong>' + esc(priorityLabel(item.priority)) + '</strong></div><div class="detail-item"><span>' + esc(t('dueDate')) + '</span><strong>' + esc(formatDate(item.due)) + '</strong></div><div class="detail-item"><span>' + esc(t('status')) + '</span><strong>' + esc(statusLabel(item.status)) + '</strong></div><div class="detail-item"><span>' + esc(t('progress')) + '</span><strong>' + item.progress + '%</strong></div></div><div class="detail-item mt-4"><span>' + esc(t('description')) + '</span><strong>' + esc(item.description || t('noDescription')) + '</strong></div>';
      openModal(item.title, item.id, body, '<button class="button" type="button" data-action="close-modal">' + esc(t('close')) + '</button>');
    } else if (type === 'supplier') {
      const item = DATA.suppliers.find(function (supplier) { return supplier.id === id; });
      if (!item) return;
      const body = '<div class="detail-grid"><div class="detail-item"><span>' + esc(t('category')) + '</span><strong>' + esc(item.category) + '</strong></div><div class="detail-item"><span>' + esc(t('risk')) + '</span><strong>' + esc(t(item.risk.toLowerCase())) + '</strong></div><div class="detail-item"><span>' + esc(t('onTimeDelivery')) + '</span><strong>' + item.onTime + '%</strong></div><div class="detail-item"><span>' + esc(t('quality')) + '</span><strong>' + item.quality + '%</strong></div><div class="detail-item"><span>' + esc(t('leadTime')) + '</span><strong>' + item.leadTime + ' ' + esc(t('days')) + '</strong></div><div class="detail-item"><span>' + esc(t('priceCompetitiveness')) + '</span><strong>' + item.price + '%</strong></div></div><div class="mt-4">' + barList([{ name: t('score'), value: item.score, display: item.score }]) + '</div>';
      openModal(item.name, item.id, body, '<button class="button" type="button" data-action="close-modal">' + esc(t('close')) + '</button>');
    } else if (type === 'sku') {
      const item = state.inventory.find(function (sku) { return sku.id === id; });
      if (!item) return;
      const body = '<div class="detail-grid"><div class="detail-item"><span>' + esc(t('warehouse')) + '</span><strong>' + esc(item.warehouse) + '</strong></div><div class="detail-item"><span>' + esc(t('category')) + '</span><strong>' + esc(item.category) + '</strong></div><div class="detail-item"><span>' + esc(t('stock')) + '</span><strong>' + number(item.stock) + '</strong></div><div class="detail-item"><span>' + esc(t('inventoryValue')) + '</span><strong>' + money(item.stock * item.unitCost) + '</strong></div><div class="detail-item"><span>' + esc(t('min')) + ' / ' + esc(t('max')) + '</span><strong>' + number(item.min) + ' / ' + number(item.max) + '</strong></div><div class="detail-item"><span>' + esc(t('safetyStock')) + '</span><strong>' + number(item.safety) + '</strong></div></div>';
      openModal(item.name, item.id, body, '<button class="button" type="button" data-action="close-modal">' + esc(t('close')) + '</button><button class="button primary" type="button" data-action="inventory-action" data-type="adjust" data-id="' + item.id + '">' + esc(t('adjust')) + '</button>');
    } else if (type === 'po') {
      const item = DATA.purchaseOrders.find(function (po) { return po.id === id; });
      if (!item) return;
      const body = '<div class="detail-grid"><div class="detail-item"><span>' + esc(t('supplier')) + '</span><strong>' + esc(item.supplier) + '</strong></div><div class="detail-item"><span>' + esc(t('requisitions')) + '</span><strong>' + esc(item.pr) + '</strong></div><div class="detail-item"><span>' + esc(t('value')) + '</span><strong>' + money(item.value) + '</strong></div><div class="detail-item"><span>' + esc(t('status')) + '</span><strong>' + esc(statusLabel(item.status)) + '</strong></div><div class="detail-item"><span>' + esc(t('date')) + '</span><strong>' + esc(formatDate(item.issued)) + '</strong></div><div class="detail-item"><span>' + esc(t('deliveryDate')) + '</span><strong>' + esc(formatDate(item.delivery)) + '</strong></div></div>';
      openModal(item.id, t('purchaseOrder'), body, '<button class="button" type="button" data-action="close-modal">' + esc(t('close')) + '</button>');
    } else if (type === 'pr') {
      const item = DATA.requisitions.find(function (pr) { return pr.id === id; });
      if (!item) return;
      const body = '<div class="detail-grid"><div class="detail-item"><span>' + esc(t('item')) + '</span><strong>' + esc(item.item) + '</strong></div><div class="detail-item"><span>' + esc(t('quantity')) + '</span><strong>' + esc(item.quantity) + '</strong></div><div class="detail-item"><span>' + esc(t('requestedBy')) + '</span><strong>' + esc(item.requestedBy) + '</strong></div><div class="detail-item"><span>' + esc(t('neededBy')) + '</span><strong>' + esc(formatDate(item.neededBy)) + '</strong></div><div class="detail-item"><span>' + esc(t('value')) + '</span><strong>' + money(item.value) + '</strong></div><div class="detail-item"><span>' + esc(t('status')) + '</span><strong>' + esc(statusLabel(item.status)) + '</strong></div></div>';
      openModal(item.id, t('requisitions'), body, '<button class="button" type="button" data-action="close-modal">' + esc(t('close')) + '</button>');
    } else if (type === 'workflow') {
      const item = DATA.workflows.find(function (workflow) { return workflow.id === id; });
      if (!item) return;
      const steps = item.steps.map(function (step, index) { return '<div class="detail-item"><span>' + esc(t('step')) + ' ' + (index + 1) + '</span><strong>' + esc(step) + '</strong><span class="badge ' + (index < item.active ? 'green' : index === item.active ? 'blue' : 'outline') + ' mt-2">' + esc(index < item.active ? t('completed') : index === item.active ? t('activeStep') : t('remaining')) + '</span></div>'; }).join('');
      openModal(item[state.lang] || item.en, item.id, '<div class="detail-grid">' + steps + '</div>', '<button class="button" type="button" data-action="close-modal">' + esc(t('close')) + '</button>');
    } else if (type === 'approval') {
      const item = getApprovals().find(function (approval) { return approval.id === id; });
      if (!item) return;
      const body = '<div class="detail-grid"><div class="detail-item"><span>' + esc(t('requester')) + '</span><strong>' + esc(item.requester) + '</strong></div><div class="detail-item"><span>' + esc(t('amount')) + '</span><strong>' + money(Number(String(item.amount).replace(/,/g, ''))) + '</strong></div><div class="detail-item"><span>' + esc(t('priority')) + '</span><strong>' + esc(priorityLabel(item.priority)) + '</strong></div><div class="detail-item"><span>' + esc(t('status')) + '</span><strong>' + esc(statusLabel(item.status)) + '</strong></div></div>';
      openModal(item.title, item.id, body, '<button class="button" type="button" data-action="close-modal">' + esc(t('close')) + '</button>');
    }
  }

  function updateApproval(id, decision) {
    state.approvalStatus[id] = decision;
    saveJSON('cc_approval_status_v1', state.approvalStatus);
    toast(t('approvalUpdated'));
    renderModule();
    renderSidebar();
  }

  function exportCSV(filename, headers, rows) {
    const lines = [headers.map(function (value) { return '"' + String(value).replace(/"/g, '""') + '"'; }).join(',')];
    rows.forEach(function (row) {
      lines.push(row.map(function (value) { return '"' + String(value == null ? '' : value).replace(/"/g, '""') + '"'; }).join(','));
    });
    const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function exportCurrent() {
    if (state.module === 'reports') {
      const report = reportData();
      exportCSV('demo-' + state.reportTab + '-report.csv', report.headers, report.rows);
      return;
    }
    if (state.module === 'tasks') {
      exportCSV('demo-tasks.csv', [t('reference'), t('task'), t('assignee'), t('department'), t('priority'), t('dueDate'), t('status'), t('progress')], getTasks().map(function (item) { return [item.id, item.title, item.assignee, item.department, priorityLabel(item.priority), item.due, statusLabel(item.status), item.progress + '%']; }));
      return;
    }
    if (state.module === 'inventory') {
      exportCSV('demo-inventory.csv', [t('sku'), t('item'), t('warehouse'), t('stock'), t('min'), t('max'), t('safetyStock'), t('unitCost'), t('inventoryValue'), t('status')], state.inventory.map(function (item) { return [item.id, item.name, item.warehouse, item.stock, item.min, item.max, item.safety, item.unitCost, item.stock * item.unitCost, statusLabel(item.status)]; }));
      return;
    }
    if (state.module === 'suppliers') {
      exportCSV('demo-suppliers.csv', [t('supplier'), t('category'), t('onTimeDelivery'), t('quality'), t('leadTime'), t('priceCompetitiveness'), t('risk'), t('score')], DATA.suppliers.map(function (item) { return [item.name, item.category, item.onTime + '%', item.quality + '%', item.leadTime, item.price + '%', t(item.risk.toLowerCase()), item.score]; }));
      return;
    }
    if (state.module === 'procurement') {
      exportCSV('demo-purchase-orders.csv', [t('reference'), t('supplier'), t('requisitions'), t('value'), t('date'), t('deliveryDate'), t('status')], DATA.purchaseOrders.map(function (item) { return [item.id, item.supplier, item.pr, item.value, item.issued, item.delivery, statusLabel(item.status)]; }));
      return;
    }
    if (state.module === 'operations') {
      exportCSV('demo-operations.csv', [t('department'), t('output'), t('target'), t('efficiency'), t('downtime')], DATA.operations.departments.map(function (item) { return [item.name, item.output, item.target, item.efficiency + '%', item.downtime + ' h']; }));
      return;
    }
    if (state.module === 'approvals') {
      exportCSV('demo-approvals.csv', [t('reference'), t('task'), t('requester'), t('amount'), t('submitted'), t('priority'), t('status')], getApprovals().map(function (item) { return [item.id, item.title, item.requester, item.amount, item.date, priorityLabel(item.priority), statusLabel(item.status)]; }));
    }
  }

  function setupSearch() {
    const input = document.getElementById('global-search');
    const results = document.getElementById('search-results');
    input.addEventListener('input', function () {
      const query = input.value.trim().toLowerCase();
      if (query.length < 2) { results.hidden = true; results.innerHTML = ''; return; }
      const items = [];
      DATA.modules.forEach(function (module) {
        if ((module.en + ' ' + module.ar).toLowerCase().includes(query)) items.push({ type: 'module', id: module.id, title: module[state.lang] || module.en, subtitle: t('module') });
      });
      getTasks().forEach(function (item) { if ((item.title + ' ' + item.id + ' ' + item.assignee).toLowerCase().includes(query)) items.push({ type: 'task', id: item.id, title: item.title, subtitle: item.id + ' · ' + item.assignee, module: 'tasks' }); });
      DATA.suppliers.forEach(function (item) { if ((item.name + ' ' + item.category).toLowerCase().includes(query)) items.push({ type: 'supplier', id: item.id, title: item.name, subtitle: item.category, module: 'suppliers' }); });
      state.inventory.forEach(function (item) { if ((item.name + ' ' + item.id).toLowerCase().includes(query)) items.push({ type: 'sku', id: item.id, title: item.name, subtitle: item.id, module: 'inventory' }); });
      DATA.purchaseOrders.forEach(function (item) { if ((item.id + ' ' + item.supplier).toLowerCase().includes(query)) items.push({ type: 'po', id: item.id, title: item.id + ' · ' + item.supplier, subtitle: t('purchaseOrder'), module: 'procurement' }); });
      results.innerHTML = '<div class="nav-label">' + esc(t('searchResults')) + '</div>' + (items.slice(0, 9).map(function (item) {
        return '<button class="search-result" type="button" data-search-type="' + item.type + '" data-id="' + item.id + '" data-module-target="' + (item.module || item.id) + '"><span class="nav-icon">⌕</span><span>' + esc(item.title) + '<small>' + esc(item.subtitle) + '</small></span></button>';
      }).join('') || '<div class="empty-state">' + esc(t('noResults')) + '</div>');
      results.hidden = false;
    });
    document.addEventListener('click', function (event) {
      if (!event.target.closest('.global-search')) { results.hidden = true; }
    });
  }

  function handleClick(event) {
    const nav = event.target.closest('[data-nav]');
    if (nav) { navigate(nav.dataset.nav); return; }
    const search = event.target.closest('[data-search-type]');
    if (search) {
      const type = search.dataset.searchType;
      const module = search.dataset.moduleTarget;
      navigate(module);
      if (type !== 'module') openDetails(type, search.dataset.id);
      document.getElementById('search-results').hidden = true;
      return;
    }
    const tab = event.target.closest('[data-tab]');
    if (tab) {
      if (tab.dataset.tabGroup === 'task') state.taskView = tab.dataset.tab;
      if (tab.dataset.tabGroup === 'procurement') state.procurementTab = tab.dataset.tab;
      if (tab.dataset.tabGroup === 'report') state.reportTab = tab.dataset.tab;
      renderModule();
      return;
    }
    const sort = event.target.closest('[data-sort]');
    if (sort) {
      if (state.sort.key === sort.dataset.sort) state.sort.dir *= -1;
      else state.sort = { key: sort.dataset.sort, dir: 1 };
      renderModule();
      return;
    }
    const action = event.target.closest('[data-action]');
    if (!action) return;
    const name = action.dataset.action;
    if (name === 'close-modal') closeModal();
    if (name === 'new-task') openTaskForm();
    if (name === 'task-details') openDetails('task', action.dataset.id);
    if (name === 'supplier-details') openDetails('supplier', action.dataset.id);
    if (name === 'sku-details') openDetails('sku', action.dataset.id);
    if (name === 'po-details') openDetails('po', action.dataset.id);
    if (name === 'pr-details') openDetails('pr', action.dataset.id);
    if (name === 'workflow-details') openDetails('workflow', action.dataset.id);
    if (name === 'approval-details') openDetails('approval', action.dataset.id);
    if (name === 'inventory-action') openInventoryForm(action.dataset.type || 'adjust', action.dataset.id);
    if (name === 'approval') updateApproval(action.dataset.id, action.dataset.decision);
    if (name === 'export') exportCurrent();
    if (event.target === document.documentElement && document.body.classList.contains('sidebar-open')) {
      document.body.classList.remove('sidebar-open');
    }
  }

  function handleChange(event) {
    const target = event.target;
    if (target.matches('[data-task-status]')) {
      const id = target.dataset.taskStatus;
      const task = getTasks().find(function (item) { return item.id === id; });
      if (!task) return;
      state.taskStatus[id] = { status: target.value, progress: target.value === 'done' ? 100 : task.progress };
      saveJSON('cc_task_status_v1', state.taskStatus);
      toast(t('taskStatusUpdated'));
      renderModule();
      renderSidebar();
    }
    if (target.matches('[data-filter="task-status"]')) {
      state.taskFilters = state.taskFilters || {};
      state.taskFilters.status = target.value;
      renderModule();
    }
    if (target.matches('[data-filter="task-department"]')) {
      state.taskFilters = state.taskFilters || {};
      state.taskFilters.department = target.value;
      renderModule();
    }
    if (target.matches('[data-filter="inventory-status"]')) {
      state.inventoryFilter = target.value;
      renderModule();
    }
    if (target.matches('[data-filter="approval-status"]')) {
      state.approvalFilter = target.value;
      renderModule();
    }
    if (target.matches('[data-period]')) {
      state.period = target.value;
      renderModule();
    }
  }

  function handleSubmit(event) {
    if (event.target.id === 'task-form') {
      event.preventDefault();
      const form = new FormData(event.target);
      const title = String(form.get('title') || '').trim();
      const assignee = String(form.get('assignee') || '').trim();
      if (!title || !assignee) return;
      const task = {
        id: 'TSK-' + Math.floor(200 + Math.random() * 800),
        title: title,
        assignee: assignee,
        department: String(form.get('department') || 'Operations'),
        priority: String(form.get('priority') || 'Medium'),
        due: String(form.get('due') || '2026-12-20'),
        status: String(form.get('status') || 'backlog'),
        progress: 0,
        description: String(form.get('description') || '')
      };
      state.customTasks.unshift(task);
      saveJSON('cc_custom_tasks_v1', state.customTasks);
      closeModal();
      toast(t('taskCreated'));
      renderModule();
      renderSidebar();
    }
    if (event.target.id === 'inventory-form') {
      event.preventDefault();
      const form = new FormData(event.target);
      const type = String(form.get('type') || 'adjust');
      const sku = String(form.get('sku') || '');
      const quantity = Math.abs(Number(form.get('quantity') || 0));
      const item = state.inventory.find(function (candidate) { return candidate.id === sku; });
      if (!item || !quantity) return;
      if (type === 'receive') item.stock += quantity;
      if (type === 'issue') item.stock = Math.max(0, item.stock - quantity);
      if (type === 'adjust') item.stock = quantity;
      if (type === 'transfer') item.stock = Math.max(0, item.stock - quantity);
      item.status = item.stock < item.min ? 'Low Stock' : item.stock > item.max * 1.5 ? 'Slow Moving' : 'Healthy';
      saveJSON('cc_inventory_v1', state.inventory);
      closeModal();
      toast(type === 'transfer' ? t('movementPosted') : t('inventoryUpdated'));
      renderModule();
    }
  }

  function bindEvents() {
    document.getElementById('sidebar-toggle').addEventListener('click', toggleSidebar);
    document.getElementById('language-toggle').addEventListener('click', toggleLanguage);
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.addEventListener('click', handleClick);
    document.addEventListener('change', handleChange);
    document.addEventListener('submit', handleSubmit);
    document.getElementById('modal-backdrop').addEventListener('click', function (event) {
      if (event.target.id === 'modal-backdrop') closeModal();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeModal();
        document.getElementById('search-results').hidden = true;
        document.body.classList.remove('sidebar-open');
      }
    });
    setupSearch();
  }

  function init() {
    document.getElementById('year').textContent = new Date().getFullYear();
    document.body.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
    applyTheme();
    applyLanguage();
    bindEvents();
    navigate(state.module, false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

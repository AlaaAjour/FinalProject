export const SUPPLIER_ORDERS = [
  {
    id: "GZ-001",
    requester: "م. أحمد السبع",
    materials: "حديد 14 ملم",
    region: "خانيونس",
    date: "2024-03-15",
    status: "shipped",
    statusLabel: "تم الشحن",
  },
  {
    id: "GZ-002",
    requester: "شركة آفاق للمقاولات",
    materials: "خرسانة جاهزة",
    region: "غزة",
    date: "2024-03-14",
    status: "preparing",
    statusLabel: "قيد التجهيز",
  },
  {
    id: "GZ-003",
    requester: "م. خالد النجار",
    materials: "إسمنت + حديد 12 ملم",
    region: "رفح",
    date: "2024-03-13",
    status: "delivered",
    statusLabel: "تم التسليم",
  },
  {
    id: "GZ-004",
    requester: "جمعية البناء الخيرية",
    materials: "حديد 16 ملم",
    region: "دير البلح",
    date: "2024-03-12",
    status: "preparing",
    statusLabel: "قيد التجهيز",
  },
  {
    id: "GZ-005",
    requester: "م. سامي العرعير",
    materials: "خرسانة جاهزة B300",
    region: "غزة",
    date: "2024-03-11",
    status: "delivered",
    statusLabel: "تم التسليم",
  },
];

export const ORDER_STATUS_OPTIONS = [
  { value: "preparing", label: "قيد التجهيز" },
  { value: "shipped", label: "تم الشحن" },
  { value: "delivered", label: "تم التسليم" },
];

export const ORDER_STATUS_CLASS = {
  shipped: "orders-status--shipped",
  preparing: "orders-status--preparing",
  delivered: "orders-status--delivered",
  in_progress: "status-in-progress",
  pending: "status-pending",
  completed: "status-completed",
};

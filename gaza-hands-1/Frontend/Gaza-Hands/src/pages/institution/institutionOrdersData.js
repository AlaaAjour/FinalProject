export const INSTITUTION_ORDERS = [
  {
    id: "GZ-001",
    reporter: "احمد السبع",
    serviceReport: "تقرير_شبكة_مياه_يوسف.pdf",
    region: "خانيونس",
    date: "2026-05-07",
    status: "pending",
    statusLabel: "بانتظار الاعتماد",
  },
  {
    id: "GZ-002",
    reporter: "محمد احمد",
    serviceReport: "تقرير_شبكة_مياه_يوسف.pdf",
    region: "غزة",
    date: "2026-05-07",
    status: "review",
    statusLabel: "قيد المراجعة",
  },
];

export const INSTITUTION_STATUS_CLASS = {
  pending: "inst-orders-status--pending",
  review: "inst-orders-status--review",
  approved: "inst-orders-status--approved",
};

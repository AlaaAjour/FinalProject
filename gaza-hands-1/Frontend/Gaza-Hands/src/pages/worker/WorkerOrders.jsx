import { useState } from "react";
import { MessageCircle } from "lucide-react";
import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";
import WorkerOrderStatusModal from "./WorkerOrderStatusModal";
import {
  ORDER_STATUS_CLASS,
  ORDER_STATUS_OPTIONS,
} from "./workerOrdersData";
import "./worker-orders.css";

const WORKER_ORDERS = [
  {
    id: "GZ-001",
    requester: "يوسف كمال",
    service: "صيانة شبكة مياه",
    region: "خانيونس",
    date: "2026-05-07",
    status: "in_progress",
    statusLabel: "قيد التنفيذ",
  },
  {
    id: "GZ-002",
    requester: "فاطمة النجار",
    service: "تقييم تصدعات",
    region: "غزة",
    date: "2026-05-20",
    status: "pending",
    statusLabel: "قيد التقييم",
  },
  {
    id: "GZ-003",
    requester: "محمد يوسف",
    service: "مخطط هندسي",
    region: "خانيونس",
    date: "2026-05-05",
    status: "completed",
    statusLabel: "مكتمل",
  },
];

const TABLE_COLUMNS = [
  { key: "id", label: "رقم الطلب" },
  { key: "requester", label: "اسم المستفيد" },
  { key: "service", label: "نوع الخدمة" },
  { key: "region", label: "المنطقة" },
  { key: "date", label: "تاريخ الطلب" },
  { key: "status", label: "الحالة" },
  { key: "action", label: "الإجراء" },
];

const getStatusLabel = (status) =>
  ORDER_STATUS_OPTIONS.find(
    (option) => option.value === status
  )?.label ?? status;

const WorkerOrders = () => {
  const [orders, setOrders] = useState(WORKER_ORDERS);
  const [selectedOrderId, setSelectedOrderId] =
    useState(null);

  const selectedOrder = orders.find(
    (order) => order.id === selectedOrderId
  );

  const handleSaveStatus = (newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === selectedOrderId
          ? {
              ...order,
              status: newStatus,
              statusLabel: getStatusLabel(newStatus),
            }
          : order
      )
    );

    setSelectedOrderId(null);
  };

  return (
    <div className="worker-orders-page">
      <Header />

      <main className="worker-orders-main">
        <div className="worker-orders-container">
          <h1 className="worker-orders-title">
            لوحة إدارة الطلبات
          </h1>

          <div className="orders-table-wrap">
            <table className="orders-table">
              <thead>
                <tr>
                  {TABLE_COLUMNS.map((column) => (
                    <th key={column.key} scope="col">
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td className="orders-cell-id">
                      #{order.id}
                    </td>

                    <td>{order.requester}</td>
                    <td>{order.service}</td>
                    <td>{order.region}</td>
                    <td>{order.date}</td>

                    <td>
                      <button
                        type="button"
                        className={`orders-status orders-status-btn ${
                          ORDER_STATUS_CLASS[order.status] ?? ""
                        }`}
                        onClick={() =>
                          setSelectedOrderId(order.id)
                        }
                      >
                        {order.statusLabel}
                      </button>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="orders-chat-btn"
                      >
                        <MessageCircle
                          size={16}
                          strokeWidth={2}
                        />

                        <span>دردشة</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Footer />

      <WorkerOrderStatusModal
        isOpen={Boolean(selectedOrder)}
        orderId={selectedOrder?.id}
        currentStatus={selectedOrder?.status}
        onClose={() => setSelectedOrderId(null)}
        onSave={handleSaveStatus}
      />
    </div>
  );
};

export default WorkerOrders;
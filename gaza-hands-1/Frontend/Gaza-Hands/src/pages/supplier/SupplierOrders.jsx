import { useState } from "react";
import { MessageCircle } from "lucide-react";
import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";
import OrderStatusModal from "./OrderStatusModal";
import {
  ORDER_STATUS_CLASS,
  ORDER_STATUS_OPTIONS,
  SUPPLIER_ORDERS,
} from "./ordersData";
import "./supplier-orders.css";

const TABLE_COLUMNS = [
  { key: "id", label: "رقم الطلب" },
  { key: "requester", label: "الجهة الطالبة" },
  { key: "materials", label: "المواد المطلوبة" },
  { key: "region", label: "المنطقة" },
  { key: "date", label: "تاريخ الطلب" },
  { key: "status", label: "الحالة" },
  { key: "action", label: "الإجراء" },
];

const getStatusLabel = (status) =>
  ORDER_STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status;

const SupplierOrders = () => {
  const [orders, setOrders] = useState(SUPPLIER_ORDERS);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const selectedOrder = orders.find((order) => order.id === selectedOrderId);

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
    <div className="supplier-orders-page">
      <Header />
      <main className="supplier-orders-main">
        <div className="supplier-orders-container">
          <h1 className="supplier-orders-title">لوحة إدارة الطلبات</h1>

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
                    <td className="orders-cell-id">#{order.id}</td>
                    <td>{order.requester}</td>
                    <td>{order.materials}</td>
                    <td>{order.region}</td>
                    <td>{order.date}</td>
                    <td>
                      <button
                        type="button"
                        className={`orders-status orders-status-btn ${ORDER_STATUS_CLASS[order.status]}`}
                        onClick={() => setSelectedOrderId(order.id)}
                      >
                        {order.statusLabel}
                      </button>
                    </td>
                    <td>
                      <button type="button" className="orders-chat-btn">
                        <MessageCircle size={16} strokeWidth={2} />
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

      <OrderStatusModal
        isOpen={Boolean(selectedOrder)}
        orderId={selectedOrder?.id}
        currentStatus={selectedOrder?.status}
        onClose={() => setSelectedOrderId(null)}
        onSave={handleSaveStatus}
      />
    </div>
  );
};

export default SupplierOrders;

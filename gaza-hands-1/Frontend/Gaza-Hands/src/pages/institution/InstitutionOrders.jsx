import { MessageCircle, FileText } from "lucide-react";
import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";
import {
  INSTITUTION_ORDERS,
  INSTITUTION_STATUS_CLASS,
} from "./institutionOrdersData";
import "../supplier/supplier-orders.css";
import "./institution-orders.css";

const TABLE_COLUMNS = [
  { key: "id", label: "رقم الطلب" },
  { key: "reporter", label: "مقدم التقرير" },
  { key: "serviceReport", label: "نوع الخدمة" },
  { key: "region", label: "المنطقة" },
  { key: "date", label: "تاريخ الطلب" },
  { key: "status", label: "الحالة" },
  { key: "action", label: "الإجراء" },
];

const InstitutionOrders = () => {
  return (
    <div className="institution-orders-page supplier-orders-page">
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
                {INSTITUTION_ORDERS.map((order) => (
                  <tr key={order.id}>
                    <td className="orders-cell-id">#{order.id}</td>
                    <td>{order.reporter}</td>
                    <td>
                      <span className="inst-orders-pdf">
                        <FileText size={16} strokeWidth={2} />
                        <span>{order.serviceReport}</span>
                      </span>
                    </td>
                    <td>{order.region}</td>
                    <td>{order.date}</td>
                    <td>
                      <span
                        className={`orders-status ${INSTITUTION_STATUS_CLASS[order.status]}`}
                      >
                        {order.statusLabel}
                      </span>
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
    </div>
  );
};

export default InstitutionOrders;

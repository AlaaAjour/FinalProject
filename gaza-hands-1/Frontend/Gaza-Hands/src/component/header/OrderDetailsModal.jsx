import { MessageCircle, X } from "lucide-react";

const ORDER_AVATAR = "/images/Ellipse 1.png";

const ORDER_FIELDS = [
  { label: "المواد المطلوبة", value: "حديد 14 ملم" },
  { label: "الكمية", value: "1 طن" },
  { label: "العنوان", value: "خانيونس - حي الامل" },
  {
    label: "الملاحظات",
    value: "يرجى التأكد من أن أسياخ الحديد بطول 12 متر كاملة دون ثني",
    isNotes: true,
  },
];

const OrderDetailsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="order-details-overlay" onClick={onClose}>
      <div
        className="order-details-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-details-title"
      >
        <div className="order-details-top">
          <button
            type="button"
            className="order-details-close"
            onClick={onClose}
            aria-label="إغلاق"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        <div className="order-details-header">
          <div className="order-details-user">
            <img src={ORDER_AVATAR} alt="" className="order-details-avatar" />
            <span id="order-details-title" className="order-details-name">
              م. احمد السبع
            </span>
          </div>

          <button type="button" className="order-details-chat">
            <MessageCircle size={18} strokeWidth={2} />
            <span>دردشة</span>
          </button>
        </div>

        <div className="order-details-fields">
          {ORDER_FIELDS.map(({ label, value, isNotes }) => (
            <div
              key={label}
              className={`order-details-row${isNotes ? " order-details-row--notes" : ""}`}
            >
              <div className="order-details-label">{label}</div>
              <div
                className={`order-details-value${isNotes ? " order-details-value--notes" : ""}`}
              >
                {value}
              </div>
            </div>
          ))}
        </div>

        <div className="order-details-footer">
          <span className="order-details-id">رقم الطلب #GZ-001</span>
          <span className="order-details-date">2026-05-07</span>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;

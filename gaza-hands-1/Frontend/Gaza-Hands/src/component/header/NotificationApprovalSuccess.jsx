import { Check, X } from "lucide-react";
import "./notification-approval-success.css";

const NotificationApprovalSuccess = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="notification-success-overlay">
      <button
        type="button"
        className="notification-success-close"
        onClick={onClose}
        aria-label="إغلاق"
      >
        <X size={20} strokeWidth={2} />
      </button>

      <div className="notification-success-panel">
        <div className="notification-success-icon-wrap">
          <Check size={48} strokeWidth={2.5} />
        </div>
        <h2 className="notification-success-title">تم إعتماد الطلب بنجاح</h2>
        <p className="notification-success-subtitle">
          شكراً لمساهمتك في إعادة إعمار غزة
        </p>
      </div>
    </div>
  );
};

export default NotificationApprovalSuccess;

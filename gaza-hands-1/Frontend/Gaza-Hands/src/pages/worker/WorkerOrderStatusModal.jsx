import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { ORDER_STATUS_CLASS, ORDER_STATUS_OPTIONS } from "./workerOrdersData";

const getStatusLabel = (status) =>
  ORDER_STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status;

const WorkerOrderStatusModal = ({ isOpen, orderId, currentStatus, onClose, onSave }) => {
  const [status, setStatus] = useState(currentStatus);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    setStatus(currentStatus);
    setIsDropdownOpen(false);
  }, [currentStatus, orderId]);

  if (!isOpen || !orderId) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(status);
  };

  const handleSelectStatus = (value) => {
    setStatus(value);
    setIsDropdownOpen(false);
  };

  const dropdownOptions = ORDER_STATUS_OPTIONS.filter(
    (option) => option.value !== status
  );

  return (
    <div className="order-status-overlay" onClick={onClose}>
      <div
        className="order-status-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-status-modal-title"
      >
        <h2 id="order-status-modal-title" className="order-status-modal-title">
          تحديث حالة الطلب #{orderId}
        </h2>
        <p className="order-status-modal-subtitle">اختر الحالة الجديدة</p>

        <form className="order-status-form" onSubmit={handleSubmit}>
          <div className="order-status-dropdown">
            <button
              type="button"
              className="order-status-field-trigger"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-expanded={isDropdownOpen}
              aria-haspopup="listbox"
            >
              <ChevronDown
                size={18}
                strokeWidth={2}
                className={`order-status-chevron${isDropdownOpen ? " order-status-chevron--open" : ""}`}
              />
              <span className={`orders-status-pill ${ORDER_STATUS_CLASS[status]}`}>
                {getStatusLabel(status)}
              </span>
            </button>

            {isDropdownOpen && (
              <ul className="order-status-options" role="listbox">
                {dropdownOptions.map(({ value, label }) => (
                  <li key={value} role="option">
                    <button
                      type="button"
                      className={`order-status-option-btn order-status-option-btn--${value}`}
                      onClick={() => handleSelectStatus(value)}
                    >
                      <span className={`orders-status-pill ${ORDER_STATUS_CLASS[value]}`}>
                        {label}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="order-status-actions">
            <button type="button" className="order-status-cancel-btn" onClick={onClose}>
              إلغاء
            </button>
            <button type="submit" className="order-status-save-btn">
              حفظ التعديلات
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WorkerOrderStatusModal;

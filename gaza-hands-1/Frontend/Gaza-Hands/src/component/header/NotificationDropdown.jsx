import { useEffect, useRef } from "react";

const NotificationDropdown = ({
  isOpen,
  onClose,
  onAccept,
  onReject,
  hasNotification,
  notification,
}) => {
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const rejectClassName =
    notification.rejectVariant === "outline-green"
      ? "notification-btn notification-btn--reject notification-btn--review"
      : "notification-btn notification-btn--reject";

  return (
    <div className="notification-dropdown" ref={dropdownRef}>
      <h3 className="notification-dropdown-title">الاشعارات</h3>
      {hasNotification ? (
        <div className="notification-card">
          <div className="notification-card-top">
            <p className="notification-card-heading">{notification.heading}</p>
            <span className="notification-card-time">{notification.time}</span>
          </div>

          <div className="notification-card-user">
            <img
              src={notification.avatar}
              alt=""
              className="notification-card-avatar"
            />
            <div className="notification-card-user-info">
              <span className="notification-card-name">{notification.name}</span>
              <p className="notification-card-desc">{notification.description}</p>
            </div>
          </div>

          <div className="notification-card-actions">
            <button
              type="button"
              className="notification-btn notification-btn--accept"
              onClick={onAccept}
            >
              {notification.acceptLabel}
            </button>
            <button type="button" className={rejectClassName} onClick={onReject}>
              {notification.rejectLabel}
            </button>
          </div>
        </div>
      ) : (
        <p className="notification-empty">لا توجد إشعارات جديدة</p>
      )}
    </div>
  );
};

export default NotificationDropdown;

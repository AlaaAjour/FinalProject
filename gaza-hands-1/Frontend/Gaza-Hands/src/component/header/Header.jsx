import { useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { User } from "lucide-react";
import "./header.css";
import { useAuth } from "../../context/AuthContext";
import ProfileDropdown from "./ProfileDropdown";
import InstitutionProfileDropdown from "./InstitutionProfileDropdown";
import WorkerProfileDropdown from "./WorkerProfiledropdown";
import NotificationDropdown from "./NotificationDropdown";
import NotificationApprovalSuccess from "./NotificationApprovalSuccess";
import OrderDetailsModal from "./OrderDetailsModal";
import {
  getNotificationForPath,
  isInstitutionContext,
} from "./notificationsData";
import { useSupplierProfile } from "../../hooks/useSupplierProfile";
import { useInstitutionProfile } from "../../hooks/useInstitutionProfile";
import { useWorkerProfile } from "../../hooks/useWorkerProfile";

const Header = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isInstitution = isInstitutionContext(location.pathname, user?.role);
  const isWorker = user?.role === "worker";
  const supplierProfileState = useSupplierProfile();
  const institutionProfileState = useInstitutionProfile();
  const workerProfileState = useWorkerProfile();
  const { profile, isComplete } = isInstitution
    ? institutionProfileState
    : supplierProfileState;
    const activeProfile = isWorker
  ? workerProfileState.profile
  : profile;
const activeIsComplete = isWorker
  ? workerProfileState.isComplete
  : isComplete;
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isOrderDetailsOpen, setIsOrderDetailsOpen] = useState(false);
  const [hasNotification, setHasNotification] = useState(true);
  const [showApprovalSuccess, setShowApprovalSuccess] = useState(false);

  const notification = getNotificationForPath(location.pathname, user?.role);

  const handleAcceptOrder = () => {
    setIsNotificationOpen(false);
    if (isInstitution) {
      setHasNotification(false);
      setShowApprovalSuccess(true);
      return;
    }
    setIsOrderDetailsOpen(true);
  };

  const handleRejectOrder = () => {
    setHasNotification(false);
    setIsNotificationOpen(false);
    if (!isInstitution) {
      navigate("/");
    }
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img src="/images/icons/logo.svg" alt="سواعد غزة" />
          </Link>
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav mx-auto align-items-lg-center gap-lg-4">
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    `nav-link fw-semibold${isActive ? " active text-success" : ""}`
                  }
                  to="/"
                >
                  الرئيسية
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    `nav-link fw-semibold${isActive ? " active text-success" : ""}`
                  }
                  to="/About_Us"
                >
                  من نحن
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    `nav-link fw-semibold${isActive ? " active text-success" : ""}`
                  }
                  to="/Contact_Us"
                >
                  تواصل معنا
                </NavLink>
              </li>
              <li className="nav-item">
                <button className="btn btn-donate text-white px-4">
                  <NavLink to="/Donation_Page"> تبرع الآن</NavLink>
                </button>
              </li>
            </ul>
            <div className="d-flex flex-column flex-lg-row align-items-center gap-3 mt-4 mt-lg-0">
              <div className="d-flex align-items-center gap-3 header-icons">
                <img src="/images/icons/themeIcon.svg" alt="تبديل الثيم" className="header-icon-img" />
                <img src="/images/icons/Lang_Icon.svg" alt="اللغة" className="header-icon-img" />
                <img src="/images/icons/sms-notification.png" alt="الرسائل" className="header-icon-img" />
                <div className="notification-trigger-wrapper">
                  <button
                    type="button"
                    className="notification-bell-btn"
                    onClick={() => {
                      setIsNotificationOpen((prev) => !prev);
                      setIsProfileOpen(false);
                    }}
                    aria-label="الإشعارات"
                  >
                    <img
                      src="/images/icons/notification-bing.png"
                      alt=""
                      className="header-icon-img"
                    />
                    {user && hasNotification && <span className="notification-badge">1</span>}
                  </button>
                  {user && (
                    <NotificationDropdown
                      isOpen={isNotificationOpen}
                      onClose={() => setIsNotificationOpen(false)}
                      onAccept={handleAcceptOrder}
                      onReject={handleRejectOrder}
                      hasNotification={hasNotification}
                      notification={notification}
                    />
                  )}
                </div>
              </div>

              {user ? (
                <div className="profile-trigger-wrapper">
                  <button
                    type="button"
                    className="profile-avatar-btn"
                    onClick={() => {
                      setIsProfileOpen((prev) => !prev);
                      setIsNotificationOpen(false);
                    }}
                    aria-label="فتح قائمة الملف الشخصي"
                  >
                    {activeIsComplete ? (
                      <img
                        src={activeProfile.profileImage}
                        alt=""
                        className="profile-icon-img"
                      />
                    ) : (
                      <span className="profile-icon-placeholder">
                        <User size={26} strokeWidth={1.5} />
                      </span>
                    )}
                  </button>
                  <ProfileDropdown
                    isOpen={isProfileOpen && !isInstitution && !isWorker}
                    onClose={() => setIsProfileOpen(false)}
                    profile={profile}
                    isComplete={isComplete}
                  />
                  <WorkerProfileDropdown
                    isOpen={isProfileOpen && isWorker}
                    onClose={() => setIsProfileOpen(false)}
                    profile={workerProfileState.profile}
                    isComplete={workerProfileState.isComplete}
                  />
                  <InstitutionProfileDropdown
                    isOpen={isProfileOpen && isInstitution}
                    onClose={() => setIsProfileOpen(false)}
                    profile={profile}
                    isComplete={isComplete}
                  />
                </div>
              ) : (
                <button className="btn btn-success px-4">
                  <NavLink to="/Signin">تسجيل الدخول</NavLink>
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
      <OrderDetailsModal
        isOpen={isOrderDetailsOpen}
        onClose={() => setIsOrderDetailsOpen(false)}
      />
      <NotificationApprovalSuccess
        isOpen={showApprovalSuccess}
        onClose={() => {
          setShowApprovalSuccess(false);
          navigate("/");
        }}
      />
    </div>
  );
};

export default Header;

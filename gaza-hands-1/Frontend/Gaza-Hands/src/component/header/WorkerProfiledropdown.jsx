import { useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  User,
  List,
  ClipboardList,
  CircleDollarSign,
  LogOut,
} from "lucide-react";

import { logout } from "../../services/authService";

const ICON_PROPS = {
  size: 20,
  strokeWidth: 2,
};

const WORKER_MENU_ITEMS = [
  {
    label: "الملف الشخصي",
    Icon: User,
    path: "/worker/profile/edit",
  },
  {
    label: "طلباتي",
    Icon: List,
    path: "/worker/orders",
  },
  {
    label: "طلبات المواد",
    Icon: ClipboardList,
    path: "/worker/material-requests",
  },
  {
    label: "محفظتي",
    Icon: CircleDollarSign,
    path: "/worker/wallet",
  },
];

const WorkerProfileDropdown = ({
  isOpen,
  onClose,
  profile,
  isComplete,
}) => {
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener(
        "mousedown",
        handleClickOutside
      );
    }

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, [isOpen, onClose]);

  const handleLogout = async () => {
    await logout();
    onClose();
    navigate("/");
  };

  if (!isOpen) return null;

  return (
    <div
      className="profile-dropdown"
      ref={dropdownRef}
    >
      {isComplete && (
        <div className="profile-dropdown-header">
          <img
            src={profile.profileImage}
            alt=""
            className="profile-dropdown-logo"
          />

          <div className="profile-dropdown-company-info">
            <p className="profile-dropdown-company">
              {profile.fullName}
            </p>

            <p className="profile-dropdown-subtitle">
              {profile.jobTitle}
            </p>
          </div>
        </div>
      )}

      <ul
        className={`profile-dropdown-menu${
          isComplete
            ? ""
            : " profile-dropdown-menu--no-header"
        }`}
      >
        {WORKER_MENU_ITEMS.map(
          ({ label, Icon, path }) => {
            const isActive =
              location.pathname === path ||
              (path === "/worker/profile/edit" &&
                (location.pathname === "/worker/profile" ||
                  location.pathname ===
                    "/worker/profile/edit"));

            return (
              <li key={label}>
                <Link
                  to={path}
                  className={`profile-dropdown-item${
                    isActive ? " active" : ""
                  }`}
                  onClick={onClose}
                >
                  <Icon
                    {...ICON_PROPS}
                    className="profile-dropdown-item-icon"
                  />

                  <span>{label}</span>
                </Link>
              </li>
            );
          }
        )}

        <li>
          <button
            type="button"
            className="profile-dropdown-item logout-item"
            onClick={handleLogout}
          >
            <LogOut
              {...ICON_PROPS}
              className="profile-dropdown-item-icon"
            />

            <span>تسجيل الخروج</span>
          </button>
        </li>
      </ul>
    </div>
  );
};

export default WorkerProfileDropdown;
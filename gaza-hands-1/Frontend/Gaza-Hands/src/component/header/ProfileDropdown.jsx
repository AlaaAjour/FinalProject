import { useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  User,
  List,
  Store,
  CircleDollarSign,
  LogOut,
} from "lucide-react";

import { logout } from "../../services/authService";

const ICON_PROPS = { size: 20, strokeWidth: 2 };

const SUPPLIER_MENU_ITEMS = [
  { label: "الملف الشخصي", Icon: User, path: "/supplier/profile/edit" },
  { label: "طلباتي", Icon: List, path: "/supplier/orders" },
  { label: "منتجاتي", Icon: Store, path: "/supplier/products" },
  { label: "محفظتي", Icon: CircleDollarSign, path: "/supplier/wallet" },
];

const ProfileDropdown = ({ isOpen, onClose, profile, isComplete }) => {
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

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

  const handleLogout = async () => {
    await logout();
    onClose();
    navigate("/");
  };

  if (!isOpen) return null;

  return (
    <div className="profile-dropdown" ref={dropdownRef}>
      {isComplete && (
        <div className="profile-dropdown-header">
          <img
            src={profile.profileImage}
            alt=""
            className="profile-dropdown-logo"
          />
          <div className="profile-dropdown-company-info">
            <p className="profile-dropdown-company">{profile.companyName}</p>
            <p className="profile-dropdown-subtitle">{profile.supplyType}</p>
          </div>
        </div>
      )}
      <ul className={`profile-dropdown-menu${isComplete ? "" : " profile-dropdown-menu--no-header"}`}>
        {SUPPLIER_MENU_ITEMS.map(({ label, Icon, path }) => {
          const isActive =
            path !== "#" &&
            (location.pathname === path ||
              (path === "/supplier/profile/edit" &&
                (location.pathname === "/supplier/profile" ||
                  location.pathname === "/supplier/profile/edit")));
          const className = `profile-dropdown-item${isActive ? " active" : ""}`;

          const content = (
            <>
              <Icon {...ICON_PROPS} className="profile-dropdown-item-icon" />
              <span>{label}</span>
            </>
          );

          return (
            <li key={label}>
              {path === "#" ? (
                <a href={path} className={className} onClick={onClose}>
                  {content}
                </a>
              ) : (
                <Link to={path} className={className} onClick={onClose}>
                  {content}
                </Link>
              )}
            </li>
          );
        })}
        <li>
          <button
            type="button"
            className="profile-dropdown-item logout-item"
            onClick={handleLogout}
          >
            <LogOut {...ICON_PROPS} className="profile-dropdown-item-icon" />
            <span>تسجيل الخروج</span>
          </button>
        </li>
      </ul>
    </div>
  );
};

export default ProfileDropdown;

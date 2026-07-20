import { useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { User, List, CircleDollarSign, LogOut } from "lucide-react";
import { logout } from "../../services/authService";

const ICON_PROPS = { size: 20, strokeWidth: 2 };

const INSTITUTION_MENU_ITEMS = [
  { label: "الملف الشخصي", Icon: User, path: "/institution/profile/edit" },
  { label: "طلباتي", Icon: List, path: "/institution/orders" },
  { label: "محفظتي", Icon: CircleDollarSign, path: "/institution/wallet" },
];

const InstitutionProfileDropdown = ({ isOpen, onClose, profile, isComplete }) => {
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
            <p className="profile-dropdown-company">{profile.organizationName}</p>
            <p className="profile-dropdown-subtitle">{profile.reliefSectorType}</p>
          </div>
        </div>
      )}
      <ul
        className={`profile-dropdown-menu${isComplete ? "" : " profile-dropdown-menu--no-header"}`}
      >
        {INSTITUTION_MENU_ITEMS.map(({ label, Icon, path }) => {
          const isActive =
            location.pathname === path ||
            (path === "/institution/profile/edit" &&
              (location.pathname === "/institution/profile" ||
                location.pathname === "/institution/profile/edit"));

          const content = (
            <>
              <Icon {...ICON_PROPS} className="profile-dropdown-item-icon" />
              <span>{label}</span>
            </>
          );

          return (
            <li key={label}>
              <Link
                to={path}
                className={`profile-dropdown-item${isActive ? " active" : ""}`}
                onClick={onClose}
              >
                {content}
              </Link>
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

export default InstitutionProfileDropdown;

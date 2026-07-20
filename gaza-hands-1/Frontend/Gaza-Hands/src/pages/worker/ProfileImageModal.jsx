import { Folder, Camera, Trash2 } from "lucide-react";

const ICON_PROPS = { size: 22, strokeWidth: 1.75 };

const ProfileImageModal = ({
  isOpen,
  onClose,
  onChooseFile,
  onOpenCamera,
  onRemoveImage,
}) => {
  if (!isOpen) return null;

  return (
    <div className="profile-photo-overlay" onClick={onClose}>
      <div
        className="profile-photo-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-photo-modal-title"
      >
        <div className="profile-photo-modal-card">
          <p id="profile-photo-modal-title" className="profile-photo-modal-title">
            خيار تغيير الصورة
          </p>
          <ul className="profile-photo-options">
            <li>
              <button type="button" className="profile-photo-option" onClick={onChooseFile}>
                <Folder {...ICON_PROPS} className="profile-photo-option-icon" />
                <span>اختيار صورة جديدة من الملف</span>
              </button>
            </li>
            <li>
              <button type="button" className="profile-photo-option" onClick={onOpenCamera}>
                <Camera {...ICON_PROPS} className="profile-photo-option-icon" />
                <span>التقاط صورة عبر الكاميرا</span>
              </button>
            </li>
            <li>
              <button type="button" className="profile-photo-option" onClick={onRemoveImage}>
                <Trash2 {...ICON_PROPS} className="profile-photo-option-icon" />
                <span>إزالة الصورة الحالية</span>
              </button>
            </li>
          </ul>
        </div>
        <button type="button" className="profile-photo-cancel" onClick={onClose}>
          إلغاء
        </button>
      </div>
    </div>
  );
};

export default ProfileImageModal;

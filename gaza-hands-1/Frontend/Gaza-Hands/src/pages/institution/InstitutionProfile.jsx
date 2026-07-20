import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Plus } from "lucide-react";
import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";
import ProfileImageModal from "../supplier/ProfileImageModal";
import {
  EMPTY_PROFILE,
  getInstitutionProfile,
  saveInstitutionProfile,
} from "./institutionProfileStorage";
import { notifyInstitutionProfileUpdated } from "../../hooks/useInstitutionProfile";
import "../supplier/supplier-profile.css";

const PROFILE_FIELDS = [
  {
    name: "organizationName",
    label: "اسم المؤسسة/المنظمة:",
    column: "right",
    type: "input",
  },
  {
    name: "reliefSectorType",
    label: "نوع القطاع الإغاثي:",
    column: "right",
    type: "input",
  },
  {
    name: "website",
    label: "الموقع الإلكتروني الرسمي:",
    column: "right",
    type: "input",
  },
  { name: "location", label: "الموقع:", column: "left", type: "input" },
  {
    name: "foundationYear",
    label: "سنة التأسيس:",
    column: "left",
    type: "input",
  },
  {
    name: "licenseNumber",
    label: "رقم الترخيص الحكومي:",
    column: "left",
    type: "input",
  },
];

const REQUIRED_FIELDS = [
  "organizationName",
  "reliefSectorType",
  "website",
  "location",
  "foundationYear",
  "licenseNumber",
];

const ProfileField = ({ label, name, type, value, onChange }) => {
  const hasValue = value.trim() !== "";

  const focusInput = (e) => {
    e.currentTarget.querySelector(".profile-input")?.focus();
  };

  return (
    <div
      className={`profile-input-group${hasValue ? " profile-input-group--filled" : ""}`}
      onClick={focusInput}
    >
      <span className="profile-inline-label">{label}</span>
      <input
        id={name}
        name={name}
        type="text"
        className="profile-input"
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

const InstitutionProfile = ({ mode = "edit" }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    organizationName: EMPTY_PROFILE.organizationName,
    reliefSectorType: EMPTY_PROFILE.reliefSectorType,
    website: EMPTY_PROFILE.website,
    location: EMPTY_PROFILE.location,
    foundationYear: EMPTY_PROFILE.foundationYear,
    licenseNumber: EMPTY_PROFILE.licenseNumber,
  });
  const [profileImage, setProfileImage] = useState(null);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  useEffect(() => {
    if (mode === "setup") return;

    const saved = getInstitutionProfile();
    setFormData({
      organizationName: saved.organizationName,
      reliefSectorType: saved.reliefSectorType,
      website: saved.website,
      location: saved.location,
      foundationYear: saved.foundationYear,
      licenseNumber: saved.licenseNumber,
    });
    if (saved.profileImage) {
      setProfileImage(saved.profileImage);
    }
  }, [mode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setProfileImage(reader.result);
      setIsPhotoModalOpen(false);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveInstitutionProfile({
      ...formData,
      profileImage,
    });
    notifyInstitutionProfileUpdated();
    navigate("/institution/profile");
  };

  const openFilePicker = () => fileInputRef.current?.click();
  const openCamera = () => cameraInputRef.current?.click();

  const handleRemoveImage = () => {
    setProfileImage(null);
    setIsPhotoModalOpen(false);
  };

  const isFormValid =
    REQUIRED_FIELDS.every((field) => formData[field].trim() !== "") &&
    Boolean(profileImage);

  const fieldsFilled = REQUIRED_FIELDS.every(
    (field) => formData[field].trim() !== ""
  );
  const needsProfileImage = fieldsFilled && !profileImage;

  const rightFields = PROFILE_FIELDS.filter((field) => field.column === "right");
  const leftFields = PROFILE_FIELDS.filter((field) => field.column === "left");

  return (
    <div className="supplier-profile-page">
      <Header />
      <main className="supplier-profile-main">
        <div className="supplier-profile-container">
          <h1 className="supplier-profile-title">الملف الشخصي-للمؤسسة</h1>

          <div
            className={`profile-avatar-wrapper${needsProfileImage ? " profile-avatar-wrapper--needs-image" : ""}${profileImage ? " profile-avatar-wrapper--has-image" : ""}`}
          >
            <div className="profile-avatar">
              {profileImage ? (
                <img src={profileImage} alt="" />
              ) : (
                <User size={72} strokeWidth={1.5} className="default-avatar-icon" />
              )}
            </div>
            <button
              type="button"
              className="profile-avatar-upload"
              onClick={() => setIsPhotoModalOpen(true)}
              aria-label="تغيير صورة الملف الشخصي"
            >
              <Plus size={14} strokeWidth={2} />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="d-none"
              onChange={handleImageChange}
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="user"
              className="d-none"
              onChange={handleImageChange}
            />
          </div>
          {needsProfileImage && (
            <p className="profile-image-hint">
              يرجى رفع صورة المؤسسة لتفعيل زر الحفظ
            </p>
          )}

          <ProfileImageModal
            isOpen={isPhotoModalOpen}
            onClose={() => setIsPhotoModalOpen(false)}
            onChooseFile={openFilePicker}
            onOpenCamera={openCamera}
            onRemoveImage={handleRemoveImage}
          />

          <form className="supplier-profile-form" onSubmit={handleSubmit}>
            <div className="row g-4">
              <div className="col-md-6">
                {rightFields.map((field) => (
                  <ProfileField
                    key={field.name}
                    {...field}
                    value={formData[field.name]}
                    onChange={handleChange}
                  />
                ))}
              </div>
              <div className="col-md-6">
                {leftFields.map((field) => (
                  <ProfileField
                    key={field.name}
                    {...field}
                    value={formData[field.name]}
                    onChange={handleChange}
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="profile-save-btn"
              disabled={!isFormValid}
            >
              حفظ التعديلات
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default InstitutionProfile;
